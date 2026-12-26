// Run: node tests/keys.test.mjs   (the keymap table of js/keys.js, which imports nothing)
// Intent: the captain asked for Neovim-style keys on Cmd-K; the approved plan (FEGI-90) names the keys,
// the avoided set and the single-keys switch.
import assert from "node:assert/strict";
import { keymap, resolve, isPlain, score, shown, STOP_KEYS } from "../js/keys.js";

// the views of js/looks.js STOPS, read from its source (it needs a page, so it cannot be imported)
import { readFileSync } from "node:fs";
const looksSource = readFileSync(new URL("../js/looks.js", import.meta.url), "utf8");
const stops = [...looksSource.match(/const STOPS = \[([\s\S]*?)\];/)[1].matchAll(/look: "([^"]+)", level: "([^"]+)"/g)].map((m) => ({ look: m[1], level: m[2] }));
const calls = [];
const ctx = new Proxy({ stops: () => stops }, { get: (t, k) => t[k] ?? ((...a) => { calls.push([k, ...a]); }) });
const table = keymap(ctx);
const bound = table.filter((en) => !en.mod).flatMap((en) => en.keys.map((s) => ({ en, s })));

// no key sequence is bound twice
const names = bound.map(({ s }) => s.join(" "));
assert.deepEqual(names.filter((n, i) => names.indexOf(n) !== i), []);

// the avoided set: Space, Tab, Backspace, F-keys, and no Ctrl/Alt chord besides ⌘K
const avoided = (t) => t === " " || t === "Space" || t === "Tab" || t === "Backspace" || /^F\d+$/.test(t) || /^(Control|Alt|Meta)/.test(t);
assert.deepEqual(bound.filter(({ s }) => s.some(avoided)).map(({ s }) => s.join(" ")), []);
assert.deepEqual(table.filter((en) => en.mod).map((en) => en.keys[0][0]), ["k"]);

// the plan's keys are all there
for (const k of ["[", "]", "g w", "g a", "g i", "h", "l", "j", "k", "g g", "G", "{", "}", "o", "g x", "y", "u", "U", "g p", "g s", "H", "?", "/", ":", "Escape", "1", "9"]) assert.ok(names.includes(k), k);
assert.equal(resolve(table, [], "h").entry.label, "left", "h moves left");
// Shift ↑ ↓ (the plain-index walk) are table entries, so the listener binds them and ? lists them
assert.equal(resolve(table, [], "Shift+ArrowDown").entry.label, "next level");
assert.equal(resolve(table, [], "Shift+ArrowUp").entry.label, "previous level");
assert.equal(table.find((en) => en.label === "peel the clouds").keys[0][0], "H", "the clouds are Shift-H");

// g waits for its second key; each view has its own key
assert.equal(resolve(table, [], "g"), "wait");
assert.equal(resolve(table, ["g"], "i").entry.label, "stop plain index");
assert.equal(resolve(table, ["g"], "p").entry.label, "next palette");   // a view never takes the palette's key
assert.equal(resolve(table, ["g"], "s").entry.label, "next skin");
assert.deepEqual(Object.keys(STOP_KEYS).sort(), stops.map((s) => s.look).sort());
assert.throws(() => keymap(new Proxy({ stops: () => [{ look: "tone", level: "tone" }] }, { get: (t, k) => t[k] ?? (() => {}) })), /no key for the view "tone"/);
assert.equal(resolve(table, ["g"], "g").entry.label, "first item");
assert.equal(resolve(table, ["g"], "q"), null);
assert.equal(resolve(table, [], "z"), null);
resolve(table, [], "7").entry.run("7");
assert.deepEqual(calls.at(-1), ["digit", 7]);

// single keys off: letters and symbols go; arrows, digits and Escape stay
assert.equal(resolve(table, [], "j", true), null);
assert.equal(resolve(table, [], "g", true), null);
assert.equal(resolve(table, [], "H", true), null);
assert.equal(resolve(table, [], "ArrowRight", true).entry.label, "right");
assert.equal(resolve(table, [], "3", true).entry.label, "section 1–9");
assert.equal(resolve(table, [], "Escape", true).entry.label, "leave the plain index");
assert.ok(isPlain("j") && isPlain("{") && !isPlain("5") && !isPlain("ArrowLeft"));

// the list shows keys as typed
assert.deepEqual(shown(table.find((en) => en.label === "left")), ["h", "←"]);

// the palette's search: every word must match, and an exact phrase beats scattered letters
assert.ok(score("sea glass", "palette sea glass") > score("sea glass", "s e a  g l a s s x"));
assert.equal(score("zzz", "palette sea glass"), null);
assert.ok(score("pal sea", "palette sea glass") !== null);
console.log("keys ok:", names.length, "bindings");
