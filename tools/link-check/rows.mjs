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

  // 2. a box with sound and an enlarged box are never replaced
  step = "protected";
  await page.locator(".ys-year .yui-screen").nth(1).locator(".ys-snd").click();
  await page.locator(".ys-year .yui-screen").nth(2).locator(".ys-big").click();
  const keep = (await titles()).slice(1, 3);
  for (const t of ["a gift for mom", "Matsuoka Yoshitsugu Attempts", "Yunchan Lim", "I Don't Understand"]) await clickRow(page, t);
  now = await boxes(page);
  assert.deepEqual(now.slice(1, 3).map((b) => b.title), keep, "sound and enlarged boxes kept their videos");
  assert.equal(now.length, 6);
  assert.ok(now.some((b) => b.title.startsWith("Yunchan Lim")) && now.some((b) => b.title.startsWith("I Don't Understand")), "the pressed rows are shown");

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
