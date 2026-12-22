import type { TopicStat } from "./types";

// The bank writes some topics two ways ("Consolidated billing", "Consolidated Billing"),
// so everything that matches on a topic goes through this. It has its own file so that
// code without nanostores can import it.
export function normalizeTopic(topic: string): string {
  return topic.trim().toLowerCase();
}

export interface WeakTopicOptions {
  minSeen: number; // topics with fewer answers are left out
}

export interface WeakTopic {
  key: string; // normalizeTopic(topic)
  label: string; // the topic as first written
  accuracy: number; // 0 to 1
  seen: number;
}

// Least accurate first, then least practiced. A topic nobody has touched is not weak,
// only unknown, so it is left out.
export function rankWeakTopics(
  topicStats: Record<string, TopicStat>,
  opts: WeakTopicOptions,
): WeakTopic[] {
  const minSeen = Math.max(1, opts.minSeen);
  const ranked: WeakTopic[] = [];
  for (const [key, stat] of Object.entries(topicStats)) {
    if (!stat || stat.seen < minSeen) continue;
    ranked.push({
      key,
      label: stat.topic,
      accuracy: stat.correct / stat.seen,
      seen: stat.seen,
    });
  }
  ranked.sort((a, b) => {
    if (a.accuracy !== b.accuracy) return a.accuracy - b.accuracy; // worst first
    if (a.seen !== b.seen) return a.seen - b.seen; // least-practiced first
    const aLast = topicStats[a.key]?.lastSeen ?? 0;
    const bLast = topicStats[b.key]?.lastSeen ?? 0;
    return bLast - aLast; // most-recently-touched first
  });
  return ranked;
}
