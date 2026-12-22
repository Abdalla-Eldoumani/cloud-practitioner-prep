// Checks the order flashcards are dealt in, through the same function the page
// uses: first the services you did not know, then new ones, then the ones you
// knew longest ago. Run with `npm run check:deck`.

import assert from "node:assert/strict";
import { ALL_SERVICES } from "../src/data/services";
import { cardKey, dealHand } from "../src/lib/flashcards";

const services = ALL_SERVICES.slice(0, 10);
const ids = services.map((s) => s.id);
const key = (i: number) => cardKey(services[i]);
const marks = {
  learning: [key(0), key(1)],
  known: [key(2), key(3), key(4)],
  lastSeen: { [key(0)]: 9, [key(1)]: 5, [key(2)]: 30, [key(3)]: 10, [key(4)]: 20 },
};

// Dealt often enough that a wrong order cannot pass by luck.
for (let i = 0; i < 200; i++) {
  const hand = dealHand(services, marks, 10).map((s) => s.id);
  assert.deepEqual(hand.slice(0, 2), [ids[1], ids[0]], "missed cards come first, the oldest of them ahead");
  assert.deepEqual([...hand.slice(2, 7)].sort(), ids.slice(5).sort(), "new cards come next");
  assert.deepEqual(hand.slice(7), [ids[3], ids[4], ids[2]], "known cards come last, the oldest of them ahead");
}

const hand = dealHand(ALL_SERVICES, { known: [], learning: [] }, 15);
assert.equal(new Set(hand.map((s) => s.id)).size, 15, "a hand has no card twice");
const orders = new Set(Array.from({ length: 20 }, () => dealHand(services, { known: [], learning: [] }, 10).map((s) => s.id).join()));
assert.ok(orders.size > 1, "new cards come in a different order each time");
assert.deepEqual(dealHand([], marks, 15), [], "no services, no cards");
assert.equal(cardKey({ id: "amazon-ec2" }), "service:amazon-ec2", "saved marks keep their key");

console.log("PASS: flashcards are dealt missed first, then new, then known longest ago.");
