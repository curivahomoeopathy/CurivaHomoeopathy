import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { auth, onAuthStateChanged } from '../lib/firebase';
import { clearStudentStudyWorkspace, syncStudentStudyWorkspace } from '../services/studentStudyWorkspaceService';
import { getStudyTimerTick } from '../utils/studyTimer';
import { useRole } from './RoleContext';
import { getStudyWorkspacePartition } from '../utils/studyWorkspaceScope';
import { normalizeFlashcardReviewMetadata, scheduleNextReview, type SpacedRepetitionRating } from '../utils/spacedRepetition';

export type StudyTask = { id: string; title: string; done: boolean; date: string; updatedAt?: string; subject?: string; chapter?: string };
export type StudyNote = { id: string; title: string; content: string; subject?: string; chapter?: string; updatedAt: string };
export type StudyFlashcardDifficulty = 'unrated' | 'easy' | 'medium' | 'hard';
export type StudyFlashcard = { id: string; front: string; back: string; remedyOrTopic: string; syllabusCode: string | null; difficulty: StudyFlashcardDifficulty; reviewDueAt: string; subject?: string; chapter?: string; createdAt: string; dueAt: string; updatedAt: string; lastReviewedAt: string; repetitions: number; intervalDays: number; easeFactor: number; reviewCount: number };
export type StudySession = { id: string; date: string; minutes: number; topic: string; subject?: string };
export type StudyReadingLog = { id: string; date: string; subject: string; chapter: string; pages?: string; notes?: string };
export type StudyReflection = { id: string; date: string; learned: string; improve: string };
export type StudyTimerMode = 'focus' | 'break';
export type StudyTimer = { mode: StudyTimerMode; durationMinutes: number; remainingSeconds: number; running: boolean; deadlineAt: number | null; topic: string };

export type StudyToolkitState = {
  version: 1;
  tasks: StudyTask[];
  notes: StudyNote[];
  cards: StudyFlashcard[];
  sessions: StudySession[];
  readingLogs: StudyReadingLog[];
  reflections: StudyReflection[];
  dailyGoal: number;
  weeklyGoal: number;
  examDate: string;
  focusMode: boolean;
  timer: StudyTimer;
};

const STORAGE_VERSION = 'curiva-study-toolkit-v2-session';
const emptyState = (): StudyToolkitState => ({
  version: 1, tasks: [], notes: [], cards: [], sessions: [], readingLogs: [], reflections: [],
  dailyGoal: 60, weeklyGoal: 300, examDate: '', focusMode: false,
  timer: { mode: 'focus', durationMinutes: 25, remainingSeconds: 1500, running: false, deadlineAt: null, topic: 'General revision' }
});

export const studyDateKey = (date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const id = () => typeof crypto !== 'undefined' && 'randomUUID' in crypto
  ? crypto.randomUUID()
  : `study-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

const boundedString = (value: unknown, max: number, fallback = '') =>
  typeof value === 'string' ? value.slice(0, max) : fallback;

function normalizeState(value: unknown): StudyToolkitState {
  const base = emptyState();
  if (!value || typeof value !== 'object') return base;
  const raw = value as Partial<StudyToolkitState>;
  const list = <T,>(items: unknown, mapper: (item: any, index: number) => T, max: number): T[] =>
    Array.isArray(items) ? items.slice(0, max).map((item, index) => mapper(item || {}, index)) : [];
  const timer = raw.timer && typeof raw.timer === 'object' ? raw.timer as Partial<StudyTimer> : base.timer;

  return {
    version: 1,
    tasks: list(raw.tasks, (item, index) => ({
      id: boundedString(item.id, 100, `task-${index}`),
      title: boundedString(item.title, 180),
      done: item.done === true,
      date: boundedString(item.date, 10, studyDateKey()),
      updatedAt: boundedString(item.updatedAt, 40, `${boundedString(item.date, 10, studyDateKey())}T00:00:00.000Z`),
      ...(typeof item.subject === 'string' ? { subject: boundedString(item.subject, 120) } : {}),
      ...(typeof item.chapter === 'string' ? { chapter: boundedString(item.chapter, 180) } : {})
    }), 300).filter(task => task.title.trim()),
    notes: list(raw.notes, (item, index) => ({
      id: boundedString(item.id, 100, `note-${index}`),
      title: boundedString(item.title, 160, 'Study note'),
      content: boundedString(item.content, 4000),
      ...(typeof item.subject === 'string' ? { subject: boundedString(item.subject, 120) } : {}),
      ...(typeof item.chapter === 'string' ? { chapter: boundedString(item.chapter, 180) } : {}),
      updatedAt: boundedString(item.updatedAt, 40, new Date().toISOString())
    }), 40).filter(note => note.content.trim()),
    cards: list(raw.cards, (item, index) => {
      const createdAt = boundedString(item.createdAt, 40, new Date().toISOString());
      const subject = typeof item.subject === 'string' ? boundedString(item.subject, 120) : '';
      const reviewMetadata = normalizeFlashcardReviewMetadata({
        ...item,
        createdAt,
        dueAt: typeof item.reviewDueAt === 'string' && Number.isFinite(Date.parse(item.reviewDueAt))
          ? item.reviewDueAt
          : item.dueAt,
      }, Date.parse(createdAt) || Date.now());
      const difficulty = ['unrated', 'easy', 'medium', 'hard'].includes(item.difficulty)
        ? item.difficulty as StudyFlashcardDifficulty
        : 'unrated';
      return {
        id: boundedString(item.id, 100, `card-${index}`),
        front: boundedString(item.front, 300),
        back: boundedString(item.back, 800),
        remedyOrTopic: boundedString(item.remedyOrTopic, 180, subject || boundedString(item.front, 180)),
        syllabusCode: typeof item.syllabusCode === 'string' && item.syllabusCode.trim()
          ? boundedString(item.syllabusCode, 80)
          : null,
        difficulty,
        ...(subject ? { subject } : {}),
        ...(typeof item.chapter === 'string' ? { chapter: boundedString(item.chapter, 180) } : {}),
        createdAt,
        ...reviewMetadata,
        reviewDueAt: reviewMetadata.dueAt,
      };
    }, 150).filter(card => card.front.trim() && card.back.trim()),
    sessions: list(raw.sessions, (item, index) => ({
      id: boundedString(item.id, 100, `session-${index}`),
      date: boundedString(item.date, 10, studyDateKey()),
      minutes: Number.isFinite(item.minutes) ? Math.min(720, Math.max(0, Math.round(item.minutes))) : 0,
      topic: boundedString(item.topic, 180, 'Study session'),
      ...(typeof item.subject === 'string' ? { subject: boundedString(item.subject, 120) } : {})
    }), 500).filter(session => session.minutes > 0),
    readingLogs: list(raw.readingLogs, (item, index) => ({
      id: boundedString(item.id, 100, `reading-${index}`),
      date: boundedString(item.date, 10, studyDateKey()),
      subject: boundedString(item.subject, 120),
      chapter: boundedString(item.chapter, 180),
      ...(typeof item.pages === 'string' ? { pages: boundedString(item.pages, 80) } : {}),
      ...(typeof item.notes === 'string' ? { notes: boundedString(item.notes, 500) } : {})
    }), 150).filter(log => log.subject || log.chapter),
    reflections: list(raw.reflections, (item, index) => ({
      id: boundedString(item.id, 100, `reflection-${index}`),
      date: boundedString(item.date, 10, studyDateKey()),
      learned: boundedString(item.learned, 1000),
      improve: boundedString(item.improve, 1000)
    }), 50).filter(reflection => reflection.learned || reflection.improve),
    dailyGoal: Number.isFinite(raw.dailyGoal) ? Math.min(720, Math.max(5, Math.round(raw.dailyGoal!))) : base.dailyGoal,
    weeklyGoal: Number.isFinite(raw.weeklyGoal) ? Math.min(5000, Math.max(30, Math.round(raw.weeklyGoal!))) : base.weeklyGoal,
    examDate: boundedString(raw.examDate, 10),
    focusMode: raw.focusMode === true,
    timer: {
      mode: timer.mode === 'break' ? 'break' : 'focus',
      durationMinutes: Number.isFinite(timer.durationMinutes) ? Math.min(120, Math.max(5, Math.round(timer.durationMinutes!))) : 25,
      remainingSeconds: Number.isFinite(timer.remainingSeconds) ? Math.min(7200, Math.max(0, Math.round(timer.remainingSeconds!))) : 1500,
      running: timer.running === true && Number.isFinite(timer.deadlineAt),
      deadlineAt: Number.isFinite(timer.deadlineAt) ? timer.deadlineAt! : null,
      topic: boundedString(timer.topic, 180, 'General revision')
    }
  };
}


const scopedStorageKey = (scope: string) => `${STORAGE_VERSION}:${scope}`;
const scopedSyncBaseStorageKey = (scope: string) => `${STORAGE_VERSION}-synced-base:${scope}`;

function readStoredState(key: string): StudyToolkitState | null {
  try {
    const saved = typeof sessionStorage === 'undefined' ? null : sessionStorage.getItem(key);
    return saved ? normalizeState(JSON.parse(saved)) : null;
  } catch {
    return null;
  }
}

function writeStoredState(key: string, value: StudyToolkitState): void {
  try {
    if (typeof sessionStorage !== 'undefined') sessionStorage.setItem(key, JSON.stringify(normalizeState(value)));
  } catch {
    // The workspace remains available in memory if browser storage is unavailable.
  }
}

function clearLegacyPersistentWorkspace(scope: string, includeLegacyGuestKeys = false): void {
  if (typeof localStorage === 'undefined') return;
  const exactKeys = [
    'curiva-study-toolkit-v1:' + scope,
    'curiva-study-toolkit-v1:' + scope + ':synced-base'
  ];
  if (includeLegacyGuestKeys && scope === 'guest') {
    exactKeys.push(
      'curiva-toolkit-tasks', 'curiva-toolkit-cards', 'curiva-toolkit-sessions',
      'curiva-toolkit-notes', 'curiva-toolkit-reading-log', 'curiva-toolkit-reflection',
      'curiva-toolkit-goal', 'curiva-toolkit-weekly-target', 'curiva-toolkit-exam-date',
      'curiva-study-toolkit-v1:guest'
    );
  }
  try {
    exactKeys.forEach(key => localStorage.removeItem(key));
  } catch {
    // Browser storage may be disabled by policy.
  }
}

function readLegacyPersistentState(scope: string): StudyToolkitState | null {
  try {
    const raw = localStorage.getItem('curiva-study-toolkit-v1:' + scope);
    return raw ? normalizeState(JSON.parse(raw)) : null;
  } catch {
    return null;
  } finally {
    // Clear only this scope's legacy data. Guest-global keys are migrated separately.
    clearLegacyPersistentWorkspace(scope);
  }
}

function loadScopedState(scope: string): StudyToolkitState {
  const current = readStoredState(scopedStorageKey(scope));
  if (current) {
    clearLegacyPersistentWorkspace(scope);
    return current;
  }
  return readLegacyPersistentState(scope) || emptyState();
}

function loadGuestState(): StudyToolkitState {
  const current = readStoredState(scopedStorageKey('guest'));
  if (current) {
    clearLegacyPersistentWorkspace('guest', true);
    return current;
  }

  // Migrate the previous guest workspace once into tab-scoped storage, then
  // remove the persistent copy from this browser.
  const previous = readLegacyPersistentState('guest');
  if (previous) {
    clearLegacyPersistentWorkspace('guest', true);
    return previous;
  }

  const legacyRead = <T,>(key: string, fallback: T): T => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) as T : fallback;
    } catch {
      return fallback;
    }
  };

  const state = emptyState();
  const oldTasks = legacyRead<any[]>('curiva-toolkit-tasks', []);
  const oldCards = legacyRead<any[]>('curiva-toolkit-cards', []);
  const oldSessions = legacyRead<any[]>('curiva-toolkit-sessions', []);
  state.tasks = oldTasks.map((task, index) => ({
    id: boundedString(task.id, 100, 'legacy-task-' + index),
    title: boundedString(task.title, 180),
    done: task.done === true,
    date: boundedString(task.date, 10, studyDateKey())
  })).filter(task => task.title);
  state.cards = oldCards.map((card, index) => {
    const createdAt = boundedString(card.createdAt, 40, new Date().toISOString());
    const subject = typeof card.subject === 'string' ? boundedString(card.subject, 120) : '';
    const schedule = normalizeFlashcardReviewMetadata({
      ...card,
      createdAt,
      dueAt: typeof card.reviewDueAt === 'string' && Number.isFinite(Date.parse(card.reviewDueAt))
        ? card.reviewDueAt
        : card.dueAt,
    }, Date.parse(createdAt) || Date.now());
    const difficulty: StudyFlashcardDifficulty = ['unrated', 'easy', 'medium', 'hard'].includes(card.difficulty)
      ? card.difficulty as StudyFlashcardDifficulty
      : 'unrated';
    return {
      id: boundedString(card.id, 100, 'legacy-card-' + index),
      front: boundedString(card.front, 300),
      back: boundedString(card.back, 800),
      remedyOrTopic: boundedString(card.remedyOrTopic, 180, subject || boundedString(card.front, 180)),
      syllabusCode: typeof card.syllabusCode === 'string' && card.syllabusCode.trim()
        ? boundedString(card.syllabusCode, 80)
        : null,
      difficulty,
      ...(subject ? { subject } : {}),
      ...(typeof card.chapter === 'string' ? { chapter: boundedString(card.chapter, 180) } : {}),
      createdAt,
      ...schedule,
      reviewDueAt: schedule.dueAt,
    };
  }).filter(card => card.front && card.back);
  state.sessions = oldSessions.map((session, index) => ({
    id: 'legacy-session-' + index,
    date: boundedString(session.date, 10, studyDateKey()),
    minutes: Number.isFinite(session.minutes) ? Math.max(0, session.minutes) : 0,
    topic: boundedString(session.topic, 180)
  })).filter(session => session.minutes > 0);
  const oldNotes = legacyRead('curiva-toolkit-notes', '');
  if (typeof oldNotes === 'string' && oldNotes.trim()) {
    state.notes.push({ id: id(), title: 'Imported quick notes', content: oldNotes.slice(0, 4000), updatedAt: new Date().toISOString() });
  }
  const oldReading = legacyRead('curiva-toolkit-reading-log', '');
  if (typeof oldReading === 'string' && oldReading.trim()) {
    state.readingLogs.push({ id: id(), date: studyDateKey(), subject: 'General', chapter: oldReading.slice(0, 180) });
  }
  const oldReflection = legacyRead('curiva-toolkit-reflection', '');
  if (typeof oldReflection === 'string' && oldReflection.trim()) {
    state.reflections.push({ id: id(), date: studyDateKey(), learned: oldReflection.slice(0, 1000), improve: '' });
  }
  state.dailyGoal = Number(legacyRead('curiva-toolkit-goal', 60)) || 60;
  state.weeklyGoal = Number(legacyRead('curiva-toolkit-weekly-target', 300)) || 300;
  state.examDate = boundedString(legacyRead('curiva-toolkit-exam-date', ''), 10);
  clearLegacyPersistentWorkspace('guest', true);
  return normalizeState(state);
}

function studyWorkspaceSyncKey(state: StudyToolkitState): string {
  return JSON.stringify({
    tasks: state.tasks,
    notes: state.notes,
    cards: state.cards,
    sessions: state.sessions,
    readingLogs: state.readingLogs,
    reflections: state.reflections,
    dailyGoal: state.dailyGoal,
    weeklyGoal: state.weeklyGoal,
    examDate: state.examDate,
    focusMode: state.focusMode,
  });
}

type StudyToolkitSyncStatus = 'local' | 'loading' | 'syncing' | 'synced' | 'offline' | 'error';

type StudyToolkitContextValue = {
  state: StudyToolkitState;
  ready: boolean;
  signedIn: boolean;
  syncStatus: StudyToolkitSyncStatus;
  syncError: string | null;
  lastSyncedAt: number | null;
  clearWorkspace: () => Promise<void>;
  todayMinutes: number;
  weeklyMinutes: number;
  streak: number;
  addTask: (title: string, subject?: string, chapter?: string) => void;
  toggleTask: (taskId: string) => void;
  deleteTask: (taskId: string) => void;
  saveNote: (note: Omit<StudyNote, 'id' | 'updatedAt'> & { id?: string }) => void;
  deleteNote: (noteId: string) => void;
  addCard: (front: string, back: string, subject?: string, chapter?: string) => void;
  reviewCard: (cardId: string, rating: SpacedRepetitionRating) => void;
  addSession: (minutes: number, topic: string, subject?: string) => void;
  addReadingLog: (log: Omit<StudyReadingLog, 'id' | 'date'>) => void;
  saveReflection: (learned: string, improve: string) => void;
  setGoals: (daily: number, weekly: number) => void;
  setExamDate: (date: string) => void;
  setFocusMode: (enabled: boolean) => void;
  startTimer: (topic?: string) => void;
  pauseTimer: () => void;
  resetTimer: (mode?: StudyTimerMode, minutes?: number) => void;
  clearSessions: () => void;
};

const StudyToolkitContext = createContext<StudyToolkitContextValue | null>(null);

export function StudyToolkitProvider({ children }: { children: React.ReactNode }) {
  const { currentRole } = useRole();
  const workspacePartition = getStudyWorkspacePartition(currentRole);
  const [state, setState] = useState<StudyToolkitState>(emptyState);
  const [ready, setReady] = useState(false);
  const [scope, setScope] = useState<string | null>(null);
  const [signedIn, setSignedIn] = useState(false);
  const [accountUid, setAccountUid] = useState<string | null>(null);
  const [syncStatus, setSyncStatus] = useState<StudyToolkitSyncStatus>('local');
  const [syncError, setSyncError] = useState<string | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<number | null>(null);

  const authRequest = useRef(0);
  const stateRef = useRef(state);
  stateRef.current = state;
  const syncBaseRef = useRef<StudyToolkitState>(emptyState());
  const cloudReadyRef = useRef(false);
  const syncInFlightRef = useRef(false);
  const syncQueuedRef = useRef(false);
  const syncTimeoutRef = useRef<number | null>(null);
  const lastSyncPayloadKeyRef = useRef('');

  const syncNow = useCallback(async (uid: string) => {
    if (!cloudReadyRef.current || auth.currentUser?.uid !== uid) return;
    if (syncInFlightRef.current) {
      syncQueuedRef.current = true;
      return;
    }

    syncInFlightRef.current = true;
    setSyncStatus('syncing');
    setSyncError(null);

    try {
      const snapshot = stateRef.current;
      const merged = await syncStudentStudyWorkspace(
        uid,
        snapshot,
        syncBaseRef.current,
        true,
      );
      if (auth.currentUser?.uid !== uid) return;

      const mergedWithCurrentTimer = { ...merged, timer: stateRef.current.timer };
      syncBaseRef.current = merged;
      writeStoredState(scopedSyncBaseStorageKey(`account:${uid}:${workspacePartition}`), merged);
      lastSyncPayloadKeyRef.current = studyWorkspaceSyncKey(merged);
      setSyncStatus('synced');
      setSyncError(null);
      setLastSyncedAt(Date.now());

      if (studyWorkspaceSyncKey(stateRef.current) === studyWorkspaceSyncKey(snapshot)) {
        stateRef.current = mergedWithCurrentTimer;
        setState(mergedWithCurrentTimer);
      } else {
        // A local edit arrived while the remote transaction was in flight.
        // Re-run three-way reconciliation against the just-synced base.
        syncQueuedRef.current = true;
      }
    } catch {
      if (auth.currentUser?.uid === uid) {
        setSyncStatus('offline');
        setSyncError('Cloud sync is unavailable. Your changes remain in this tab and will retry when the connection returns.');
      }
    } finally {
      syncInFlightRef.current = false;
      if (syncQueuedRef.current && auth.currentUser?.uid === uid) {
        syncQueuedRef.current = false;
        window.setTimeout(() => void syncNow(uid), 150);
      }
    }
  }, [workspacePartition]);

  useEffect(() => {
    let active = true;
    const unsubscribe = onAuthStateChanged(auth, user => {
      const requestId = ++authRequest.current;
      const nextScope = user ? `account:${user.uid}:${workspacePartition}` : `guest:${workspacePartition}`;
      const cloudAccountUid = user && workspacePartition === 'bhms-student' ? user.uid : null;
      const initialState = emptyState();

      cloudReadyRef.current = false;
      syncQueuedRef.current = false;
      lastSyncPayloadKeyRef.current = '';
      syncBaseRef.current = initialState;
      setReady(false);
      setScope(nextScope);
      setSignedIn(Boolean(user));
      setAccountUid(cloudAccountUid);
      setSyncError(null);
      setLastSyncedAt(null);
      setSyncStatus(cloudAccountUid ? 'loading' : 'local');
      stateRef.current = initialState;
      setState(initialState);

      if (!user || !cloudAccountUid) {
        // Patient-support and doctor progress stay in isolated local partitions.
        // Only BHMS Student uses the existing studentStudyWorkspaces cloud path.
        const localState = !user && workspacePartition === 'patient-support'
          ? loadGuestState()
          : loadScopedState(nextScope);
        if (!active || requestId !== authRequest.current) return;
        stateRef.current = localState;
        setState(localState);
        setReady(true);
        return;
      }

      // The BHMS Student partition uses the existing owner-only cloud workspace.
      // Migrate only the previous account-wide session cache into this student
      // partition; never import it into Patient support or Doctor workspaces.
      const previousStudentScope = `account:${user.uid}`;
      const currentStudentState = readStoredState(scopedStorageKey(nextScope));
      const legacyStudentState = currentStudentState
        ? null
        : readStoredState(scopedStorageKey(previousStudentScope)) || readLegacyPersistentState(previousStudentScope);
      const localState = currentStudentState || legacyStudentState || loadScopedState(nextScope);
      if (legacyStudentState) writeStoredState(scopedStorageKey(nextScope), legacyStudentState);
      const savedSyncBase = readStoredState(scopedSyncBaseStorageKey(nextScope))
        || readStoredState(scopedSyncBaseStorageKey(previousStudentScope))
        || initialState;
      stateRef.current = localState;
      setState(localState);

      void syncStudentStudyWorkspace(user.uid, localState, savedSyncBase, false)
        .then(merged => {
          if (!active || requestId !== authRequest.current || auth.currentUser?.uid !== user.uid) return;
          const mergedWithCurrentTimer = { ...merged, timer: stateRef.current.timer };
          syncBaseRef.current = merged;
          writeStoredState(scopedSyncBaseStorageKey(nextScope), merged);
          lastSyncPayloadKeyRef.current = studyWorkspaceSyncKey(merged);
          cloudReadyRef.current = true;
          stateRef.current = mergedWithCurrentTimer;
          setState(mergedWithCurrentTimer);
          setSyncStatus('synced');
          setSyncError(null);
          setLastSyncedAt(Date.now());
          setReady(true);
        })
        .catch(() => {
          if (!active || requestId !== authRequest.current || auth.currentUser?.uid !== user.uid) return;
          // Cloud failure never blocks access to the current tab's workspace.
          syncBaseRef.current = savedSyncBase;
          lastSyncPayloadKeyRef.current = studyWorkspaceSyncKey(localState);
          cloudReadyRef.current = true;
          setSyncStatus('offline');
          setSyncError('Could not load your cloud workspace. Your current tab data is available; sync will retry when online.');
          setReady(true);
        });
    });

    return () => {
      active = false;
      authRequest.current += 1;
      cloudReadyRef.current = false;
      if (syncTimeoutRef.current !== null) window.clearTimeout(syncTimeoutRef.current);
      unsubscribe();
    };
  }, [workspacePartition]);

  // Browser session storage remains the immediate local cache and guest fallback.
  useEffect(() => {
    if (!ready || !scope) return;
    writeStoredState(scopedStorageKey(scope), state);
  }, [state, ready, scope]);

  // Sync only meaningful academic data. The one-second timer tick is excluded so
  // it cannot create a Firestore write every second or restart a debounce loop.
  const cloudSyncKey = studyWorkspaceSyncKey(state);
  useEffect(() => {
    if (!ready || !accountUid || !cloudReadyRef.current) return;
    if (cloudSyncKey === lastSyncPayloadKeyRef.current) return;

    if (syncTimeoutRef.current !== null) window.clearTimeout(syncTimeoutRef.current);
    syncTimeoutRef.current = window.setTimeout(() => {
      syncTimeoutRef.current = null;
      void syncNow(accountUid);
    }, 900);

    return () => {
      if (syncTimeoutRef.current !== null) {
        window.clearTimeout(syncTimeoutRef.current);
        syncTimeoutRef.current = null;
      }
    };
  }, [cloudSyncKey, ready, accountUid, syncNow]);

  // Reconcile when a student returns to a tab so changes made on another
  // device are pulled without requiring a full reload. This is not a live
  // keystroke subscription; it avoids an always-on listener for private notes.
  useEffect(() => {
    if (!accountUid) return;
    const refreshWorkspace = () => {
      if (document.visibilityState === 'visible') void syncNow(accountUid);
    };
    window.addEventListener('online', refreshWorkspace);
    window.addEventListener('focus', refreshWorkspace);
    document.addEventListener('visibilitychange', refreshWorkspace);
    return () => {
      window.removeEventListener('online', refreshWorkspace);
      window.removeEventListener('focus', refreshWorkspace);
      document.removeEventListener('visibilitychange', refreshWorkspace);
    };
  }, [accountUid, syncNow]);

  const clearWorkspace = useCallback(async () => {
    if (syncTimeoutRef.current !== null) {
      window.clearTimeout(syncTimeoutRef.current);
      syncTimeoutRef.current = null;
    }

    if (accountUid) {
      setSyncStatus('syncing');
      try {
        await clearStudentStudyWorkspace(accountUid);
      } catch {
        setSyncStatus('error');
        setSyncError('Curiva could not clear the cloud workspace. No local data was removed.');
        throw new Error('Could not clear the cloud study workspace. Please retry.');
      }
    }

    const cleared = emptyState();
    syncQueuedRef.current = false;
    syncBaseRef.current = cleared;
    if (accountUid) writeStoredState(scopedSyncBaseStorageKey(`account:${accountUid}:${workspacePartition}`), cleared);
    lastSyncPayloadKeyRef.current = studyWorkspaceSyncKey(cleared);
    stateRef.current = cleared;
    setState(cleared);
    setSyncError(null);
    setSyncStatus(accountUid ? 'synced' : 'local');
    setLastSyncedAt(accountUid ? Date.now() : null);
  }, [accountUid]);

  useEffect(() => {
    const { running, deadlineAt, mode, durationMinutes, topic } = state.timer;
    if (!running || deadlineAt === null) return;

    const tick = () => {
      const now = Date.now();
      const { remainingSeconds, expired } = getStudyTimerTick(
        { running: true, deadlineAt, remainingSeconds: state.timer.remainingSeconds },
        now,
      );
      const completedSession: StudySession | null = expired && mode === 'focus'
        ? {
            id: id(),
            date: studyDateKey(),
            minutes: durationMinutes,
            topic: topic.trim().slice(0, 180) || 'Focus session',
          }
        : null;

      setState(current => {
        if (!current.timer.running || current.timer.deadlineAt !== deadlineAt) return current;
        if (current.timer.remainingSeconds === remainingSeconds && !expired) return current;

        const nextTimer: StudyTimer = {
          ...current.timer,
          remainingSeconds,
          running: expired ? false : current.timer.running,
          deadlineAt: expired ? null : current.timer.deadlineAt,
        };

        return {
          ...current,
          timer: nextTimer,
          ...(completedSession
            ? { sessions: [completedSession, ...current.sessions].slice(0, 500) }
            : {}),
        };
      });
    };

    tick();
    const intervalId = window.setInterval(tick, 1000);
    return () => window.clearInterval(intervalId);
  }, [
    state.timer.running,
    state.timer.deadlineAt,
    state.timer.mode,
    state.timer.durationMinutes,
    state.timer.topic,
  ]);

  const addTask = useCallback((title: string, subject?: string, chapter?: string) => {
    const clean = title.trim();
    if (!clean) return;
    const safeSubject = subject?.trim().slice(0, 120);
    const safeChapter = chapter?.trim().slice(0, 180);
    setState(current => ({
      ...current,
      tasks: [{
        id: id(), title: clean.slice(0, 160), done: false, date: studyDateKey(),
        updatedAt: new Date().toISOString(),
        ...(safeSubject ? { subject: safeSubject } : {}),
        ...(safeChapter ? { chapter: safeChapter } : {}),
      }, ...current.tasks].slice(0, 300),
    }));
  }, []);
  const toggleTask = useCallback((taskId: string) => setState(current => ({ ...current, tasks: current.tasks.map(task => task.id === taskId ? { ...task, done: !task.done, updatedAt: new Date().toISOString() } : task) })), []);
  const deleteTask = useCallback((taskId: string) => setState(current => ({ ...current, tasks: current.tasks.filter(task => task.id !== taskId) })), []);
  const saveNote = useCallback((note: Omit<StudyNote, 'id' | 'updatedAt'> & { id?: string }) => {
    const clean = note.content.trim();
    if (!clean) return;
    const subject = note.subject?.trim().slice(0, 120);
    const chapter = note.chapter?.trim().slice(0, 180);
    const next: StudyNote = {
      id: note.id || id(),
      title: note.title.trim().slice(0, 160) || 'Study note',
      content: clean.slice(0, 4000),
      ...(subject ? { subject } : {}),
      ...(chapter ? { chapter } : {}),
      updatedAt: new Date().toISOString(),
    };
    setState(current => ({ ...current, notes: [next, ...current.notes.filter(item => item.id !== next.id)] .slice(0, 40) }));
  }, []);
  const deleteNote = useCallback((noteId: string) => setState(current => ({ ...current, notes: current.notes.filter(note => note.id !== noteId) })), []);
  const addCard = useCallback((front: string, back: string, subject?: string, chapter?: string) => {
    const safeFront = front.trim().slice(0, 300);
    const safeBack = back.trim().slice(0, 800);
    if (!safeFront || !safeBack) return;
    const safeSubject = subject?.trim().slice(0, 120);
    const safeChapter = chapter?.trim().slice(0, 180);
    const createdAt = new Date().toISOString();
    const schedule = normalizeFlashcardReviewMetadata({ createdAt }, Date.parse(createdAt));
    const difficulty: StudyFlashcardDifficulty = 'unrated';
    setState(current => ({
      ...current,
      cards: [{
        id: id(),
        front: safeFront,
        back: safeBack,
        remedyOrTopic: safeSubject || safeFront.slice(0, 180),
        syllabusCode: null,
        difficulty,
        ...(safeSubject ? { subject: safeSubject } : {}),
        ...(safeChapter ? { chapter: safeChapter } : {}),
        createdAt,
        ...schedule,
        reviewDueAt: schedule.dueAt,
      }, ...current.cards].slice(0, 150),
    }));
  }, []);
  const reviewCard = useCallback((cardId: string, rating: SpacedRepetitionRating) => {
    const difficulty: StudyFlashcardDifficulty = rating === 'easy'
      ? 'easy'
      : rating === 'good'
        ? 'medium'
        : 'hard';
    setState(current => ({
      ...current,
      cards: current.cards.map(card => {
        if (card.id !== cardId) return card;
        const schedule = scheduleNextReview(card, rating);
        return { ...card, ...schedule, reviewDueAt: schedule.dueAt, difficulty };
      }),
    }));
  }, []);
  const addSession = useCallback((minutes: number, topic: string, subject?: string) => {
    const duration = Math.min(720, Math.max(1, Math.round(minutes)));
    const safeTopic = topic.trim().slice(0, 180) || 'Study session';
    const safeSubject = subject?.trim().slice(0, 120);
    setState(current => ({
      ...current,
      sessions: [{
        id: id(), date: studyDateKey(), minutes: duration, topic: safeTopic,
        ...(safeSubject ? { subject: safeSubject } : {}),
      }, ...current.sessions].slice(0, 500),
    }));
  }, []);
  const addReadingLog = useCallback((log: Omit<StudyReadingLog, 'id' | 'date'>) => {
    const subject = log.subject.trim().slice(0, 120);
    const chapter = log.chapter.trim().slice(0, 180);
    if (!subject && !chapter) return;
    setState(current => ({
      ...current,
      readingLogs: [{
        subject, chapter, id: id(), date: studyDateKey(),
        ...(log.pages ? { pages: log.pages.trim().slice(0, 80) } : {}),
        ...(log.notes ? { notes: log.notes.trim().slice(0, 500) } : {}),
      }, ...current.readingLogs].slice(0, 150),
    }));
  }, []);
  const saveReflection = useCallback((learned: string, improve: string) => {
    const date = studyDateKey();
    setState(current => {
      const next = { id: id(), date, learned: learned.slice(0, 1000), improve: improve.slice(0, 1000) };
      return { ...current, reflections: [next, ...current.reflections.filter(item => item.date !== date)].slice(0, 50) };
    });
  }, []);
  const setGoals = useCallback((daily: number, weekly: number) => setState(current => ({
    ...current, dailyGoal: Math.min(720, Math.max(5, Math.round(daily))),
    weeklyGoal: Math.min(5000, Math.max(30, Math.round(weekly)))
  })), []);
  const setExamDate = useCallback((date: string) => setState(current => ({ ...current, examDate: /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : '' })), []);
  const setFocusMode = useCallback((enabled: boolean) => setState(current => ({ ...current, focusMode: enabled })), []);
  const startTimer = useCallback((topic?: string) => setState(current => {
    const seconds = current.timer.remainingSeconds > 0 ? current.timer.remainingSeconds : current.timer.durationMinutes * 60;
    return { ...current, timer: { ...current.timer, topic: topic?.trim().slice(0, 180) || current.timer.topic, running: true, remainingSeconds: seconds, deadlineAt: Date.now() + seconds * 1000 } };
  }), []);
  const pauseTimer = useCallback(() => setState(current => {
    const remainingSeconds = current.timer.deadlineAt ? Math.max(0, Math.ceil((current.timer.deadlineAt - Date.now()) / 1000)) : current.timer.remainingSeconds;
    return { ...current, timer: { ...current.timer, running: false, remainingSeconds, deadlineAt: null } };
  }), []);
  const resetTimer = useCallback((mode: StudyTimerMode = 'focus', minutes?: number) => setState(current => {
    const durationMinutes = Math.min(120, Math.max(5, Math.round(minutes || (mode === 'focus' ? current.timer.durationMinutes : 5))));
    return { ...current, timer: { ...current.timer, mode, durationMinutes, remainingSeconds: durationMinutes * 60, running: false, deadlineAt: null } };
  }), []);
  const clearSessions = useCallback(() => setState(current => ({ ...current, sessions: [] })), []);

  const today = studyDateKey();
  const todayMinutes = state.sessions.filter(session => session.date === today).reduce((sum, session) => sum + session.minutes, 0);
  const weekStart = new Date(); weekStart.setHours(0, 0, 0, 0); weekStart.setDate(weekStart.getDate() - 6);
  const weeklyMinutes = state.sessions.filter(session => {
    const date = new Date(`${session.date}T00:00:00`).getTime();
    return Number.isFinite(date) && date >= weekStart.getTime();
  }).reduce((sum, session) => sum + session.minutes, 0);
  const activeDates = [...new Set(state.sessions.map(session => session.date))].sort().reverse();
  let streak = 0;
  if (activeDates.length) {
    const start = new Date(`${activeDates[0]}T00:00:00`);
    const todayDate = new Date(`${today}T00:00:00`);
    const gap = Math.round((todayDate.getTime() - start.getTime()) / 86400000);
    if (gap <= 1) {
      let expected = new Date(start);
      for (const date of activeDates) {
        if (date !== studyDateKey(expected)) break;
        streak += 1;
        expected.setDate(expected.getDate() - 1);
      }
    }
  }

  const value = useMemo<StudyToolkitContextValue>(() => ({
    state, ready, signedIn, syncStatus, syncError, lastSyncedAt, clearWorkspace,
    todayMinutes, weeklyMinutes, streak,
    addTask, toggleTask, deleteTask, saveNote, deleteNote, addCard, reviewCard, addSession, addReadingLog,
    saveReflection, setGoals, setExamDate, setFocusMode, startTimer, pauseTimer, resetTimer, clearSessions
  }), [state, ready, signedIn, syncStatus, syncError, lastSyncedAt, clearWorkspace, todayMinutes, weeklyMinutes, streak, addTask, toggleTask, deleteTask, saveNote, deleteNote, addCard, reviewCard, addSession, addReadingLog, saveReflection, setGoals, setExamDate, setFocusMode, startTimer, pauseTimer, resetTimer, clearSessions]);

  return <StudyToolkitContext.Provider value={value}>{children}</StudyToolkitContext.Provider>;
}

export function useStudyToolkit() {
  const value = useContext(StudyToolkitContext);
  if (!value) throw new Error('useStudyToolkit must be used inside StudyToolkitProvider.');
  return value;
}
