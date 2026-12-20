import { test } from "node:test";
import assert from "node:assert/strict";
import { chapters, items, stats } from "../demo/src/data.ts";
import {
  pagesFor,
  pageForItem,
  empty,
  recordReview,
  reviewQueue,
  parseState,
  toggle,
  percent,
  STORAGE_KEY,
} from "../demo/src/model.ts";
test("original sample references are closed and IDs unique; counts are computed", () => {
  assert.equal(new Set(items.map((x) => x.item.id)).size, items.length);
  assert(
    items.every(
      (x) =>
        x.item.id.startsWith("demo-") &&
        x.item.examples.every((e) => e.en && e.zh),
    ),
  );
  assert.equal(stats.items, 16);
  assert.equal(stats.examples, 28);
  assert.equal(stats.chapters, 4);
  assert.equal(stats.questions, 6);
});
test("deterministic A pairs, full B pages and C semantic groups retain every item exactly once", () => {
  for (const ch of chapters) {
    const pages = pagesFor(ch),
      ids = pages.flatMap((p) => p.ids);
    assert.deepEqual(
      ids,
      ch.cards.flatMap((c) =>
        c.groups.flatMap((g) => g.items.map((i) => i.id)),
      ),
    );
    for (const id of ids) assert(pages[pageForItem(ch, id)].ids.includes(id));
  }
  assert.equal(pagesFor(chapters[0])[0].cards.length, 2);
  assert.equal(pagesFor(chapters[0])[1].cards[0].kind, "B");
  assert.equal(pagesFor(chapters[2]).length, 2);
});
test("only seen items enter review; coverage uses one question per item", () => {
  const state = { ...empty(), seen: items.map((i) => i.item.id) };
  assert.equal(reviewQueue(empty(), "refresh").length, 0);
  assert.equal(reviewQueue(state, "refresh").length, 16);
  const recall = reviewQueue(state, "recall");
  assert.equal(recall.length, 6);
  assert.equal(
    new Set(recall.map((q) => q.indexed.item.id)).size,
    recall.length,
  );
  assert(
    reviewQueue(state, "refresh", "patterns").every(
      (q) => q.indexed.chapter.source === "patterns",
    ),
  );
});
test("review is idempotent per round/item, does not manufacture seen status and separates modes/rounds", () => {
  const s = { ...empty(), seen: ["demo-room"] };
  const next = recordReview(s, "round", "demo-room", "recall");
  assert.equal(
    recordReview(next, "round", "demo-room", "recall").events.length,
    1,
  );
  assert.equal(
    recordReview(next, "new-round", "demo-room", "refresh").events.length,
    2,
  );
  assert.deepEqual(recordReview(s, "round", "unknown", "refresh"), s);
  assert.deepEqual(next.seen, s.seen);
});
test("saved and Revisit are independent; state parsing excludes foreign IDs and corrupt input", () => {
  const s = { ...empty(), saved: toggle([], "demo-room") };
  assert.equal(s.revisit.length, 0);
  assert.deepEqual(parseState("{bad"), empty());
  assert.equal(
    parseState(JSON.stringify({ ...s, seen: ["foreign", "demo-room"] })).seen
      .length,
    1,
  );
  assert.equal(percent(["demo-room", "demo-easier"], ["demo-easier"]), 50);
  assert(STORAGE_KEY.startsWith("wordwise-showcase"));
});

test("exposure status uses exact counts: zero, partial, full, duplicate and foreign IDs", async () => {
  const { exposureStatus } = await import("../demo/src/model.ts");
  const ids = ["demo-room", "demo-easier"];
  assert.equal(exposureStatus(ids, []), "Not started");
  assert.equal(exposureStatus(ids, ["foreign"]), "Not started");
  assert.equal(exposureStatus(ids, ["demo-easier"]), "Partly viewed");
  assert.equal(exposureStatus(ids, ids), "Fully viewed");
  assert.equal(exposureStatus([...ids, ids[0]], [...ids, ids[0]]), "Fully viewed");
  assert.equal(exposureStatus([], []), "Not started");
  // A rounded 100% must not turn a missing item into fully viewed.
  const large = Array.from({ length: 250 }, (_, n) => String(n));
  assert.equal(exposureStatus(large, large.slice(1)), "Partly viewed");
});
