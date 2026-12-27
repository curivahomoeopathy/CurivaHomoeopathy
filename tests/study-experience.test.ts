import test from 'node:test';
import assert from 'node:assert/strict';
import { getStudyTimerTick } from '../src/utils/studyTimer.ts';
import { readStoredChoice, writeStoredChoice, type PreferenceStorage } from '../src/utils/safePreferences.ts';

test('study timer derives a stable countdown from its absolute deadline', () => {
  assert.deepEqual(
    getStudyTimerTick({ running: true, deadlineAt: 2_500, remainingSeconds: 25 }, 1_000),
    { remainingSeconds: 2, expired: false },
  );
  assert.deepEqual(
    getStudyTimerTick({ running: true, deadlineAt: 1_000, remainingSeconds: 1 }, 1_000),
    { remainingSeconds: 0, expired: true },
  );
});

test('study timer never reports negative time after a delayed background tick', () => {
  assert.deepEqual(
    getStudyTimerTick({ running: true, deadlineAt: 1_000, remainingSeconds: 1 }, 9_500),
    { remainingSeconds: 0, expired: true },
  );
});

test('paused timers retain their stored remainder without expiring', () => {
  assert.deepEqual(
    getStudyTimerTick({ running: false, deadlineAt: null, remainingSeconds: 420 }, 50_000),
    { remainingSeconds: 420, expired: false },
  );
});

test('reader preferences accept only known values and use defaults for invalid data', () => {
  const values = new Map<string, string>([['font-size', 'lg'], ['reader-theme', 'unknown']]);
  const storage: PreferenceStorage = {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => { values.set(key, value); },
  };

  assert.equal(readStoredChoice(storage, 'font-size', ['sm', 'md', 'lg', 'xl'] as const, 'md'), 'lg');
  assert.equal(readStoredChoice(storage, 'reader-theme', ['default', 'sepia', 'dark-contrast'] as const, 'default'), 'default');
});

test('reader preferences degrade safely when browser storage throws', () => {
  const blocked: PreferenceStorage = {
    getItem: () => { throw new Error('storage disabled'); },
    setItem: () => { throw new Error('storage disabled'); },
  };

  assert.equal(readStoredChoice(blocked, 'font-size', ['sm', 'md', 'lg', 'xl'] as const, 'md'), 'md');
  assert.doesNotThrow(() => writeStoredChoice(blocked, 'font-size', 'xl'));
  assert.equal(readStoredChoice(null, 'reader-theme', ['default', 'sepia', 'dark-contrast'] as const, 'default'), 'default');
});
