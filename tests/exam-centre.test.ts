import test from 'node:test';
import assert from 'node:assert/strict';
import {
  appendExamAttempt,
  clearExamAttempts,
  getExamHistoryKey,
  gradeExamAttempt,
  readExamAttempts,
  shuffleItems,
  writeExamAttempts,
  type ExamAttemptRecord,
  type ExamStorage,
} from '../src/utils/examCentre.ts';

class MemoryStorage implements ExamStorage {
  private values = new Map<string, string>();
  getItem(key: string) { return this.values.get(key) ?? null; }
  setItem(key: string, value: string) { this.values.set(key, value); }
  removeItem(key: string) { this.values.delete(key); }
}

const questions = [
  { id: 'q1', correctIndex: 1 },
  { id: 'q2', correctIndex: 0 },
  { id: 'q3', correctIndex: 2 },
];

test('Fisher–Yates shuffling keeps every item and is deterministic with an injected random source', () => {
  assert.deepEqual(shuffleItems([1, 2, 3, 4], () => 0), [2, 3, 4, 1]);
  assert.deepEqual(shuffleItems([1, 2, 3, 4], () => 0.999999), [1, 2, 3, 4]);
  const shuffled = shuffleItems([1, 2, 3, 4], () => 0.5);
  assert.equal(new Set(shuffled).size, 4);
  assert.deepEqual([...shuffled].sort(), [1, 2, 3, 4]);
});

test('grading distinguishes correct, incorrect and unanswered questions without negative marking', () => {
  const result = gradeExamAttempt({
    source: 'aiapget',
    title: 'Anatomy mock',
    questions,
    answers: { q1: 1, q2: 3 },
    flaggedQuestionIds: ['q3'],
    durationSeconds: 315,
    completedAt: '2026-12-27T10:00:00.000Z',
    id: 'attempt-1',
  });

  assert.equal(result.total, 3);
  assert.equal(result.correct, 1);
  assert.equal(result.incorrect, 1);
  assert.equal(result.unanswered, 1);
  assert.equal(result.percent, 33);
  assert.deepEqual(result.missedQuestionIds, ['q2']);
  assert.deepEqual(result.flaggedQuestionIds, ['q3']);
  assert.equal(result.durationSeconds, 315);
});

test('UPSC/MD source is retained separately in attempt summaries', () => {
  const result = gradeExamAttempt({
    source: 'upsc-md',
    title: 'UPSC solved paper',
    questions: [{ id: 'c-1', correctIndex: 2 }],
    answers: { 'c-1': 2 },
    flaggedQuestionIds: [],
    durationSeconds: 5,
    completedAt: '2026-12-27T11:00:00.000Z',
    id: 'attempt-upsc',
  });
  assert.equal(result.source, 'upsc-md');
  assert.equal(result.correct, 1);
  assert.equal(result.percent, 100);
});

test('attempt history is isolated by browser profile scope', () => {
  assert.notEqual(getExamHistoryKey('guest'), getExamHistoryKey('account-a'));
  assert.notEqual(getExamHistoryKey('account-a'), getExamHistoryKey('account-b'));
});

test('attempt history round-trips with strict bounds and rejects malformed entries', () => {
  const storage = new MemoryStorage();
  const valid = gradeExamAttempt({
    source: 'aiapget',
    title: 'Physiology paper',
    questions,
    answers: { q1: 1 },
    flaggedQuestionIds: ['q2'],
    durationSeconds: 90,
    completedAt: '2026-12-27T10:00:00.000Z',
    id: 'attempt-valid',
  });
  assert.equal(writeExamAttempts(storage, 'guest', [valid, { ...valid, source: 'invalid' } as unknown as ExamAttemptRecord]), true);
  const loaded = readExamAttempts(storage, 'guest');
  assert.equal(loaded.length, 1);
  assert.equal(loaded[0].id, 'attempt-valid');
  assert.equal(loaded[0].percent, 33);
  assert.deepEqual(loaded[0].flaggedQuestionIds, ['q2']);
});

test('history keeps only the newest thirty attempts', () => {
  const attempts = Array.from({ length: 35 }, (_, index) => ({
    id: 'attempt-' + index,
    source: 'aiapget' as const,
    title: 'Practice',
    completedAt: '2026-12-27T10:00:00.000Z',
    total: 10,
    correct: index % 10,
    incorrect: 0,
    unanswered: 10 - (index % 10),
    percent: index * 10,
    durationSeconds: 600,
    missedQuestionIds: [],
    flaggedQuestionIds: [],
  }));
  const kept = appendExamAttempt(attempts.slice(1), attempts[0]);
  assert.equal(kept.length, 30);
  assert.equal(kept[0].id, 'attempt-0');
});

test('clearing history removes only the selected scope', () => {
  const storage = new MemoryStorage();
  const attempt = gradeExamAttempt({
    source: 'aiapget',
    title: 'Practice',
    questions: [{ id: 'q1', correctIndex: 0 }],
    answers: { q1: 0 },
    flaggedQuestionIds: [],
    durationSeconds: 60,
    id: 'attempt-guest',
  });
  writeExamAttempts(storage, 'guest', [attempt]);
  writeExamAttempts(storage, 'learner-1', [{ ...attempt, id: 'attempt-account' }]);
  assert.equal(clearExamAttempts(storage, 'guest'), true);
  assert.equal(readExamAttempts(storage, 'guest').length, 0);
  assert.equal(readExamAttempts(storage, 'learner-1').length, 1);
});

test('storage failures degrade to empty in-memory history', () => {
  const blocked: ExamStorage = {
    getItem: () => { throw new Error('blocked'); },
    setItem: () => { throw new Error('blocked'); },
    removeItem: () => { throw new Error('blocked'); },
  };
  assert.deepEqual(readExamAttempts(blocked, 'guest'), []);
  const attempt = gradeExamAttempt({
    source: 'aiapget', title: 'Practice', questions: [], answers: {},
    flaggedQuestionIds: [], durationSeconds: 0, id: 'empty',
  });
  assert.equal(writeExamAttempts(blocked, 'guest', [attempt]), false);
  assert.equal(clearExamAttempts(blocked, 'guest'), false);
});
