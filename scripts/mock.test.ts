import assert from "node:assert/strict";
import { test } from "node:test";
import { ALL_QUESTIONS } from "../src/data/questions/index";
import { buildMockExam } from "../src/lib/exam";
import { markAnswered, scoreAttempt } from "../src/lib/scoring";
import { $progress, noteAnswers } from "../src/lib/store";

test("a mock left after 13 answers puts only its wrong answers on the list", () => {
  const questions = buildMockExam(ALL_QUESTIONS);
  const answers: Record<string, string[]> = { [questions[20].id]: [] };
  questions.slice(0, 13).forEach((q, i) => {
    answers[q.id] = i < 9 ? q.correct : [q.options.find((o) => !q.correct.includes(o.id))!.id];
  });

  noteAnswers(markAnswered(questions, answers));
  assert.deepEqual([...$progress.get().incorrectQuestions].sort(), questions.slice(9, 13).map((q) => q.id).sort());

  // The 52 blanks still cost their marks.
  const given = questions.map((q) => ({ questionId: q.id, selected: answers[q.id] ?? [], flagged: false }));
  assert.equal(scoreAttempt(questions, given, "exam", 5400).percent, 14);
});
