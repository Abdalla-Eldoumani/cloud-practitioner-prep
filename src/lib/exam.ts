import type { Domain, ProgressState, Question } from "./types";
import { DOMAINS, EXAM } from "./constants";
import { normalizeTopic, rankWeakTopics } from "./topics";

// The drill check imports these from here.
export { rankWeakTopics } from "./topics";
export type { WeakTopic, WeakTopicOptions } from "./topics";

// Fisher-Yates, on a copy.
export function shuffle<T>(items: readonly T[]): T[] {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function byDomain(pool: readonly Question[]): Map<Domain, Question[]> {
  const map = new Map<Domain, Question[]>();
  for (const d of DOMAINS) map.set(d.id, []);
  for (const q of pool) map.get(q.domain)?.push(q);
  return map;
}

// Turn the exam's percentages into whole questions that add up to the total. The
// largest remainders get what rounding down left over.
export function domainTargets(total: number): Record<Domain, number> {
  const raw = DOMAINS.map((d) => ({ id: d.id, exact: (d.weight / 100) * total }));
  const floored = raw.map((r) => ({ ...r, n: Math.floor(r.exact), rem: r.exact - Math.floor(r.exact) }));
  let assigned = floored.reduce((s, r) => s + r.n, 0);
  floored.sort((a, b) => b.rem - a.rem);
  let i = 0;
  while (assigned < total) {
    floored[i % floored.length].n += 1;
    assigned += 1;
    i += 1;
  }
  const result = {} as Record<Domain, number>;
  for (const r of floored) result[r.id] = r.n;
  return result;
}

// Least-seen questions first, in random order among equals. The sort is stable, so
// shuffling before it is what makes two mocks differ.
function pickForDomain(
  bucket: readonly Question[],
  target: number,
  seenCounts?: Record<string, number>,
): Question[] {
  const randomized = shuffle(bucket);
  if (seenCounts) {
    randomized.sort((a, b) => (seenCounts[a.id] ?? 0) - (seenCounts[b.id] ?? 0));
  }
  return randomized.slice(0, target);
}

// A mock exam with the domains in the real one's proportions. seenCounts says how often
// each question has come up, so a mock prefers ones the reader has not met.
export function buildMockExam(
  pool: readonly Question[],
  total: number = EXAM.questionCount,
  seenCounts?: Record<string, number>,
): Question[] {
  const targets = domainTargets(total);
  const buckets = byDomain(pool);
  const picked: Question[] = [];
  for (const d of DOMAINS) {
    picked.push(...pickForDomain(buckets.get(d.id) ?? [], targets[d.id], seenCounts));
  }
  return shuffle(picked);
}

// Worked out from the start time, so closing the page does not stop the clock. Zero or
// less means time is up.
export function remainingSeconds(
  timeLimitSeconds: number,
  startedAt: number,
  now: number,
): number {
  return timeLimitSeconds - Math.floor((now - startedAt) / 1000);
}

export function buildDomainQuiz(
  pool: readonly Question[],
  domain: Domain,
  count: number,
): Question[] {
  const inDomain = pool.filter((q) => q.domain === domain);
  return shuffle(inDomain).slice(0, count);
}

// ---- Weak spots ----

// Answers a topic needs before it can count as weak. Most topics have only a few
// questions, so the bar is low, but one unlucky answer should not steer a whole set.
export const DRILL_MIN_SEEN = 2;

export const DRILL_TOPIC_COUNT = 5;

// weakTopics names what the set was built from, worst first. It is empty when there was
// nothing to go on.
export interface DrillResult {
  questions: Question[];
  weakTopics: string[];
}

// Questions from the weakest topics, the ones missed before first. When those run out,
// or nothing is weak yet, the rest comes from the whole bank, so a set is never short.
export function buildDrill(
  pool: readonly Question[],
  progress: Pick<ProgressState, "topicStats" | "incorrectQuestions">,
  count: number,
): DrillResult {
  const target = Math.min(count, pool.length);
  if (target <= 0) return { questions: [], weakTopics: [] };

  const ranked = rankWeakTopics(progress.topicStats ?? {}, {
    minSeen: DRILL_MIN_SEEN,
  });
  // A topic with no miss in it is not weak, however short the list is.
  const weak = ranked.filter((t) => t.accuracy < 1).slice(0, DRILL_TOPIC_COUNT);
  const weakKeys = new Set(weak.map((t) => t.key));

  const missedIds = new Set(progress.incorrectQuestions ?? []);
  const weakPool = pool.filter((q) => weakKeys.has(normalizeTopic(q.topic)));
  const missedWeak = shuffle(weakPool.filter((q) => missedIds.has(q.id)));
  const freshWeak = shuffle(weakPool.filter((q) => !missedIds.has(q.id)));

  const picked: Question[] = [];
  const used = new Set<string>();
  const take = (qs: readonly Question[]): void => {
    for (const q of qs) {
      if (picked.length >= target) break;
      if (used.has(q.id)) continue;
      used.add(q.id);
      picked.push(q);
    }
  };

  take(missedWeak);
  take(freshWeak);

  if (picked.length < target) {
    take(shuffle(pool.filter((q) => !used.has(q.id))));
  }

  return { questions: picked, weakTopics: weak.map((t) => t.label) };
}
