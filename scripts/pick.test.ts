import assert from "node:assert/strict";
import { test } from "node:test";
import { ALL_QUESTIONS } from "../src/data/questions/index";
import { aboutOption } from "../src/lib/run";

test("each wrong pick on the first card gets the words about that option", () => {
  const card = ALL_QUESTIONS.find((q) => q.id === "d1-concepts-02")!;
  assert.match(aboutOption(card, "b")!.part, /one- or three-year term/);
  assert.match(aboutOption(card, "c")!.part, /multiple Regions/);
  assert.match(aboutOption(card, "d")!.part, /Availability Zones/);
});

// A sentence cut in half can lose its "not" and say the opposite.
test("the reason is a whole sentence of the explanation", () => {
  for (const q of ALL_QUESTIONS) {
    for (const o of q.options) {
      if (q.correct.includes(o.id) || q.distractorRationales) continue;
      const found = aboutOption(q, o.id);
      if (!found) continue;
      const at = q.explanation.indexOf(found.sentence);
      const after = q.explanation.slice(at + found.sentence.length);
      assert.ok(at === 0 || (at > 0 && /[.!?]\s+$/.test(q.explanation.slice(0, at))), `${q.id} ${o.id} starts mid-sentence`);
      assert.ok(after === "" || (/[.!?]$/.test(found.sentence) && /^\s/.test(after)), `${q.id} ${o.id} stops mid-sentence`);
    }
  }
});
