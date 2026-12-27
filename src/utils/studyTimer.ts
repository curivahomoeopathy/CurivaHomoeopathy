export interface StudyTimerClock {
  running: boolean;
  deadlineAt: number | null;
  remainingSeconds: number;
}

export interface StudyTimerTick {
  remainingSeconds: number;
  expired: boolean;
}

/**
 * Derive the displayed countdown from an absolute deadline. Using a deadline
 * avoids timer drift when the browser throttles background tabs.
 */
export function getStudyTimerTick(timer: StudyTimerClock, nowMs = Date.now()): StudyTimerTick {
  if (!timer.running || timer.deadlineAt === null || !Number.isFinite(timer.deadlineAt)) {
    return { remainingSeconds: timer.remainingSeconds, expired: false };
  }

  const remainingSeconds = Math.max(0, Math.ceil((timer.deadlineAt - nowMs) / 1000));
  return { remainingSeconds, expired: remainingSeconds === 0 };
}
