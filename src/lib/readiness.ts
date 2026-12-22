// Are you ready? Worked out only from questions the reader has answered. Every domain
// has to clear the bar over enough answers, because an average would let a strong domain
// hide a weak one. The numbers are raw percent, never the AWS scaled score.

import type { Domain, ProgressState, Question, Readiness } from "./types";
import { DOMAINS } from "./constants";
import { normalizeTopic } from "./topics";
import { readinessFromPercent } from "./scoring";

// Set high on purpose, to leave room for a bad day.
export const EXAM_READY_PERCENT = 85;

// Three right out of three says nothing, so a domain needs this many answers.
export const MIN_DOMAIN_SAMPLE = 20;

export interface TopicReadiness {
  key: string; // normalizeTopic(topic)
  label: string; // the topic as first written
  domain: Domain;
  seen: number;
  correct: number;
  percent: number; // 0-100, rounded
  band: Readiness;
}

export interface DomainReadiness {
  domain: Domain;
  seen: number;
  correct: number;
  percent: number; // 0-100, rounded
  band: Readiness;
  ready: boolean;
}

export interface ReadinessReport {
  byTopic: TopicReadiness[];
  byDomain: DomainReadiness[];
  overallReady: boolean;
  reason: string; // which domain is in the way, in words
}

function percentOf(correct: number, seen: number): number {
  return seen === 0 ? 0 : Math.round((correct / seen) * 100);
}

export function computeReadiness(
  progress: Pick<ProgressState, "topicStats">,
  // Enough to say which domain a topic belongs to.
  pool: readonly Pick<Question, "topic" | "domain">[],
): ReadinessReport {
  // topicStats does not record a domain, so it comes from the question bank.
  const topicDomain = new Map<string, Domain>();
  for (const q of pool) {
    const key = normalizeTopic(q.topic);
    if (!topicDomain.has(key)) topicDomain.set(key, q.domain);
  }

  // A topic that is no longer in the bank belongs to no domain and is left out.
  const byTopic: TopicReadiness[] = [];
  for (const [key, stat] of Object.entries(progress.topicStats)) {
    if (!stat) continue;
    const normKey = normalizeTopic(key);
    const domain = topicDomain.get(normKey);
    if (domain === undefined) continue;
    const percent = percentOf(stat.correct, stat.seen);
    byTopic.push({
      key: normKey,
      label: stat.topic,
      domain,
      seen: stat.seen,
      correct: stat.correct,
      percent,
      band: readinessFromPercent(percent),
    });
  }

  // Every domain gets a row. One with no answers is not ready.
  const byDomain: DomainReadiness[] = DOMAINS.map((d) => {
    let seen = 0;
    let correct = 0;
    for (const t of byTopic) {
      if (t.domain !== d.id) continue;
      seen += t.seen;
      correct += t.correct;
    }
    const percent = percentOf(correct, seen);
    return {
      domain: d.id,
      seen,
      correct,
      percent,
      band: readinessFromPercent(percent),
      ready: percent >= EXAM_READY_PERCENT && seen >= MIN_DOMAIN_SAMPLE,
    };
  });

  const overallReady = byDomain.every((d) => d.ready);

  return {
    byTopic,
    byDomain,
    overallReady,
    reason: buildReason(byDomain, overallReady),
  };
}

// Names the first domain in the way. Too few answers and too many wrong ones are
// different problems, so each has its own sentence.
function buildReason(byDomain: DomainReadiness[], overallReady: boolean): string {
  if (overallReady) {
    return `Every domain is at or above ${EXAM_READY_PERCENT}% over at least ${MIN_DOMAIN_SAMPLE} answered questions.`;
  }
  const blocker = byDomain.find((d) => !d.ready);
  if (!blocker) {
    // Cannot happen: not ready means some domain is not.
    return "Not ready yet.";
  }
  const name = domainLabel(blocker.domain);
  if (blocker.seen < MIN_DOMAIN_SAMPLE) {
    return `Not enough data yet in ${name}: ${blocker.seen} of ${MIN_DOMAIN_SAMPLE} questions answered.`;
  }
  return `${blocker.percent}% in ${name}, need ${EXAM_READY_PERCENT}%.`;
}

function domainLabel(id: Domain): string {
  const meta = DOMAINS.find((d) => d.id === id);
  return meta ? meta.name : `Domain ${id}`;
}
