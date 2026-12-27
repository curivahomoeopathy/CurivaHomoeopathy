export type ExamSource = 'aiapget' | 'upsc-md';

export type ExamQuestionForScoring = {
  id: string;
  correctIndex: number;
};

export type ExamAttemptRecord = {
  id: string;
  source: ExamSource;
  title: string;
  completedAt: string;
  total: number;
  correct: number;
  incorrect: number;
  unanswered: number;
  percent: number;
  durationSeconds: number;
  missedQuestionIds: string[];
  flaggedQuestionIds: string[];
};

export type ExamStorage = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

const HISTORY_LIMIT = 30;
const QUESTION_ID_LIMIT = 100;
const ATTEMPT_KEY_PREFIX = 'curiva-exam-centre:v1:';

function safeScope(scope: string): string {
  const value = scope.trim().slice(0, 128);
  return value ? encodeURIComponent(value) : 'guest';
}

export function getExamHistoryKey(scope: string): string {
  return ATTEMPT_KEY_PREFIX + safeScope(scope);
}

/** Fisher–Yates shuffle; unlike sort(() => Math.random() - .5), every position is sampled fairly. */
export function shuffleItems<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const value = random();
    const safeValue = Number.isFinite(value) ? Math.min(0.999999999, Math.max(0, value)) : 0;
    const swapIndex = Math.floor(safeValue * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

function uniqueIds(values: unknown): string[] {
  if (!Array.isArray(values)) return [];
  return [...new Set(values
    .filter((value): value is string => typeof value === 'string' && value.length > 0)
    .map(value => value.slice(0, QUESTION_ID_LIMIT)))].slice(0, 100);
}

function normalizeAttempt(value: unknown): ExamAttemptRecord | null {
  if (!value || typeof value !== 'object') return null;
  const item = value as Partial<ExamAttemptRecord>;
  if (item.source !== 'aiapget' && item.source !== 'upsc-md') return null;
  if (typeof item.id !== 'string' || !item.id.trim()) return null;
  if (typeof item.completedAt !== 'string' || !Number.isFinite(Date.parse(item.completedAt))) return null;

  const total = typeof item.total === 'number' && Number.isFinite(item.total)
    ? Math.min(100, Math.max(0, Math.round(item.total))) : 0;
  const correct = typeof item.correct === 'number' && Number.isFinite(item.correct)
    ? Math.min(total, Math.max(0, Math.round(item.correct))) : 0;
  const incorrect = typeof item.incorrect === 'number' && Number.isFinite(item.incorrect)
    ? Math.min(total - correct, Math.max(0, Math.round(item.incorrect))) : 0;
  const unanswered = typeof item.unanswered === 'number' && Number.isFinite(item.unanswered)
    ? Math.min(total - correct - incorrect, Math.max(0, Math.round(item.unanswered))) : total - correct - incorrect;

  return {
    id: item.id.slice(0, 100),
    source: item.source,
    title: typeof item.title === 'string' ? item.title.slice(0, 100) : 'Mock examination',
    completedAt: item.completedAt,
    total,
    correct,
    incorrect,
    unanswered,
    percent: total ? Math.round(correct / total * 100) : 0,
    durationSeconds: typeof item.durationSeconds === 'number' && Number.isFinite(item.durationSeconds)
      ? Math.min(7200, Math.max(0, Math.round(item.durationSeconds))) : 0,
    missedQuestionIds: uniqueIds(item.missedQuestionIds),
    flaggedQuestionIds: uniqueIds(item.flaggedQuestionIds),
  };
}

export function gradeExamAttempt(input: {
  source: ExamSource;
  title: string;
  questions: readonly ExamQuestionForScoring[];
  answers: Record<string, number>;
  flaggedQuestionIds: readonly string[];
  durationSeconds: number;
  completedAt?: string;
  id?: string;
}): ExamAttemptRecord {
  let correct = 0;
  let incorrect = 0;
  const missedQuestionIds: string[] = [];

  for (const question of input.questions) {
    const answer = input.answers[question.id];
    if (answer === undefined) continue;
    if (answer === question.correctIndex) {
      correct += 1;
    } else {
      incorrect += 1;
      missedQuestionIds.push(question.id);
    }
  }

  const total = input.questions.length;
  const unanswered = total - correct - incorrect;
  const completedAt = input.completedAt || new Date().toISOString();
  const generatedId = input.id ||
    (typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : 'exam-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8));

  return {
    id: generatedId.slice(0, 100),
    source: input.source,
    title: input.title.trim().slice(0, 100) || 'Mock examination',
    completedAt,
    total,
    correct,
    incorrect,
    unanswered,
    percent: total ? Math.round(correct / total * 100) : 0,
    durationSeconds: Math.min(7200, Math.max(0, Math.round(input.durationSeconds))),
    missedQuestionIds: missedQuestionIds.slice(0, 100),
    flaggedQuestionIds: uniqueIds(input.flaggedQuestionIds),
  };
}

export function readExamAttempts(storage: ExamStorage | null, scope: string): ExamAttemptRecord[] {
  if (!storage) return [];
  try {
    const raw = storage.getItem(getExamHistoryKey(scope));
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map(normalizeAttempt)
      .filter((item): item is ExamAttemptRecord => item !== null)
      .slice(0, HISTORY_LIMIT);
  } catch {
    return [];
  }
}

export function writeExamAttempts(
  storage: ExamStorage | null,
  scope: string,
  attempts: readonly ExamAttemptRecord[],
): boolean {
  if (!storage) return false;
  try {
    const safe = attempts
      .map(normalizeAttempt)
      .filter((item): item is ExamAttemptRecord => item !== null)
      .slice(0, HISTORY_LIMIT);
    storage.setItem(getExamHistoryKey(scope), JSON.stringify(safe));
    return true;
  } catch {
    return false;
  }
}

export function appendExamAttempt(
  attempts: readonly ExamAttemptRecord[],
  nextAttempt: ExamAttemptRecord,
): ExamAttemptRecord[] {
  const safe = [nextAttempt, ...attempts.filter(item => item.id !== nextAttempt.id)]
    .map(normalizeAttempt)
    .filter((item): item is ExamAttemptRecord => item !== null);
  return safe.slice(0, HISTORY_LIMIT);
}

export function clearExamAttempts(storage: ExamStorage | null, scope: string): boolean {
  if (!storage) return false;
  try {
    storage.removeItem(getExamHistoryKey(scope));
    return true;
  } catch {
    return false;
  }
}
