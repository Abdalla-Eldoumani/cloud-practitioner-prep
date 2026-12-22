// Progress as a file the reader can keep. A file coming back may have been edited, cut
// short, or made by something else, so nothing in it is trusted: it goes through the same
// migration as saved progress, and its text is only ever shown as text.

import { migrateProgress } from "./progress";
import type { ProgressState } from "./types";

export type ImportResult =
  | { ok: true; state: ProgressState }
  | { ok: false; error: string };

// Indented, so that somebody who opens the file can read it.
export function exportProgress(state: ProgressState): string {
  return JSON.stringify(state, null, 2);
}

// A version this site does not know is refused out loud. Falling back to empty progress
// would look as if the file had wiped everything.
export function importProgress(raw: string): ImportResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { ok: false, error: "Not valid JSON." };
  }
  if (parsed === null || typeof parsed !== "object") {
    return { ok: false, error: "Not a progress file." };
  }
  const version = (parsed as { version?: unknown }).version;
  if (version !== 1 && version !== 2) {
    return { ok: false, error: "Unrecognized progress version." };
  }
  return { ok: true, state: migrateProgress(parsed) };
}
