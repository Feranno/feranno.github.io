// Feranno's exact words (js/captain-words.js) stay exactly as given, and the pages show them unchanged.
// Source: Feranno's ask to restore the peel captions word for word and stop captions and headings
// from being reworded by accident. The copies below are typed from Feranno's own words; when Feranno
// gives new words, change js/captain-words.js and this copy together, quoting the words in the commit.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PEEL, HEADINGS } from "../js/captain-words.js";
import { SECTIONS } from "../js/content.js";

const GIVEN_PEEL = {
  about: "hi! my name is feranno.",
  projects: "feranno likes taiwanese beef noodle soup",
  books: "feranno is on a mission to be culturally literate",
  anime: "feranno discovered anime in sixth grade",
  thoughts: "enjoy the little detours to the fullest, because that's where you'll find the things more important than what you want",
};
const GIVEN_HEADINGS = [
  "the unreasonable effectiveness of abstraction",
  "conclusion",
  "distribution of clock cycles",
];

test("the words file holds Feranno's words character for character", () => {
  assert.deepEqual(PEEL, GIVEN_PEEL);
  assert.deepEqual(HEADINGS.map((h) => h.words), GIVEN_HEADINGS);
});

// The line under a section's tab title, as the panel shows it: the blurb, or the first text block with its links' words.
const tabLine = (s) => {
  if (typeof s.blurb === "string") return s.blurb;
  const t = s.body?.find((b) => b.text)?.text;
  return Array.isArray(t) ? t.map((x) => (typeof x === "string" ? x : x.text)).join("") : t;
};

test("each tab's line and its bottom peel caption show the same words, unchanged", () => {
  for (const [name, words] of Object.entries(GIVEN_PEEL)) {
    const s = SECTIONS.find((x) => x.name === name);
    assert.ok(s, `section ${name} exists`);
    assert.equal(tabLine(s), words, `${name}: tab line`);
    assert.equal(s.caption, words, `${name}: peel caption`);
  }
});

test("each heading appears in its file exactly as given", () => {
  for (const { file, words, before, after } of HEADINGS) {
    const text = readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
    assert.ok(text.includes(before + words + after), `${file} shows ${JSON.stringify(words)}`);
  }
});
