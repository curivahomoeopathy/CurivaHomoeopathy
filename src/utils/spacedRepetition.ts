export type SpacedRepetitionRating = 'again' | 'hard' | 'good' | 'easy';

export type ReviewSchedule = {
  dueAt: string;
  updatedAt: string;
  lastReviewedAt: string;
  repetitions: number;
  intervalDays: number;
  easeFactor: number;
  reviewCount: number;
};

type ReviewMetadataInput = {
  createdAt?: unknown;
  dueAt?: unknown;
  updatedAt?: unknown;
  lastReviewedAt?: unknown;
  repetitions?: unknown;
  intervalDays?: unknown;
  easeFactor?: unknown;
  reviewCount?: unknown;
};

const DAY_MS = 24 * 60 * 60 * 1000;
const AGAIN_DELAY_MS = 10 * 60 * 1000;
const MAX_INTERVAL_DAYS = 3650;

function isTimestamp(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0 && value.length <= 40 &&
    Number.isFinite(Date.parse(value));
}

function boundedInteger(value: unknown, fallback: number, min: number, max: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, Math.round(value)));
}

function boundedEase(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return 2.5;
  return Math.min(3, Math.max(1.3, Number(value.toFixed(2))));
}

/**
 * Supplies a safe schedule for older cards created before spaced revision existed.
 * Their original creation date becomes the first due date, so they enter the queue.
 */
export function normalizeFlashcardReviewMetadata(
  card: ReviewMetadataInput,
  now = Date.now(),
): ReviewSchedule {
  const fallback = new Date(Number.isFinite(now) ? now : Date.now()).toISOString();
  const createdAt = isTimestamp(card.createdAt) ? card.createdAt : fallback;
  return {
    dueAt: isTimestamp(card.dueAt) ? card.dueAt : createdAt,
    updatedAt: isTimestamp(card.updatedAt) ? card.updatedAt : createdAt,
    lastReviewedAt: card.lastReviewedAt === '' ? '' :
      (isTimestamp(card.lastReviewedAt) ? card.lastReviewedAt : ''),
    repetitions: boundedInteger(card.repetitions, 0, 0, 10000),
    intervalDays: boundedInteger(card.intervalDays, 0, 0, MAX_INTERVAL_DAYS),
    easeFactor: boundedEase(card.easeFactor),
    reviewCount: boundedInteger(card.reviewCount, 0, 0, 100000),
  };
}

/**
 * A bounded SM-2-inspired schedule. Again retries in ten minutes; successful
 * recall ratings increase the interval, while harder recalls lower the ease factor.
 */
export function scheduleNextReview(
  current: ReviewMetadataInput,
  rating: SpacedRepetitionRating,
  now: Date | number = Date.now(),
): ReviewSchedule {
  const nowMs = now instanceof Date ? now.getTime() : now;
  const safeNow = Number.isFinite(nowMs) ? nowMs : Date.now();
  const reviewedAt = new Date(safeNow).toISOString();
  const previous = normalizeFlashcardReviewMetadata({
    ...current,
    createdAt: isTimestamp(current.createdAt) ? current.createdAt : reviewedAt,
  }, safeNow);

  const quality = rating === 'again' ? 1 : rating === 'hard' ? 3 : rating === 'good' ? 4 : 5;
  const easeFactor = Math.min(3, Math.max(
    1.3,
    Number((previous.easeFactor + 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)).toFixed(2)),
  ));

  if (rating === 'again') {
    return {
      dueAt: new Date(safeNow + AGAIN_DELAY_MS).toISOString(),
      updatedAt: reviewedAt,
      lastReviewedAt: reviewedAt,
      repetitions: 0,
      intervalDays: 0,
      easeFactor,
      reviewCount: Math.min(100000, previous.reviewCount + 1),
    };
  }

  const intervalDays = rating === 'hard'
    ? Math.max(1, Math.round(previous.intervalDays > 0 ? previous.intervalDays * 1.2 : 1))
    : rating === 'good'
      ? previous.repetitions === 0 ? 1
        : previous.repetitions === 1 ? 6
          : Math.max(1, Math.round(Math.max(1, previous.intervalDays) * easeFactor))
      : previous.repetitions === 0 ? 4
        : previous.repetitions === 1 ? 8
          : Math.max(1, Math.round(Math.max(1, previous.intervalDays) * easeFactor * 1.3));

  const boundedInterval = Math.min(MAX_INTERVAL_DAYS, intervalDays);
  return {
    dueAt: new Date(safeNow + boundedInterval * DAY_MS).toISOString(),
    updatedAt: reviewedAt,
    lastReviewedAt: reviewedAt,
    repetitions: Math.min(10000, previous.repetitions + 1),
    intervalDays: boundedInterval,
    easeFactor,
    reviewCount: Math.min(100000, previous.reviewCount + 1),
  };
}

export function isStudyCardDue(card: { dueAt?: string }, now = Date.now()): boolean {
  const dueTime = Date.parse(card.dueAt || '');
  return !Number.isFinite(dueTime) || dueTime <= now;
}

export function getDueStudyCards<T extends { id: string; dueAt?: string }>(
  cards: readonly T[],
  now = Date.now(),
): T[] {
  return cards
    .filter(card => isStudyCardDue(card, now))
    .slice()
    .sort((left, right) => {
      const leftTime = Date.parse(left.dueAt || '') || 0;
      const rightTime = Date.parse(right.dueAt || '') || 0;
      return leftTime - rightTime || left.id.localeCompare(right.id);
    });
}
