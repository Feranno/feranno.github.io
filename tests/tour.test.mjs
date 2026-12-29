// Intent: the guided tour's route the site owner asked for (Projects, Links with the 2017 tab, page 2, open a link and close it
// with the X, the ⌘K lookup, Thoughts, Imagination, Lists, then home), with every page on it really opened, and a visible
// marker in each empty caption slot so the tour can be followed before its words are written. A phone has no Links section.
import test from "node:test";
import assert from "node:assert/strict";
import { route, step, isPhone, pageOf, pathOf, placeholder } from "../js/tour-plan.js";
import { TEXT } from "../js/tour-text.js";

test("desktop route follows the asked order", () => {
  assert.deepEqual(route(false).map((b) => b.id), ["projects", "links", "year", "page2", "open", "close", "lookup", "enlarge", "sound", "closevideo", "thoughts", "fiction", "imagination", "lists", "home"]);
});

test("phone route drops the Links beats and keeps the rest", () => {
  assert.deepEqual(route(true).map((b) => b.id), ["projects", "lookup", "enlarge", "sound", "closevideo", "thoughts", "fiction", "imagination", "lists", "home"]);
});

test("Imagination and Lists are their own pages, and the tour ends on the site's plain address", () => {
  const byId = Object.fromEntries(route(false).map((b) => [b.id, b]));
  assert.equal(byId.imagination.page, "imagination");
  assert.equal(byId.lists.page, "lists");
  assert.equal(route(false).at(-1).page, "home");
  assert.equal(pathOf("imagination"), "imagination/");
  assert.equal(pathOf("lists"), "lists/");
  assert.equal(pathOf("home"), "");
});

test("an address names its page of the route, on the site root or under a folder", () => {
  assert.equal(pageOf("/"), "home");
  assert.equal(pageOf("/index.html"), "home");
  assert.equal(pageOf("/lists/"), "lists");
  assert.equal(pageOf("/lists/index.html"), "lists");
  assert.equal(pageOf("/imagination/index.html"), "imagination");
  assert.equal(pageOf("/thoughts/hunters/"), null);
  assert.equal(pageOf("/site/lists/", "/site/"), "lists");
  assert.equal(pageOf("/other/", "/site/"), null);
});

test("Next past the last beat ends the tour; Back stops at the first", () => {
  assert.equal(step(14, 15, 1), null);
  assert.equal(step(3, 15, 1), 4);
  assert.equal(step(0, 12, -1), 0);
});

test("steps 1 to 6 keep empty caption slots with a marker; steps 7 to 15 have the words the site owner asked for, saying why", () => {
  const r = route(false);
  for (const b of r.slice(0, 6)) assert.equal(TEXT.captions[b.id], "");
  for (const b of r.slice(6)) assert.ok(TEXT.captions[b.id].length > 20, b.id);
  assert.equal(placeholder(r[2], 2, r.length), "[caption · step 3 of 15: 2017]");
  const p = route(true);
  assert.equal(placeholder(p[1], 1, p.length, true), "[caption · step 2 of 10: search]");
});

test("the lookup step types conan and presses Enter, then three steps use the video's own buttons", () => {
  const byId = Object.fromEntries(route(false).map((b) => [b.id, b]));
  assert.deepEqual(byId.lookup.do.map((a) => Object.keys(a)[0]), ["click", "type", "wait", "enter"]);
  assert.equal(byId.lookup.do[1].type, "conan");
  for (const id of ["enlarge", "sound", "closevideo"]) assert.equal(byId[id].keepScreens, true);
});

test("a phone is a narrow window or a coarse pointer", () => {
  assert.ok(isPhone(390, false)); assert.ok(isPhone(1280, true)); assert.ok(!isPhone(1280, false));
});
