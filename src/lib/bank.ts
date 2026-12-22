import { useCallback, useEffect, useState } from "react";
import type { Question } from "./types";

// The question bank in the browser. It is one file shared by every page that
// draws from all of it.

export interface LoadedBank {
  questions: Question[];
  byId: Record<string, Question>;
  clues: Record<string, string[]>;
  // The run that teaches the answer, for the questions the runs use.
  taughtBy: Record<string, { slug: string; title: string }>;
}

let loading: Promise<LoadedBank> | null = null;

function load(): Promise<LoadedBank> {
  loading ??= fetch("/questions.json")
    .then((r) => {
      if (!r.ok) throw new Error(`questions.json: ${r.status}`);
      return r.json() as Promise<Omit<LoadedBank, "byId">>;
    })
    .then((data) => ({ ...data, byId: Object.fromEntries(data.questions.map((q) => [q.id, q])) }))
    .catch((error) => {
      loading = null;
      throw error;
    });
  return loading;
}

export function useBank(): { bank: LoadedBank | null; failed: boolean; retry: () => void } {
  const [bank, setBank] = useState<LoadedBank | null>(null);
  const [failed, setFailed] = useState(false);
  const retry = useCallback(() => {
    setFailed(false);
    load().then(setBank, () => setFailed(true));
  }, []);
  useEffect(retry, [retry]);
  return { bank, failed, retry };
}
