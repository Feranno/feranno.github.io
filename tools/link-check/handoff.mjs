// A wall video that ends hands its screen to another link video (headless Chrome, real YouTube embeds; the end itself is simulated, see below).
//   node tools/link-check/handoff.mjs
import assert from "node:assert/strict";
import { visit } from "./lib.mjs";

const { browser, page } = await visit();
try {
  await page.mouse.click(1900, 700);                                   // empty space: the reading page closes and the wall starts
  const wall = ".yui-screens:not(.ys-year) .yui-screen:not([hidden])";
  await page.waitForFunction((w) => document.querySelectorAll(w + " iframe").length >= 3, wall, { timeout: 30000 });
  const titles = () => page.evaluate((w) => [...document.querySelectorAll(w + " iframe")].map((f) => f.title), wall);
  const before = await titles();
  // The player's "ended" message (state 0) arrives from the first screen's frame. Headless Chrome cannot
  // play a video through to its end (a seek leaves the player unstarted), so the message is dispatched
  // with that frame as its source; the page code that reads it is the real one.
  await page.evaluate((w) => {
    const f = document.querySelector(w + " iframe");
    dispatchEvent(new MessageEvent("message", { data: JSON.stringify({ event: "onStateChange", info: 0 }), origin: "https://www.youtube-nocookie.com", source: f.contentWindow }));
  }, wall);
  await page.waitForFunction(([w, t]) => document.querySelector(w + " iframe")?.title !== t, [wall, before[0]], { timeout: 40000 });
  const after = await titles();
  assert.notEqual(after[0], before[0], "the ended video was replaced");
  assert.equal(after.filter((t) => t === after[0]).length, 1, "the new video is on no other screen");
  assert.deepEqual(after.slice(1), before.slice(1), "the other screens kept playing theirs");
  console.log("handoff.mjs: passed:", before[0], "->", after[0]);
} catch (e) {
  console.error("FAILED", e.message);
  process.exitCode = 1;
} finally { await browser.close(); }
