// A Things I like video row press always shows its video in a left box; a text row opens a new tab (journey in headless Chrome, real embeds).
//   node tools/link-check/rows.mjs        exits 1 on the first failed check
import assert from "node:assert/strict";
import { visit, openLinks, tab, clickRow, boxes } from "./lib.mjs";

const { browser, page } = await visit();
const titles = async () => (await boxes(page)).map((b) => b.title);
let step = "";
try {
  // 1. 2022 opens six boxes; Cian Ducrot is on the second page of rows and shows in a box although all six are in use
  await openLinks(page); await tab(page, "2022");
  await page.waitForFunction(() => document.querySelectorAll(".ys-year .yui-screen").length === 6);
  const first = await titles();
  step = "cian";
  await clickRow(page, "Cian Ducrot");
  let now = await boxes(page);
  assert.equal(now.length, 6, "still six boxes");
  assert.ok(now.some((b) => b.title.startsWith("Cian Ducrot")), "Cian Ducrot is in a box");
  assert.equal(now[0].title.startsWith("Cian Ducrot"), true, "it took the oldest box (the first)");
  assert.deepEqual(now.slice(1).map((b) => b.title), first.slice(1), "the other five are unchanged");
  assert.ok(now.every((b) => b.x + b.w <= 900 && b.y >= 0), "every box is on the left, in view");
  assert.equal(await page.locator(".yui-screens:not(.ys-year) .yui-screen.keep:visible").count(), 0, "nothing opens at the bottom left");

  // 2. a box cannot be enlarged; pressing a box turns its sound on and the other boxes' off; the box with sound is never replaced
  step = "sound";
  assert.equal(await page.locator(".ys-year .ys-big").count(), 0, "no enlarge button");
  const box = (n) => page.locator(".ys-year .yui-screen").nth(n);
  await box(1).locator(".ys-cover").click();
  const on = () => page.evaluate(() => [...document.querySelectorAll(".ys-year .yui-screen")].map((s) => s.querySelector(".ys-snd").getAttribute("aria-pressed") === "true"));
  assert.deepEqual(await on(), [false, true, false, false, false, false], "pressing box 2 gives it the sound");
  await box(2).locator(".ys-cover").click();
  assert.deepEqual(await on(), [false, false, true, false, false, false], "pressing box 3 moves the sound to it");
  const keep = (await titles())[2];
  for (const t of ["a gift for mom", "Matsuoka Yoshitsugu Attempts", "Yunchan Lim", "I Don't Understand", "Matsuoka Yoshitsugu Turns", "Ado"]) await clickRow(page, t);
  now = await boxes(page);
  assert.equal(now[2].title, keep, "the box with sound kept its video through six row presses");
  assert.equal(now.length, 6);
  assert.ok(now.some((b) => b.title.startsWith("Yunchan Lim")) && now.some((b) => b.title.startsWith("I Don't Understand")), "the pressed rows are shown");
  assert.equal(now.filter((b) => b.big).length, 0);

  // 3. a text link opens in a new tab (noopener) and adds no box
  step = "text";
  await tab(page, "earlier");
  const before = (await boxes(page)).map((b) => b.title);
  const link = page.locator(".link-row", { hasText: "Brian Chan, Maker of Anything" });
  assert.equal(await link.getAttribute("target"), "_blank");
  assert.match(await link.getAttribute("rel"), /noopener/);
  assert.equal(await link.getAttribute("href"), "https://web.mit.edu/chosetec/www/");
  const [tabOpened] = await Promise.all([page.waitForEvent("popup"), link.click()]);
  assert.match(tabOpened.url(), /^https:\/\/web\.mit\.edu\/chosetec\//);
  await tabOpened.close();
  assert.deepEqual((await boxes(page)).map((b) => b.title), before, "a text link adds no box");
  console.log("rows.mjs: all checks passed; console errors:", JSON.stringify([...new Set(page.problems)], null, 1));
} catch (e) {
  console.error("FAILED at", step, e.message);
  await page.screenshot({ path: (process.env.OUT ?? ".") + "/rows-fail.png" });
  process.exitCode = 1;
} finally { await browser.close(); }
