// Intent: the guided tour's route the captain approved (FEGI-347): Projects, Links (2017 tab, page 2, open a link, close with the X),
// the ⌘K lookup, Thoughts, then the Imagination card, ending on home; a phone has no Links section, so its route leaves those beats out.
import test from "node:test";
import assert from "node:assert/strict";
import { route, step, isPhone } from "../js/tour-plan.js";
import { TEXT } from "../js/tour-text.js";

test("desktop route follows the approved order", () => {
  assert.deepEqual(route(false).map((b) => b.id), ["projects", "links", "year", "page2", "open", "close", "lookup", "thoughts", "fiction", "imagination", "home"]);
});

test("phone route drops the Links beats and keeps the lookup beat", () => {
  assert.deepEqual(route(true).map((b) => b.id), ["projects", "lookup", "thoughts", "fiction", "imagination", "home"]);
});

test("home presses About on desktop and the breadcrumb on a phone", () => {
  assert.equal(route(false).at(-1).do[0].click.text, "About");
  assert.equal(route(true).at(-1).do[0].click.find, ".peel-h");
});

test("Next past the last beat ends the tour; Back stops at the first", () => {
  assert.equal(step(10, 11, 1), null);
  assert.equal(step(3, 11, 1), 4);
  assert.equal(step(0, 11, -1), 0);
});

test("every beat has a caption slot and a key slot, all empty (the words are the site owner's)", () => {
  for (const b of route(false)) { assert.equal(TEXT.captions[b.id], ""); assert.equal(TEXT.keys[b.id], ""); }
  assert.equal(TEXT.keys.lookupPhone, "");
});

test("a phone is a narrow window or a coarse pointer", () => {
  assert.ok(isPhone(390, false)); assert.ok(isPhone(1280, true)); assert.ok(!isPhone(1280, false));
});
