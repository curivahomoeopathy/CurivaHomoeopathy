import { db, doc, getDoc, setDoc, serverTimestamp } from '../lib/firebase';
import { safeStudyPlan, type StoredStudyPlan } from './nativeProgressValidation';

export type NativeProgressSyncStatus = 'idle' | 'syncing' | 'synced' | 'offline';

type StoredLesson = { subjectId: string; chapterTitle: string; subjectTitle: string };
type StoredQuizResult = { date: string; subject: string; score: number; total: number; percent: number };

interface NativeProgressSnapshot {
  completedLessons: string[];
  quizHistory: StoredQuizResult[];
  knownFlashcards: string[];
  studyDays: string[];
  lastLesson: StoredLesson | null;
  studyPlan: StoredStudyPlan | null;
}

const LEGACY_OWNER_KEY = 'curiva-native-progress-owner-uid';
const CACHE_PREFIX = 'curiva-native-account-cache:';
type NativeAudience = 'student' | 'practitioner';
const workspaceName = (audience: NativeAudience) => audience === 'practitioner' ? 'doctor' : 'bhms-student';
const progressStorageKey = (audience: NativeAudience, key: string) => `curiva-native:${workspaceName(audience)}:${key}`;
const ownerStorageKey = (audience: NativeAudience) => `curiva-native-progress-owner:${workspaceName(audience)}`;
const accountCacheKey = (owner: string, audience: NativeAudience) => `${CACHE_PREFIX}${workspaceName(audience)}:${owner}`;
const EMPTY_PROGRESS: NativeProgressSnapshot = {
  completedLessons: [], quizHistory: [], knownFlashcards: [], studyDays: [],
  lastLesson: null, studyPlan: null
};

// Serialize background sync and explicit reset for each UID. Without this lock, a
// sync that read an old snapshot could finish after a reset and restore deleted data.
const accountLocks = new Map<string, Promise<void>>();

async function withAccountLock<T>(uid: string, operation: () => Promise<T>): Promise<T> {
  const previous = accountLocks.get(uid) ?? Promise.resolve();
  let release!: () => void;
  const current = new Promise<void>((resolve) => { release = resolve; });
  accountLocks.set(uid, current);
  await previous.catch(() => undefined);
  try {
    return await operation();
  } finally {
    release();
    if (accountLocks.get(uid) === current) accountLocks.delete(uid);
  }
}

function parseStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) as T : fallback;
  } catch {
    return fallback;
  }
}

function safeStrings(value: unknown, limit: number): string[] {
  return Array.isArray(value)
    ? Array.from(new Set(value.filter((item): item is string => typeof item === 'string' && item.length > 0 && item.length <= 220))).slice(-limit)
    : [];
}

function safeQuizHistory(value: unknown): StoredQuizResult[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is StoredQuizResult =>
    Boolean(item) && typeof item === 'object' &&
    typeof item.date === 'string' && typeof item.subject === 'string' &&
    Number.isFinite(item.score) && Number.isFinite(item.total) && Number.isFinite(item.percent)
  ).slice(0, 200);
}

function safeLastLesson(value: unknown): StoredLesson | null {
  if (!value || typeof value !== 'object') return null;
  const item = value as Record<string, unknown>;
  if (typeof item.subjectId !== 'string' || typeof item.chapterTitle !== 'string' || typeof item.subjectTitle !== 'string') return null;
  return {
    subjectId: item.subjectId.slice(0, 120),
    chapterTitle: item.chapterTitle.slice(0, 220),
    subjectTitle: item.subjectTitle.slice(0, 160)
  };
}

function readProgressValue<T>(audience: NativeAudience, key: string, legacyKey: string, fallback: T): T {
  const scopedKey = progressStorageKey(audience, key);
  try {
    if (localStorage.getItem(scopedKey) !== null) return parseStored(scopedKey, fallback);
    if (audience === 'student' && localStorage.getItem(legacyKey) !== null) {
      return parseStored(legacyKey, fallback);
    }
  } catch {
    return fallback;
  }
  return fallback;
}

function readLocalProgress(audience: NativeAudience = 'student'): NativeProgressSnapshot {
  return {
    completedLessons: safeStrings(readProgressValue(audience, 'completed-lessons', 'curiva-native-completed-lessons', []), 3000),
    quizHistory: safeQuizHistory(readProgressValue(audience, 'quiz-history', 'curiva-native-quiz-history', [])),
    knownFlashcards: safeStrings(readProgressValue(audience, 'known-flashcards', 'curiva-native-known-flashcards', []), 5000),
    studyDays: safeStrings(readProgressValue(audience, 'study-days', 'curiva-native-study-days', []), 800),
    lastLesson: safeLastLesson(readProgressValue(audience, 'last-lesson', 'curiva-native-last-lesson', null)),
    studyPlan: safeStudyPlan(readProgressValue(audience, 'study-plan', 'curiva-native-study-plan', null))
  };
}

function mergeStrings(local: string[], remote: string[], limit: number): string[] {
  return Array.from(new Set([...remote, ...local])).slice(-limit);
}

function mergeQuizHistory(local: StoredQuizResult[], remote: StoredQuizResult[]): StoredQuizResult[] {
  const byKey = new Map<string, StoredQuizResult>();
  for (const item of [...remote, ...local]) {
    byKey.set([item.date, item.subject, item.score, item.total, item.percent].join('|'), item);
  }
  return Array.from(byKey.values()).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 200);
}

function mergeProgress(local: NativeProgressSnapshot, remote: NativeProgressSnapshot): NativeProgressSnapshot {
  let studyPlan = local.studyPlan || remote.studyPlan;
  if (local.studyPlan && remote.studyPlan && local.studyPlan.date === remote.studyPlan.date) {
    studyPlan = { ...local.studyPlan, completed: mergeStrings(local.studyPlan.completed, remote.studyPlan.completed, 4) };
  } else if (local.studyPlan && remote.studyPlan && remote.studyPlan.date > local.studyPlan.date) {
    studyPlan = remote.studyPlan;
  }
  return {
    completedLessons: mergeStrings(local.completedLessons, remote.completedLessons, 3000),
    quizHistory: mergeQuizHistory(local.quizHistory, remote.quizHistory),
    knownFlashcards: mergeStrings(local.knownFlashcards, remote.knownFlashcards, 5000),
    studyDays: mergeStrings(local.studyDays, remote.studyDays, 800),
    lastLesson: local.lastLesson || remote.lastLesson,
    studyPlan
  };
}

function writeLocalProgress(progress: NativeProgressSnapshot, audience: NativeAudience = 'student') {
  localStorage.setItem(progressStorageKey(audience, 'completed-lessons'), JSON.stringify(progress.completedLessons));
  localStorage.setItem(progressStorageKey(audience, 'quiz-history'), JSON.stringify(progress.quizHistory));
  localStorage.setItem(progressStorageKey(audience, 'known-flashcards'), JSON.stringify(progress.knownFlashcards));
  localStorage.setItem(progressStorageKey(audience, 'study-days'), JSON.stringify(progress.studyDays));
  localStorage.setItem(progressStorageKey(audience, 'last-lesson'), JSON.stringify(progress.lastLesson));
  localStorage.setItem(progressStorageKey(audience, 'study-plan'), JSON.stringify(progress.studyPlan));
  window.dispatchEvent(new Event('curiva-native-progress-restored'));
}

function readLocalBookmarks(audience: NativeAudience): string[] {
  const key = progressStorageKey(audience, 'bookmarks');
  if (audience === 'student' && localStorage.getItem(key) === null) {
    return safeStrings(parseStored('curiva-native-bookmarks', []), 5000);
  }
  return safeStrings(parseStored(key, []), 5000);
}

function readLocalAccountCache(owner: string, audience: NativeAudience): { progress: NativeProgressSnapshot; bookmarks: string[] } {
  const cache = parseStored<{ progress?: unknown; bookmarks?: unknown }>(
    accountCacheKey(owner, audience),
    audience === 'student' ? parseStored(CACHE_PREFIX + owner, {}) : {},
  );
  const p = (cache.progress || {}) as Partial<NativeProgressSnapshot>;
  return {
    progress: {
      completedLessons: safeStrings(p.completedLessons, 3000),
      quizHistory: safeQuizHistory(p.quizHistory),
      knownFlashcards: safeStrings(p.knownFlashcards, 5000),
      studyDays: safeStrings(p.studyDays, 800),
      lastLesson: safeLastLesson(p.lastLesson),
      studyPlan: safeStudyPlan(p.studyPlan)
    },
    bookmarks: safeStrings(cache.bookmarks, 5000)
  };
}

function writeLocalBookmarks(bookmarks: string[], audience: NativeAudience = 'student') {
  localStorage.setItem(progressStorageKey(audience, 'bookmarks'), JSON.stringify(bookmarks));
}

function prepareLocalOwner(owner: string, audience: NativeAudience = 'student') {
  const ownerKey = ownerStorageKey(audience);
  const previousOwner = localStorage.getItem(ownerKey)
    ?? (audience === 'student' ? localStorage.getItem(LEGACY_OWNER_KEY) : null);
  if (previousOwner === owner) {
    localStorage.setItem(ownerKey, owner);
    // This write also migrates any old, unscoped student keys into the student namespace.
    writeLocalProgress(readLocalProgress(audience), audience);
    writeLocalBookmarks(readLocalBookmarks(audience), audience);
    return;
  }
  if (previousOwner) {
    const previousCache = {
      progress: readLocalProgress(audience),
      bookmarks: readLocalBookmarks(audience)
    };
    localStorage.setItem(accountCacheKey(previousOwner, audience), JSON.stringify(previousCache));
    const nextCache = readLocalAccountCache(owner, audience);
    writeLocalProgress(nextCache.progress, audience);
    writeLocalBookmarks(nextCache.bookmarks, audience);
    localStorage.setItem(accountCacheKey(owner, audience), JSON.stringify(nextCache));
  } else {
    // Preserve legacy global progress only for the first BHMS Student migration.
    writeLocalProgress(readLocalProgress(audience), audience);
    writeLocalBookmarks(readLocalBookmarks(audience), audience);
  }
  localStorage.setItem(ownerKey, owner);
  window.dispatchEvent(new Event('curiva-native-progress-restored'));
}

export function prepareNativeGuestProgress(audience: NativeAudience = 'student') {
  prepareLocalOwner('guest', audience);
}

export function prepareNativeAccountProgress(uid: string) {
  prepareLocalOwner(uid, 'student');
}

async function syncOnce(uid: string): Promise<void> {
  await withAccountLock(uid, async () => {
    prepareLocalOwner(uid, 'student');
    const local = readLocalProgress('student');
    const progressRef = doc(db, 'nativeLearningProgress', uid);
    const snapshot = await getDoc(progressRef);
    const remote = snapshot.exists() ? snapshot.data() as Partial<NativeProgressSnapshot> : EMPTY_PROGRESS;
    const merged = mergeProgress(local, {
      completedLessons: safeStrings(remote.completedLessons, 3000),
      quizHistory: safeQuizHistory(remote.quizHistory),
      knownFlashcards: safeStrings(remote.knownFlashcards, 5000),
      studyDays: safeStrings(remote.studyDays, 800),
      lastLesson: safeLastLesson(remote.lastLesson),
      studyPlan: safeStudyPlan(remote.studyPlan)
    });
    await setDoc(progressRef, { uid, version: 1, ...merged, updatedAt: serverTimestamp() });
    writeLocalProgress(merged, 'student');
    localStorage.setItem(ownerStorageKey('student'), uid);
  });
}

/**
 * Reset the active owner's study progress locally and remotely (when signed in).
 * The empty Firestore document is retained to satisfy the no-client-delete rule,
 * but all study fields are replaced with empty values. Bookmarks are deliberately
 * not included in the progress schema and remain on this device.
 */
export async function clearNativeProgress(uid: string | null, audience: NativeAudience = 'student'): Promise<void> {
  const owner = uid || 'guest';
  // Student sync and reset must share the same per-UID lock; otherwise a
  // pending sync could finish after reset and restore the just-cleared progress.
  const lockKey = audience === 'student' ? owner : `${workspaceName(audience)}:${owner}`;
  await withAccountLock(lockKey, async () => {
    prepareLocalOwner(owner, audience);
    if (uid && audience === 'student') {
      const progressRef = doc(db, 'nativeLearningProgress', uid);
      await setDoc(progressRef, {
        uid,
        version: 1,
        ...EMPTY_PROGRESS,
        updatedAt: serverTimestamp(),
      });
    }
    writeLocalProgress(EMPTY_PROGRESS, audience);
    localStorage.removeItem(accountCacheKey(owner, audience));
    if (audience === 'student') localStorage.removeItem(CACHE_PREFIX + owner);
    localStorage.setItem(ownerStorageKey(audience), owner);
    window.dispatchEvent(new Event('curiva-native-progress-restored'));
  });
}

export function startNativeProgressSync(uid: string, onStatus: (status: NativeProgressSyncStatus) => void): () => void {
  let stopped = false;
  let inFlight = false;
  let queued = false;
  let timer: ReturnType<typeof setTimeout> | undefined;

  const sync = async () => {
    if (stopped) return;
    if (inFlight) { queued = true; return; }
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      onStatus('offline');
      return;
    }
    inFlight = true;
    onStatus('syncing');
    try {
      await syncOnce(uid);
      if (!stopped) onStatus('synced');
    } catch (error) {
      console.warn('Curiva study progress remains available locally; cloud sync will retry.', error);
      if (!stopped) onStatus('offline');
    } finally {
      inFlight = false;
      if (queued && !stopped) {
        queued = false;
        void sync();
      }
    }
  };

  const schedule = () => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => { void sync(); }, 900);
  };
  const onProgressChanged = () => schedule();
  const onOnline = () => { void sync(); };
  prepareLocalOwner(uid, 'student');
  window.addEventListener('curiva-native-progress-updated', onProgressChanged);
  window.addEventListener('online', onOnline);
  void sync();

  return () => {
    stopped = true;
    if (timer) clearTimeout(timer);
    window.removeEventListener('curiva-native-progress-updated', onProgressChanged);
    window.removeEventListener('online', onOnline);
  };
}
