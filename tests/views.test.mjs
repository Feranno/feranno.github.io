// Run: node tests/views.test.mjs   (the pure functions of js/views.js on the real content)
import assert from "node:assert/strict";
import { records, cardsOf, groupBy, unopened, pick, orderBy, rings, fitBudget, join, joined, fold } from "../js/views.js";

const recs = records();
const cards = cardsOf(recs);
console.log("cards", cards.length, "links", recs.length - cards.length);
assert.equal(recs.length - cards.length, 299);                                  // the lists page's 299 links

// groupBy: every record lands in exactly one group, for every key
for (const key of ["section", "when", "kind"]) assert.equal(groupBy(recs, key).reduce((n, [, g]) => n + g.length, 0), recs.length);
assert.deepEqual(groupBy(recs, "when").map(([k]) => k).slice(0, 2), ["past", "2026"]);
assert.ok(groupBy(cards, "when").find(([k]) => k === "2026")[1].some((r) => r.section === "books"), "2026 holds books");
assert.ok(groupBy(cards, "when").find(([k]) => k === "2026")[1].some((r) => r.section === "anime"), "2026 holds anime too");

// unopened + pick
const opened = new Set([cards[0].id, cards[1].id]);
assert.equal(unopened(recs, opened).length, cards.length - 2);
assert.equal(pick(unopened(recs, opened), 0).id, cards[2].id);
assert.equal(pick([], 0.5), null);

// orderBy + rings + fitBudget, with typed records
const t = [{ id: "a", date: "2020-01-01", minutes: 30, year: 2020 }, { id: "b", date: "2026-02-01", minutes: 10, year: 2026 }, { id: "c", date: null, minutes: null, year: null }, { id: "d", date: "2010", minutes: 5, year: 2010 }];
assert.deepEqual(orderBy(t, "date").map((r) => r.id), ["b", "a", "d", "c"]);
assert.deepEqual(orderBy(t, "minutes").map((r) => r.id), ["d", "b", "a", "c"]);
assert.deepEqual(rings(t, "date").map(([n]) => n), ["earlier", "2020", "2026"]);
assert.deepEqual(fitBudget(orderBy(t, "minutes"), 16).map((r) => r.id), ["d", "b"]);   // 5 + 10 fits, 30 does not
assert.deepEqual(fitBudget(orderBy(t, "minutes"), 4), []);

// join: by title, and by an `about` field
const root = { id: "x", title: "Monster", item: {} };
const pool = [{ id: "l1", title: "Why Monster still matters", url: "u" }, { id: "l2", title: "Monsters Inc", url: "v" }, { id: "l3", title: "Other", url: "w" }];
assert.deepEqual(join(root, pool).map((r) => r.id), ["l1"]);
assert.deepEqual(join({ id: "y", title: "Zzz", item: { about: ["Other"] } }, pool).map((r) => r.id), ["l3"]);
console.log("items joined to a link:", joined(recs).length, "of", cards.length);

// fold: A B A C → A-B twice, A-C once
const f = fold([{ id: "A" }, { id: "B" }, { id: "A" }, { id: "C" }]);
assert.deepEqual(f.nodes.find((n) => n.id === "A"), { id: "A", count: 2 });
assert.deepEqual(f.edges.map((e) => [e.a, e.b, e.weight]), [["A", "B", 2], ["A", "C", 1]]);
console.log("ok");
