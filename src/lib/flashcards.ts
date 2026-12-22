import { shuffle } from "./exam";
import type { ProgressState, ServiceEntry } from "./types";

// The key a card's mark is saved under. Earlier versions of the site saved marks
// in the same form, so old ones still count.
export const cardKey = (service: Pick<ServiceEntry, "id">) => `service:${service.id}`;

// A short hand of service cards: the ones you did not know last time, then ones
// you have never seen, then the ones you knew longest ago.
export function dealHand<S extends Pick<ServiceEntry, "id">>(
  services: readonly S[],
  marks: ProgressState["flashcards"],
  size: number,
): S[] {
  const learning = new Set(marks.learning);
  const known = new Set(marks.known);
  const pile = (s: S) => (learning.has(cardKey(s)) ? 0 : known.has(cardKey(s)) ? 2 : 1);
  const seen = (s: S) => marks.lastSeen?.[cardKey(s)] ?? 0;
  return shuffle(services)
    .sort((a, b) => pile(a) - pile(b) || seen(a) - seen(b))
    .slice(0, size);
}
