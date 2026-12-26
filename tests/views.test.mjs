// Run: node tests/views.test.mjs   (the pure functions of js/views.js on the real content)
import assert from "node:assert/strict";
import { records, cardsOf, groupBy, orderBy, rings, TONES } from "../js/views.js";

const recs = records();
const cards = cardsOf(recs);
console.log("cards", cards.length, "links", recs.length - cards.length);
assert.equal(recs.length - cards.length, 299);
// the pages 2026/inbox.html lists are leaf cards of thoughts, with the titles that page shows and a link to each page
import { readFileSync, existsSync } from "node:fs";
const inbox = readFileSync(new URL("../2026/inbox.html", import.meta.url), "utf8");
const listed = [...inbox.matchAll(/<li><a href="([^"]+)">([^<]+)<\/a><\/li>/g)].map((m) => [m[2], "2026/" + m[1]]);
assert.equal(listed.length, 2);
const thoughts = cards.filter((r) => r.section === "thoughts").map((r) => [r.title, r.item.noteHref]);
assert.deepEqual(thoughts, listed);
assert.ok(listed.every(([, href]) => existsSync(new URL("../" + href, import.meta.url))));                                  // the lists page's 299 links

// tone: only tagged records group, and only into the named steps
const tagged = [{ id: "a", tone: "serious" }, { id: "b", tone: "comedic" }, { id: "c", tone: null }, { id: "d", tone: "serious" }];
assert.deepEqual(groupBy(tagged, "tone").map(([g, rs]) => [g, rs.length]), [["serious", 2], ["comedic", 1]]);
assert.deepEqual(TONES, ["comedic", "mixed", "serious"]);
// Feranno tagged the 73 cards (47 serious, 11 comedic, 15 mixed); no link is tagged
assert.deepEqual(groupBy(recs, "tone").map(([g, rs]) => [g, rs.length]).sort(), [["comedic", 11], ["mixed", 15], ["serious", 47]]);
assert.ok(groupBy(recs, "tone").every(([, rs]) => rs.every((r) => r.item)), "no link is tagged");
assert.throws(() => groupBy(recs, "when"));

// orderBy + rings, with typed records
const t = [{ id: "a", date: "2020-01-01", year: 2020 }, { id: "b", date: "2026-02-01", year: 2026 }, { id: "c", date: null, year: null }, { id: "d", date: "2010", year: 2010 }];
assert.deepEqual(orderBy(t, "date").map((r) => r.id), ["b", "a", "d", "c"]);
assert.deepEqual(rings(t, "date").map(([n]) => n), ["earlier", "2020", "2026"]);
console.log("ok");
