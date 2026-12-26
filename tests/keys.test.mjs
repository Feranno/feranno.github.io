// Run: node tests/keys.test.mjs   (js/keys.js, which imports nothing)
// Intent: the captain asked to remove every key bind except Cmd-K, a big lookup table for
// navigating between pages and views.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { isPaletteKey, lookup, score, VIEW_NAMES } from "../js/keys.js";

const k = (o) => ({ key: "k", metaKey: false, ctrlKey: false, altKey: false, shiftKey: false, ...o });
assert.ok(isPaletteKey(k({ metaKey: true })), "Cmd-K");
assert.ok(isPaletteKey(k({ ctrlKey: true })), "Ctrl-K is the same palette");
assert.ok(isPaletteKey(k({ metaKey: true, key: "K" })));
for (const e of [k({}), k({ key: "j" }), k({ metaKey: true, key: "j" }), k({ metaKey: true, altKey: true }), k({ metaKey: true, shiftKey: true }), k({ key: "/" })]) assert.ok(!isPaletteKey(e));

// pages first, then views, then links
const out = lookup({ pages: [{ text: "About" }], views: [{ text: "plain index" }], links: [{ text: "A book" }] });
assert.deepEqual(out.map((r) => r.text), ["About", "plain index", "A book"]);

// the views of js/looks.js STOPS are all named
const looksSource = readFileSync(new URL("../js/looks.js", import.meta.url), "utf8");
const stops = [...looksSource.match(/const STOPS = \[([\s\S]*?)\];/)[1].matchAll(/look: "([^"]+)"/g)].map((m) => m[1]);
assert.deepEqual(Object.keys(VIEW_NAMES).sort(), stops.sort());

// the site binds no other key: the only global keydown in keys.js reads isPaletteKey
const src = readFileSync(new URL("../js/keys.js", import.meta.url), "utf8");
assert.equal((src.match(/(?<![.\w])addEventListener\("keydown"/g) ?? []).length, 1);

assert.ok(score("sea glass", "palette sea glass") > score("sea glass", "s e a  g l a s s x"));
assert.equal(score("zzz", "palette sea glass"), null);
console.log("keys ok");
