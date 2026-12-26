// Run: node tests/views.test.mjs   (the pure functions of js/views.js on the real content)
import assert from "node:assert/strict";
import { records, cardsOf, groupBy, orderBy, rings, TONES } from "../js/views.js";

const recs = records();
const cards = cardsOf(recs);
console.log("cards", cards.length, "links", recs.length - cards.length);
assert.equal(recs.length - cards.length, 299);                                  // the lists page's 299 links

// tone: only tagged records group, and only into the named steps
const tagged = [{ id: "a", tone: "serious" }, { id: "b", tone: "comedic" }, { id: "c", tone: null }, { id: "d", tone: "serious" }];
assert.deepEqual(groupBy(tagged, "tone").map(([g, rs]) => [g, rs.length]), [["serious", 2], ["comedic", 1]]);
assert.deepEqual(TONES, ["comedic", "mixed", "serious"]);
assert.equal(groupBy(recs, "tone").length, 0, "no card or link is tagged until Feranno tags it");
assert.throws(() => groupBy(recs, "when"));

// orderBy + rings, with typed records
const t = [{ id: "a", date: "2020-01-01", year: 2020 }, { id: "b", date: "2026-02-01", year: 2026 }, { id: "c", date: null, year: null }, { id: "d", date: "2010", year: 2010 }];
assert.deepEqual(orderBy(t, "date").map((r) => r.id), ["b", "a", "d", "c"]);
assert.deepEqual(rings(t, "date").map(([n]) => n), ["earlier", "2020", "2026"]);
console.log("ok");
