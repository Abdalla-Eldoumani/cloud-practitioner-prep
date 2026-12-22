// When a missed question comes back. A right answer moves it to a longer wait, a wrong one
// sends it to the start. The clock is passed in, so the check can pin it.

import type { ReviewEntry } from "./types";

// How long a question waits, by box. One that reaches the last box leaves the list (see
// noteAnswers in store.ts), so the last wait never happens.
export const REVIEW_INTERVALS_MS = [
  0, // just missed
  1 * 24 * 60 * 60 * 1000, // a day
  3 * 24 * 60 * 60 * 1000, // three days
  7 * 24 * 60 * 60 * 1000, // a week
] as const;

export const MAX_BOX = REVIEW_INTERVALS_MS.length - 1;

// A question that has not been scheduled yet starts from the first box.
export function nextEntry(
  prev: ReviewEntry | undefined,
  correct: boolean,
  now = Date.now(),
): ReviewEntry {
  const box = correct ? Math.min((prev?.box ?? 0) + 1, MAX_BOX) : 0;
  return { box, due: now + REVIEW_INTERVALS_MS[box], lastReviewed: now };
}

// Most overdue first. This only reorders: a question that was never reviewed has no
// entry yet and still has to come up.
export function orderReviewQueue(
  ids: readonly string[],
  schedule: Record<string, ReviewEntry>,
  now = Date.now(),
): string[] {
  void now;
  return [...ids].sort((a, b) => {
    const ea = schedule[a];
    const eb = schedule[b];
    const da = ea?.due ?? 0;
    const db = eb?.due ?? 0;
    if (da !== db) return da - db; // most overdue first
    const ba = ea?.box ?? 0;
    const bb = eb?.box ?? 0;
    if (ba !== bb) return ba - bb; // weakest first
    return (ea?.lastReviewed ?? 0) - (eb?.lastReviewed ?? 0); // longest ago first
  });
}

// The questions a new day should open with: due before midnight, and not graded
// yet today. Counting "due tonight" as due matters in a one-week plan, where a
// question missed at nine in the evening would otherwise skip the next morning.
export function dueToday(
  ids: readonly string[],
  schedule: Record<string, ReviewEntry>,
  now = Date.now(),
): string[] {
  const morning = new Date(now).setHours(0, 0, 0, 0);
  const midnight = new Date(now).setHours(24, 0, 0, 0);
  return ids.filter((id) => {
    const entry = schedule[id];
    return !entry || (entry.due < midnight && entry.lastReviewed < morning);
  });
}
