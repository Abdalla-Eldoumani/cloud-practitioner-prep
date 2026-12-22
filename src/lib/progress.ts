import type { ProgressState, RunRecord } from "./types";

const KEY = "ccp-prep:progress:v1";

export function defaultProgress(): ProgressState {
  return {
    version: 2,
    completedLessons: [],
    flaggedQuestions: [],
    incorrectQuestions: [],
    attempts: [],
    topicStats: {},
    flashcards: { known: [], learning: [] },
    reviewSchedule: {},
    mockSeen: {},
    runs: {},
  };
}

// localStorage can be absent (SSR), disabled, or throw in private mode. Probe once
// and fall back to an in-memory store so the app stays usable, warning the user
// elsewhere that progress will not persist.
let storageWorks: boolean | null = null;
let memoryFallback: string | null = null;

function canUseStorage(): boolean {
  if (storageWorks !== null) return storageWorks;
  try {
    if (typeof window === "undefined" || !window.localStorage) {
      storageWorks = false;
      return false;
    }
    const probe = "__ccp_probe__";
    window.localStorage.setItem(probe, "1");
    window.localStorage.removeItem(probe);
    storageWorks = true;
  } catch {
    storageWorks = false;
  }
  return storageWorks;
}

export function storageAvailable(): boolean {
  return canUseStorage();
}

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

// Progress can come from a file someone edited, and one value of the wrong kind
// would keep every page from drawing. What does not fit gives way to its default.
function fit(blob: Record<string, unknown>): ProgressState {
  const defaults = defaultProgress();
  const kept = Object.fromEntries(
    Object.entries(blob).filter(([key, value]) => {
      const fallback = defaults[key as keyof ProgressState];
      if (Array.isArray(fallback)) return Array.isArray(value);
      return isObject(fallback) ? isObject(value) : true;
    }),
  );
  const state: ProgressState = { ...defaults, ...kept, version: 2 };

  state.attempts = state.attempts.filter(
    (a) => isObject(a) && Number.isFinite(a.percent) && Number.isFinite(a.finishedAt),
  );
  if (!Array.isArray(state.flashcards.known) || !Array.isArray(state.flashcards.learning)) {
    state.flashcards = defaults.flashcards;
  }
  state.runs = {};
  for (const [key, run] of Object.entries(kept.runs ?? {})) {
    if (!isObject(run)) continue;
    const { open, ...finished } = run as RunRecord;
    const usable = Array.isArray(open?.steps) && open.steps.every(isObject);
    state.runs[key] = usable ? run : finished;
  }
  return state;
}

// Turn whatever was saved, by any version of the site, into the current shape.
// Pure and free of the window, so the checks run the same code the site does.
export function migrateProgress(parsed: unknown): ProgressState {
  const known = isObject(parsed) && (parsed.version === 1 || parsed.version === 2);
  return known ? fit(parsed) : defaultProgress();
}

export function loadProgress(): ProgressState {
  const raw = canUseStorage() ? safeGet() : memoryFallback;
  if (!raw) return defaultProgress();
  try {
    // Parse loosely (untrusted input), then hand the unknown to the pure
    // migrator so the upgrade path the check exercises is identical to shipped.
    return migrateProgress(JSON.parse(raw));
  } catch {
    // corrupt payload: start clean rather than crash, never throw into the UI.
    return defaultProgress();
  }
}

export function saveProgress(state: ProgressState): void {
  const raw = JSON.stringify(state);
  if (canUseStorage()) safeSet(raw);
  else memoryFallback = raw;
}

function safeGet(): string | null {
  try {
    return window.localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

function safeSet(raw: string): void {
  try {
    window.localStorage.setItem(KEY, raw);
  } catch {
    // storage went away mid-session: degrade to memory
    storageWorks = false;
    memoryFallback = raw;
  }
}

export function clearProgress(): void {
  memoryFallback = null;
  if (canUseStorage()) {
    try {
      window.localStorage.removeItem(KEY);
    } catch {
      // ignore
    }
  }
}
