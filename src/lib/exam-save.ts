// A mock exam in progress, as it is saved. The exam writes it after every answer, and
// the banner on the home and practice pages reads it.
//
// The key has a version in it. An attempt saved before option order was kept is not
// found under this one, which beats resuming it with its answers in a new order.
export const EXAM_KEY = "ccp-prep:exam-active:v2";

export interface SavedExam {
  questionIds: string[];
  // Option ids in the order they were shown, so a resumed exam looks the same.
  optionOrder: Record<string, string[]>;
  answers: Record<string, string[]>;
  flags: string[];
  startedAt: number;
}

export function readSavedExam(): SavedExam | null {
  try {
    const raw = window.localStorage.getItem(EXAM_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SavedExam;
    if (
      parsed &&
      Array.isArray(parsed.questionIds) &&
      parsed.startedAt &&
      // Without its option order an exam cannot be shown the way it was.
      parsed.optionOrder !== null &&
      typeof parsed.optionOrder === "object"
    ) {
      return parsed;
    }
  } catch {
    // ignore unreadable state
  }
  return null;
}

export function writeSavedExam(state: SavedExam): void {
  try {
    window.localStorage.setItem(EXAM_KEY, JSON.stringify(state));
  } catch {
    // storage unavailable: resume simply will not be offered
  }
}

export function clearSavedExam(): void {
  try {
    window.localStorage.removeItem(EXAM_KEY);
  } catch {
    // ignore
  }
}

export function answeredCount(exam: SavedExam): number {
  return exam.questionIds.filter((id) => (exam.answers?.[id] ?? []).length > 0).length;
}

// Shared by every place that can drop a running attempt.
export function confirmDiscardExam(): boolean {
  return window.confirm("This throws away the exam you started and every answer in it.");
}
