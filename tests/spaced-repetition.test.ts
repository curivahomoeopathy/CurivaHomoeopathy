import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getDueStudyCards,
  normalizeFlashcardReviewMetadata,
  scheduleNextReview,
} from '../src/utils/spacedRepetition.ts';

const NOW = new Date('2026-12-27T10:00:00.000Z');
const BASE_CARD = {
  createdAt: NOW.toISOString(),
  dueAt: NOW.toISOString(),
  updatedAt: NOW.toISOString(),
  lastReviewedAt: '',
  repetitions: 0,
  intervalDays: 0,
  easeFactor: 2.5,
  reviewCount: 0,
};

test('Again schedules a short retry and resets the successful-recall streak', () => {
  const next = scheduleNextReview({ ...BASE_CARD, repetitions: 3, intervalDays: 21 }, 'again', NOW);
  assert.equal(next.dueAt, '2026-12-27T10:10:00.000Z');
  assert.equal(next.repetitions, 0);
  assert.equal(next.intervalDays, 0);
  assert.equal(next.reviewCount, 1);
  assert.equal(next.lastReviewedAt, NOW.toISOString());
});

test('Hard schedules a cautious one-day interval and lowers the ease factor', () => {
  const next = scheduleNextReview(BASE_CARD, 'hard', NOW);
  assert.equal(next.intervalDays, 1);
  assert.equal(next.dueAt, '2026-12-28T10:00:00.000Z');
  assert.equal(next.easeFactor, 2.36);
  assert.equal(next.repetitions, 1);
});

test('Good follows the initial one-day and six-day review steps', () => {
  const first = scheduleNextReview(BASE_CARD, 'good', NOW);
  const second = scheduleNextReview(first, 'good', new Date('2026-12-28T10:00:00.000Z'));
  assert.equal(first.intervalDays, 1);
  assert.equal(second.intervalDays, 6);
  assert.equal(second.repetitions, 2);
});

test('Easy starts with a longer interval and remains bounded', () => {
  const first = scheduleNextReview(BASE_CARD, 'easy', NOW);
  const second = scheduleNextReview(first, 'easy', new Date('2026-12-31T10:00:00.000Z'));
  assert.equal(first.intervalDays, 4);
  assert.equal(second.intervalDays, 8);
  const veryLong = scheduleNextReview({
    ...BASE_CARD, repetitions: 20, intervalDays: 3500, easeFactor: 3,
  }, 'easy', NOW);
  assert.equal(veryLong.intervalDays, 3650);
});

test('older flashcards receive a valid immediately-due schedule', () => {
  const normalized = normalizeFlashcardReviewMetadata(
    { createdAt: '2026-12-20T08:30:00.000Z' },
    NOW.getTime(),
  );
  assert.equal(normalized.dueAt, '2026-12-20T08:30:00.000Z');
  assert.equal(normalized.updatedAt, '2026-12-20T08:30:00.000Z');
  assert.equal(normalized.repetitions, 0);
  assert.equal(normalized.easeFactor, 2.5);
  assert.equal(normalized.lastReviewedAt, '');
});

test('review queue includes due cards first and leaves future cards scheduled', () => {
  const cards = [
    { id: 'future', dueAt: '2026-12-28T10:00:00.000Z' },
    { id: 'later-due', dueAt: '2026-12-27T09:00:00.000Z' },
    { id: 'first-due', dueAt: '2026-12-27T08:00:00.000Z' },
  ];
  assert.deepEqual(
    getDueStudyCards(cards, NOW.getTime()).map(card => card.id),
    ['first-due', 'later-due'],
  );
});
