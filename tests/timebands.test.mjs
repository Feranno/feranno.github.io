// The time filter's bands (js/timefilter.js), from the plan the captain approved: press n lifts the shell holding
// no length, over 60, over 30, over 15, over 5 minutes in turn; bounds are inclusive and unrounded.
import { test } from "node:test";
import assert from "node:assert/strict";
import { bandOf, keptAfter, PEELS } from "../js/timebands.js";

test("bands: unknown never counts as short; upper bounds are inclusive", () => {
  assert.equal(bandOf(null), 0);
  assert.equal(bandOf(60.5), 1);
  assert.equal(bandOf(60), 2);
  assert.equal(bandOf(30.01), 2);
  assert.equal(bandOf(15.5), 3);
  assert.equal(bandOf(5.01), 4);
  assert.equal(bandOf(5), PEELS);
  assert.equal(bandOf(0.5), PEELS);
});
test("each press keeps only the links in deeper bands", () => {
  const recs = [null, 90, 45, 20, 10, 5, 2].map((minutes) => ({ minutes }));
  assert.deepEqual([0, 1, 2, 3, 4, 5].map((n) => keptAfter(recs, n).length), [7, 6, 5, 4, 3, 2]);
});
