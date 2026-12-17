import type { SrsCardState } from '../types/progress';

export const SRS_INTERVAL_DAYS = [1, 3, 7, 14, 30] as const;

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Returns the interval in days for a given SRS box (0-indexed).
 * Box 0 -> 1 day, Box 1 -> 3 days, Box 2 -> 7 days, Box 3 -> 14 days, Box 4+ -> 30 days.
 */
export function getIntervalDaysForBox(box: number): number {
  const clamped = Math.max(0, Math.min(box, SRS_INTERVAL_DAYS.length - 1));
  return SRS_INTERVAL_DAYS[clamped];
}

/**
 * Creates or resets an SRS card when a user misses a question or manually adds it.
 * Sets `nextReviewAt` to `now` so it appears immediately in "Cần ôn hôm nay".
 */
export function createOrResetSrsCard(
  existing: SrsCardState | undefined,
  now: number = Date.now()
): SrsCardState {
  return {
    box: 0,
    nextReviewAt: now,
    lastReviewedAt: now,
    lapses: (existing?.lapses ?? 0) + (existing ? 1 : 0),
  };
}

/**
 * Advances or resets an SRS card after a review attempt.
 * - `again`: reset to box 0, due in 1 day (or immediately if user wants to retry)
 * - `good`: advance to next box (1 -> 3 -> 7 -> 14 -> 30 days)
 */
export function reviewSrsCard(
  existing: SrsCardState | undefined,
  outcome: 'again' | 'good',
  now: number = Date.now()
): SrsCardState {
  if (outcome === 'again') {
    return {
      box: 0,
      nextReviewAt: now + SRS_INTERVAL_DAYS[0] * DAY_MS,
      lastReviewedAt: now,
      lapses: (existing?.lapses ?? 0) + 1,
    };
  }

  const nextBox = Math.min((existing?.box ?? 0) + 1, SRS_INTERVAL_DAYS.length - 1);
  const intervalDays = getIntervalDaysForBox(existing ? existing.box : 0);

  return {
    box: nextBox,
    nextReviewAt: now + intervalDays * DAY_MS,
    lastReviewedAt: now,
    lapses: existing?.lapses ?? 0,
  };
}

export function isSrsDue(card: SrsCardState, now: number = Date.now()): boolean {
  return card.nextReviewAt <= now;
}

export function formatNextReviewVi(nextReviewAt: number, now: number = Date.now()): string {
  const diffMs = nextReviewAt - now;
  if (diffMs <= 0) return 'Cần ôn ngay hôm nay';
  const hours = Math.ceil(diffMs / (60 * 60 * 1000));
  if (hours < 24) return `Sau ${hours} giờ nữa`;
  const days = Math.round(diffMs / DAY_MS);
  return `Sau ${days} ngày nữa`;
}

export function getBoxLabelVi(box: number): string {
  switch (box) {
    case 0:
      return 'Mốc mới (1 ngày)';
    case 1:
      return 'Mốc 2 (3 ngày)';
    case 2:
      return 'Mốc 3 (7 ngày)';
    case 3:
      return 'Mốc 4 (14 ngày)';
    default:
      return 'Nhớ bền (30 ngày)';
  }
}
