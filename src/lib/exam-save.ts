// The persisted shape of an in-progress mock exam, shared by the exam engine
// (which writes it every answer) and the resume banner on the home and practice
// pages (which only reads it). Living here keeps one definition of the storage
// key and the validity rules; neither island can drift from the other.
//
// The key is versioned: it bumped to :v2 when optionOrder joined the saved
// shape, so a pre-field in-flight save written by the older engine is simply
// not found and a fresh start is offered instead of a half-restore.
export const EXAM_KEY = "ccp-prep:exam-active:v2";

export interface SavedExam {
  questionIds: string[];
  // Per-question shuffled option order (question id -> ordered option ids),
  // persisted so a resumed mock renders the exact order shown before the
  // reload rather than reshuffling under the learner (quiz-integrity).
  // Scoring stays by id, so order never affects grading.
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
      // Require optionOrder to be a present object: a saved exam lacking it is
      // a pre-field blob (or hand-edited), so treat it as "no resume" rather
      // than half-restore with options reshuffled.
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
