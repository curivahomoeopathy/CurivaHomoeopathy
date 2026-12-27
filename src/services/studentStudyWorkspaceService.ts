import {
  auth,
  collection,
  db,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  setDoc,
} from '../lib/firebase';
import type { StudyToolkitState } from '../context/StudyToolkitContext';
import { mergeStudyToolkitStates } from '../utils/studyToolkitSync';
import { normalizeFlashcardReviewMetadata } from '../utils/spacedRepetition';

type WorkspaceCollection =
  | 'tasks'
  | 'notes'
  | 'cards'
  | 'sessions'
  | 'readingLogs'
  | 'reflections';

type WorkspaceItem = { id: string; [key: string]: unknown };

const COLLECTIONS: WorkspaceCollection[] = [
  'tasks',
  'notes',
  'cards',
  'sessions',
  'readingLogs',
  'reflections',
];

const EMPTY_TIMER: StudyToolkitState['timer'] = {
  mode: 'focus',
  durationMinutes: 25,
  remainingSeconds: 1500,
  running: false,
  deadlineAt: null,
  topic: 'General revision',
};

function assertCurrentOwner(uid: string): void {
  if (!uid || auth.currentUser?.uid !== uid) {
    throw new Error('Your sign-in changed. Reopen My Study and try again.');
  }
}

function safeItems<T extends WorkspaceItem>(snapshot: {
  docs: Array<{ id: string; data: () => Record<string, unknown> }>;
}, limit: number): T[] {
  return snapshot.docs
    .map((item) => ({ ...item.data(), id: item.id }) as T)
    .slice(0, limit);
}

function emptyWorkspace(): StudyToolkitState {
  return {
    version: 1,
    tasks: [],
    notes: [],
    cards: [],
    sessions: [],
    readingLogs: [],
    reflections: [],
    dailyGoal: 60,
    weeklyGoal: 300,
    examDate: '',
    focusMode: false,
    timer: { ...EMPTY_TIMER },
  };
}

function sameValue(left: unknown, right: unknown): boolean {
  return JSON.stringify(left) === JSON.stringify(right);
}

function collectionPath(uid: string, name: WorkspaceCollection): string {
  return `studentStudyWorkspaces/${uid}/${name}`;
}

async function readRemoteWorkspace(uid: string): Promise<{
  state: StudyToolkitState;
  rootExists: boolean;
  rootData: Record<string, unknown>;
  records: Record<WorkspaceCollection, WorkspaceItem[]>;
}> {
  assertCurrentOwner(uid);

  const rootRef = doc(db, 'studentStudyWorkspaces', uid);
  const [rootSnapshot, ...recordSnapshots] = await Promise.all([
    getDoc(rootRef),
    ...COLLECTIONS.map((name) => getDocs(collection(db, collectionPath(uid, name)))),
  ]);

  const records = Object.fromEntries(COLLECTIONS.map((name, index) => [
    name,
    safeItems<WorkspaceItem>(recordSnapshots[index] as { docs: Array<{ id: string; data: () => Record<string, unknown> }> }, 500),
  ])) as Record<WorkspaceCollection, WorkspaceItem[]>;
  // Older account cards did not have scheduling fields. Normalize them in memory
  // so the due queue can include them without requiring a migration transaction.
  records.cards = records.cards.map((card) => ({
    ...card,
    ...normalizeFlashcardReviewMetadata(card as Parameters<typeof normalizeFlashcardReviewMetadata>[0]),
  }));

  const rootData = rootSnapshot.exists() ? rootSnapshot.data() || {} : {};
  const defaults = emptyWorkspace();
  const state: StudyToolkitState = {
    ...defaults,
    tasks: records.tasks as StudyToolkitState['tasks'],
    notes: records.notes as StudyToolkitState['notes'],
    cards: records.cards as StudyToolkitState['cards'],
    sessions: records.sessions as StudyToolkitState['sessions'],
    readingLogs: records.readingLogs as StudyToolkitState['readingLogs'],
    reflections: records.reflections as StudyToolkitState['reflections'],
    dailyGoal: typeof rootData.dailyGoal === 'number' ? rootData.dailyGoal : defaults.dailyGoal,
    weeklyGoal: typeof rootData.weeklyGoal === 'number' ? rootData.weeklyGoal : defaults.weeklyGoal,
    examDate: typeof rootData.examDate === 'string' ? rootData.examDate : defaults.examDate,
    focusMode: rootData.focusMode === true,
    // Running timers are device-local by design. A phone and laptop must not
    // unexpectedly start or complete the same focus session.
    timer: { ...EMPTY_TIMER },
  };

  return {
    state,
    rootExists: rootSnapshot.exists(),
    rootData,
    records,
  };
}

async function writeCollection(
  uid: string,
  name: WorkspaceCollection,
  remoteItems: WorkspaceItem[],
  nextItems: WorkspaceItem[],
): Promise<void> {
  const remoteById = new Map(remoteItems.map((item) => [item.id, item]));
  const nextById = new Map(nextItems.map((item) => [item.id, item]));
  const operations: Array<() => Promise<unknown>> = [];

  for (const remoteItem of remoteItems) {
    if (!nextById.has(remoteItem.id)) {
      operations.push(() => deleteDoc(doc(db, collectionPath(uid, name), remoteItem.id)));
    }
  }

  for (const nextItem of nextItems) {
    const current = remoteById.get(nextItem.id);
    if (!current || !sameValue(current, nextItem)) {
      operations.push(() => setDoc(doc(db, collectionPath(uid, name), nextItem.id), nextItem));
    }
  }

  // Limit concurrent writes so a large legacy workspace cannot create a burst
  // of hundreds of simultaneous Firestore requests.
  for (let index = 0; index < operations.length; index += 20) {
    await Promise.all(operations.slice(index, index + 20).map((operation) => operation()));
  }
}

/**
 * Synchronises the authenticated user's academic workspace.
 *
 * The main document stores only study settings; individual records live in
 * bounded, owner-only subcollections. The active timer is intentionally local.
 */
export async function syncStudentStudyWorkspace(
  uid: string,
  local: StudyToolkitState,
  base: StudyToolkitState,
  preferLocalScalarConflicts = true,
): Promise<StudyToolkitState> {
  assertCurrentOwner(uid);
  const remote = await readRemoteWorkspace(uid);
  const merged = mergeStudyToolkitStates(
    base,
    local,
    { ...remote.state, timer: local.timer },
    preferLocalScalarConflicts,
  );
  const next: StudyToolkitState = { ...merged, timer: local.timer };

  const rootPayload = {
    uid,
    version: 1,
    dailyGoal: next.dailyGoal,
    weeklyGoal: next.weeklyGoal,
    examDate: next.examDate,
    focusMode: next.focusMode,
    updatedAt: serverTimestamp(),
  };

  const existingRoot = remote.rootData;
  const rootChanged = !remote.rootExists ||
    existingRoot.uid !== uid ||
    existingRoot.version !== 1 ||
    existingRoot.dailyGoal !== next.dailyGoal ||
    existingRoot.weeklyGoal !== next.weeklyGoal ||
    existingRoot.examDate !== next.examDate ||
    existingRoot.focusMode !== next.focusMode;

  if (rootChanged) {
    await setDoc(doc(db, 'studentStudyWorkspaces', uid), rootPayload);
  }

  await Promise.all(COLLECTIONS.map((name) => writeCollection(
    uid,
    name,
    remote.records[name],
    next[name] as WorkspaceItem[],
  )));

  return next;
}

/** Deletes all cloud records for the current owner, including nested records. */
export async function clearStudentStudyWorkspace(uid: string): Promise<void> {
  assertCurrentOwner(uid);

  for (const name of COLLECTIONS) {
    const snapshot = await getDocs(collection(db, collectionPath(uid, name)));
    for (let index = 0; index < snapshot.docs.length; index += 20) {
      await Promise.all(snapshot.docs.slice(index, index + 20).map((item) =>
        deleteDoc(doc(db, collectionPath(uid, name), item.id)),
      ));
    }
  }

  await deleteDoc(doc(db, 'studentStudyWorkspaces', uid));
}
