import assert from "node:assert/strict";
import { test } from "node:test";

test("a second tab keeps what the first one saved", async () => {
  const kept = new Map<string, string>();
  const localStorage = {
    getItem: (key: string) => kept.get(key) ?? null,
    setItem: (key: string, value: string) => void kept.set(key, value),
    removeItem: (key: string) => void kept.delete(key),
  };
  Object.assign(globalThis, { window: { localStorage } });
  // The query makes node load the store twice, the way two tabs do.
  const open = (tab: string): Promise<typeof import("../src/lib/store")> => import(`../src/lib/store.ts?${tab}`);
  const [one, two] = [await open("one"), await open("two")];
  one.finishRun("who-fixes-what", { right: 9, total: 9 }, []);
  two.finishRun("what-the-cloud-is", { right: 8, total: 8 }, []);
  const { runs } = JSON.parse(kept.get("ccp-prep:progress:v1")!);
  assert.deepEqual(Object.keys(runs).sort(), ["what-the-cloud-is", "who-fixes-what"]);
});
