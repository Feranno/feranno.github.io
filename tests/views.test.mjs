// Run: node tests/views.test.mjs   (the pure functions of js/views.js on the real content)
import assert from "node:assert/strict";
import { records, cardsOf, levelOf, groupBy, orderBy, rings, byTone, TONES, walkOrder, stepFrom } from "../js/views.js";

const recs = records();
const cards = cardsOf(recs);
console.log("cards", cards.length, "links", recs.length - cards.length);
// the lists page's 303 links: the 299 Feranno tagged, then Physical Principles for Scalable Neural Recording,
// Flowers For Algernon, Construct beliefs actively and The Takehiko Inoue Effect, added one by one in js/lists.js
assert.equal(recs.length - cards.length, 303);
// the pages lettertoyvonne/inbox.html lists under Inspiration are leaf cards of thoughts, with the titles that page shows and a link to each page
// (each item opens on its link, then a byline and notes). The Writing list above it (the Mickey 17 essay) is on the inbox
// only: Feranno chose to keep Thoughts to the Inspiration pages.
import { readFileSync, existsSync } from "node:fs";
const inbox = readFileSync(new URL("../lettertoyvonne/inbox.html", import.meta.url), "utf8");
const main = inbox.slice(inbox.indexOf("<h2>Inspiration</h2>"));
const listed = [...main.matchAll(/<li>\s*<a href="([^"]+)">([^<]+)<\/a>/g)].map((m) => [m[2].replaceAll("&amp;", "&"), "lettertoyvonne/" + m[1]]);
assert.ok(listed.length);
const thoughts = cards.filter((r) => r.section === "thoughts").map((r) => [r.title, r.item.noteHref]);
assert.deepEqual(thoughts, listed);
assert.ok(listed.every(([, href]) => existsSync(new URL("../" + href + ".html", import.meta.url))));   // GitHub Pages serves x.html at /x

// tone: only tagged records group, and only into the named steps
const tagged = [{ id: "a", tone: "serious" }, { id: "b", tone: "comedic" }, { id: "c", tone: null }, { id: "d", tone: "serious" }];
assert.deepEqual(groupBy(tagged, "tone").map(([g, rs]) => [g, rs.length]), [["serious", 2], ["comedic", 1]]);
assert.deepEqual(TONES, ["comedic", "mixed", "serious"]);
// Feranno tagged the cards (50 serious, 11 comedic, 15 mixed: the first 74, then beyond-tinygpu and imagination, both serious)
// and the 303 saved links (193 serious, 60 comedic, 50 mixed: the first 299, then the four above, all serious), separately
const toneCounts = (rs) => groupBy(rs, "tone").map(([g, x]) => [g, x.length]).sort();
assert.deepEqual(toneCounts(cards), [["comedic", 11], ["mixed", 15], ["serious", 50]]);
assert.deepEqual(toneCounts(recs.filter((r) => !cards.includes(r))), [["comedic", 60], ["mixed", 50], ["serious", 193]]);
assert.throws(() => groupBy(recs, "when"));

// orderBy + rings, with typed records
const t = [{ id: "a", date: "2020-01-01", year: 2020 }, { id: "b", date: "2026-02-01", year: 2026 }, { id: "c", date: null, year: null }, { id: "d", date: "2010", year: 2010 }];
assert.deepEqual(orderBy(t, "date").map((r) => r.id), ["b", "a", "d", "c"]);
assert.deepEqual(rings(t, "date").map(([n]) => n), ["earlier", "2020", "2026"]);

// levels: Feranno builds the leaves; the 74 curated books, anime, films and series are the trunk; the 303 saved links are the roots
const count = (lvl) => recs.filter((r) => levelOf(r) === lvl).length;
assert.equal(count("trunk"), 74);                                               // books 7 + anime 47 (fictional worlds moved here from projects, then the imagination card) + films 16 + series 4
assert.equal(count("root"), 303);
assert.ok(recs.filter((r) => levelOf(r) === "leaf").every((r) => r.item && ["projects", "photos", "thoughts"].includes(r.section)));
assert.ok(recs.filter((r) => levelOf(r) === "trunk").every((r) => r.item), "a link is never the trunk");
// the roots list runs most comedic first (the captain's ask); untagged last, ties keep their order
assert.deepEqual(byTone([{ id: "x" }, { id: "s", tone: "serious" }, { id: "c", tone: "comedic" }, { id: "m", tone: "mixed" }, { id: "y" }]).map((r) => r.id), ["c", "m", "s", "x", "y"]);

// walking both ways through the plain index (Feranno: the flip reorders the page): bottom up lists leaves, trunk, roots; top down lists the trunk first, then the leaves, roots last
assert.deepEqual(walkOrder(false), ["leaves", "trunk", "roots"]);
assert.deepEqual(walkOrder(true), ["trunk", "leaves", "roots"]);
assert.equal(stepFrom(walkOrder(false), "leaves", 1), "trunk");
assert.equal(stepFrom(walkOrder(false), "leaves", -1), null);
assert.equal(stepFrom(walkOrder(false), "roots", 1), null);
assert.equal(stepFrom(walkOrder(true), "trunk", 1), "leaves", "the trunk opens the top down walk");
assert.equal(stepFrom(walkOrder(true), "trunk", -1), null);
assert.equal(stepFrom(walkOrder(true), "leaves", 1), "roots");
assert.equal(stepFrom(walkOrder(true), "roots", -1), "leaves");
assert.equal(stepFrom(walkOrder(false), "branches", 1), null, "a level the index does not have is no stop");
console.log("ok");
