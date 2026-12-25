import { atom } from "nanostores";
import type {
  AttemptResult,
  Domain,
  ProgressState,
  RunSession,
} from "./types";
import { clearSavedExam } from "./exam-save";
import { clearProgress, defaultProgress, loadProgress, saveProgress } from "./progress";
import { MAX_BOX, nextEntry } from "./review";
import { normalizeTopic } from "./topics";

export { normalizeTopic };

export const $progress = atom<ProgressState>(loadProgress());

// Every change starts from what is stored, because another tab may have saved since this page loaded.
function commit(next: ProgressState): void {
  $progress.set(next);
  saveProgress(next);
}

// Erase everything the site has kept, except whether you like it dark.
export function startOver(): void {
  clearProgress();
  clearSavedExam();
  try {
    localStorage.removeItem("ccp-prep:stage");
    localStorage.removeItem("ccp-prep:exam-day-checks");
  } catch {
    // Without storage there is nothing to remove.
  }
  $progress.set(defaultProgress());
}

export function markLessonComplete(slug: string, done = true): void {
  const cur = loadProgress();
  const set = new Set(cur.completedLessons);
  if (done) set.add(slug);
  else set.delete(slug);
  commit({ ...cur, completedLessons: [...set] });
}

export function recordAttempt(
  result: AttemptResult,
  domain: Domain | "all",
  missedQuestionIds: string[],
): void {
  const cur = loadProgress();
  const missed = new Set(cur.incorrectQuestions);
  for (const id of missedQuestionIds) missed.add(id);
  const attempt = {
    id: `${result.mode}-${result.finishedAt}`,
    mode: result.mode,
    domain,
    percent: result.percent,
    total: result.total,
    finishedAt: result.finishedAt,
    durationSeconds: result.durationSeconds,
  };
  commit({
    ...cur,
    incorrectQuestions: [...missed],
    attempts: [attempt, ...cur.attempts].slice(0, 100),
  });
}

export interface QuestionResult {
  questionId: string;
  topic: string;
  domain: Domain;
  correct: boolean;
}

export function recordQuestionResults(results: QuestionResult[]): void {
  if (results.length === 0) return;
  const cur = loadProgress();
  const topicStats = { ...cur.topicStats };
  const now = Date.now();

  for (const r of results) {
    const key = normalizeTopic(r.topic);
    const prev = topicStats[key] ?? { topic: r.topic, seen: 0, correct: 0 };
    topicStats[key] = {
      topic: prev.topic,
      seen: prev.seen + 1,
      correct: prev.correct + (r.correct ? 1 : 0),
      lastSeen: now,
    };
  }

  commit({ ...cur, topicStats });
}

export function setFlashcardStatus(
  cardId: string,
  status: "known" | "learning",
): void {
  const cur = loadProgress();
  const known = new Set(cur.flashcards.known);
  const learning = new Set(cur.flashcards.learning);
  if (status === "known") {
    known.add(cardId);
    learning.delete(cardId);
  } else {
    learning.add(cardId);
    known.delete(cardId);
  }
  const lastSeen = { ...(cur.flashcards.lastSeen ?? {}) };
  lastSeen[cardId] = Date.now();
  commit({
    ...cur,
    flashcards: { known: [...known], learning: [...learning], lastSeen },
  });
}

// Only a finished mock counts. The questions of one you walked away from stay fresh.
export function recordMockSeen(questionIds: string[]): void {
  if (questionIds.length === 0) return;
  const cur = loadProgress();
  commit({ ...cur, mockSeen: countSeen(cur.mockSeen, questionIds) });
}

function countSeen(
  seen: Record<string, number> | undefined,
  ids: readonly string[],
): Record<string, number> {
  const next = { ...(seen ?? {}) };
  for (const id of ids) next[id] = (next[id] ?? 0) + 1;
  return next;
}

// Keep an unfinished run, so closing the tab costs nothing.
export function saveRun(key: string, open: RunSession): void {
  const cur = loadProgress();
  const runs = cur.runs ?? {};
  commit({ ...cur, runs: { ...runs, [key]: { ...runs[key], open } } });
}

export function dropRun(key: string): void {
  const cur = loadProgress();
  const { open: _open, ...rest } = cur.runs?.[key] ?? {};
  commit({ ...cur, runs: { ...cur.runs, [key]: rest } });
}

// Finish a run or a checkpoint. Its questions count as seen, so a mock exam later
// in the week prefers ones the learner has not met.
export function finishRun(
  key: string,
  score: { right: number; total: number },
  questionIds: readonly string[],
): void {
  const cur = loadProgress();
  commit({
    ...cur,
    runs: { ...cur.runs, [key]: { ...score, doneAt: Date.now() } },
    mockSeen: countSeen(cur.mockSeen, questionIds),
  });
}

// Put misses in the review queue, and move questions already in it along when
// they are answered. Right on three different days takes one off the list.
// This leaves topicStats alone on purpose: an answer given seconds after reading
// the card says nothing about exam day, and readiness is computed from topicStats.
export function noteAnswers(results: readonly { questionId: string; correct: boolean }[]): void {
  const cur = loadProgress();
  const missed = new Set(cur.incorrectQuestions);
  const flagged = new Set(cur.flaggedQuestions);
  const schedule = { ...(cur.reviewSchedule ?? {}) };
  const now = Date.now();
  const morning = new Date(now).setHours(0, 0, 0, 0);
  for (const { questionId: id, correct } of results) {
    const entry = schedule[id];
    if (!correct) missed.add(id);
    else if (!missed.has(id) && !flagged.has(id)) continue;
    else if (entry && entry.box > 0 && entry.lastReviewed >= morning) continue;
    schedule[id] = nextEntry(entry, correct, now);
    if (schedule[id].box === MAX_BOX) {
      missed.delete(id);
      flagged.delete(id);
      delete schedule[id];
    }
  }
  commit({
    ...cur,
    incorrectQuestions: [...missed],
    flaggedQuestions: [...flagged],
    reviewSchedule: schedule,
  });
}

// For an answer that was right by luck: queue the question for another day.
export function askAgain(questionId: string): void {
  const cur = loadProgress();
  const flagged = new Set(cur.flaggedQuestions).add(questionId);
  commit({
    ...cur,
    flaggedQuestions: [...flagged],
    reviewSchedule: { ...cur.reviewSchedule, [questionId]: nextEntry(undefined, true) },
  });
}

// A question can be on both lists, and it has to leave both to leave the review. Its
// schedule goes too, or saved progress would grow forever.
export function clearMissed(questionId: string): void {
  const cur = loadProgress();
  const reviewSchedule = { ...(cur.reviewSchedule ?? {}) };
  delete reviewSchedule[questionId];
  commit({
    ...cur,
    incorrectQuestions: cur.incorrectQuestions.filter((id) => id !== questionId),
    flaggedQuestions: cur.flaggedQuestions.filter((id) => id !== questionId),
    reviewSchedule,
  });
}
