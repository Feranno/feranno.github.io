// Intent: a fresh visitor opens on scroll, not one tab (js/state.js); a saved "scroll" in the current key still holds.
import test from "node:test";
import assert from "node:assert/strict";

async function load(stored) {
  globalThis.localStorage = { getItem: () => stored, setItem() {} };
  globalThis.dispatchEvent = () => true;
  return (await import(`../js/state.js?${Math.random()}`)).page;
}

test("a fresh visit defaults to scroll", async () => assert.equal((await load(null)).single, false));
test("an older saved scroll under the old key is ignored", async () => {
  globalThis.localStorage = { getItem: (k) => (k === "page-mode" ? "scroll" : null), setItem() {} };
  globalThis.dispatchEvent = () => true;
  assert.equal((await import(`../js/state.js?${Math.random()}`)).page.single, false);
});
test("a saved scroll choice is kept", async () => assert.equal((await load("scroll")).single, false));
test("a saved one-tab choice is kept", async () => assert.equal((await load("single")).single, true));
