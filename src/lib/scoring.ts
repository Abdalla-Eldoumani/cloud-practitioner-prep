import type {
  AttemptAnswer,
  AttemptResult,
  AttemptSummary,
  Domain,
  DomainScore,
  Question,
  QuizMode,
  Readiness,
} from "./types";
import { DOMAINS } from "./constants";

// All or nothing, as on the real exam.
export function isAnswerCorrect(question: Question, selected: string[]): boolean {
  if (selected.length !== question.correct.length) return false;
  const want = new Set(question.correct);
  return selected.every((id) => want.has(id));
}

// The questions somebody answered, marked. A blank costs a mark on the score, but it is no
// mistake to go over.
export function markAnswered(
  questions: readonly Question[],
  answers: Readonly<Record<string, string[]>>,
) {
  return questions
    .filter((q) => answers[q.id]?.length > 0)
    .map((q) => ({
      questionId: q.id,
      topic: q.topic,
      domain: q.domain,
      correct: isAnswerCorrect(q, answers[q.id]),
    }));
}

// A study signal, not the AWS scaled score.
export function readinessFromPercent(percent: number): Readiness {
  if (percent < 60) return "not-ready";
  if (percent < 75) return "building";
  if (percent < 85) return "on-track";
  return "exam-ready";
}

export function scoreAttempt(
  questions: Question[],
  answers: AttemptAnswer[],
  mode: QuizMode,
  durationSeconds: number,
): AttemptResult {
  const answerById = new Map(answers.map((a) => [a.questionId, a]));

  let correct = 0;
  const perDomain = new Map<Domain, { total: number; correct: number }>();
  for (const d of DOMAINS) perDomain.set(d.id, { total: 0, correct: 0 });

  for (const q of questions) {
    const bucket = perDomain.get(q.domain);
    if (bucket) bucket.total += 1;
    const a = answerById.get(q.id);
    const got = a ? isAnswerCorrect(q, a.selected) : false;
    if (got) {
      correct += 1;
      if (bucket) bucket.correct += 1;
    }
  }

  const total = questions.length;
  const percent = total === 0 ? 0 : Math.round((correct / total) * 100);

  const byDomain: DomainScore[] = DOMAINS.map((d) => {
    const b = perDomain.get(d.id) ?? { total: 0, correct: 0 };
    return {
      domain: d.id,
      total: b.total,
      correct: b.correct,
      percent: b.total === 0 ? 0 : Math.round((b.correct / b.total) * 100),
    };
  });

  return {
    total,
    correct,
    percent,
    byDomain,
    readiness: readinessFromPercent(percent),
    mode,
    finishedAt: Date.now(),
    durationSeconds,
  };
}

// Attempts are saved newest first. A trend reads better from the oldest.
export function mockTrend(attempts: AttemptSummary[]): AttemptSummary[] {
  return attempts.filter((a) => a.mode === "exam").slice().reverse();
}
