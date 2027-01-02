// The home sections' short addresses, as asked: wruferanno.github.io/blog, /books, /fiction, /thoughts
// (About stays the bare address). js/routes.js maps them; blog.html and the others hand the section over.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { sectionOfPath, addressOf } from "../js/routes.js";

const ROOT = "https://wruferanno.github.io/";

test("each short path names its section, with or without a slash or .html", () => {
  assert.equal(sectionOfPath("/blog"), "projects");
  assert.equal(sectionOfPath("/blog/"), "projects");
  assert.equal(sectionOfPath("/blog.html"), "projects");
  assert.equal(sectionOfPath("/books"), "books");
  assert.equal(sectionOfPath("/fiction"), "anime");
  assert.equal(sectionOfPath("/thoughts"), "thoughts");
  assert.equal(sectionOfPath("/"), null);
  assert.equal(sectionOfPath("/index.html"), null);
});

test("a section's address is its short path, keeping other settings and dropping ?open= and the #", () => {
  assert.equal(addressOf("projects", `${ROOT}?open=projects&palette=seaglass#projects`, ROOT).href, `${ROOT}blog?palette=seaglass`);
  assert.equal(addressOf("anime", `${ROOT}blog`, ROOT).href, `${ROOT}fiction`);
  assert.equal(addressOf("about", `${ROOT}thoughts?grid=flat`, ROOT).href, `${ROOT}?grid=flat`);
});

test("each short page hands the home page the section its path names", () => {
  for (const [file, section] of [["blog", "projects"], ["books", "books"], ["fiction", "anime"], ["thoughts", "thoughts"]]) {
    const page = readFileSync(new URL(`../${file}.html`, import.meta.url), "utf8");
    assert.match(page, new RegExp(`location\\.replace\\("\\./\\?open=${section}"`), file);
    assert.equal(sectionOfPath(`/${file}`), section, file);
  }
});
