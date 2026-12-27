// A Things I like video row press always shows its video in a left box; a text row opens a new tab (journey in headless Chrome, real embeds).
//   node tools/link-check/rows.mjs        exits 1 on the first failed check
import assert from "node:assert/strict";
import { visit, openLinks, tab, clickRow, boxes } from "./lib.mjs";

const { browser, page } = await visit();
const titles = async () => (await boxes(page)).map((b) => b.title);
let step = "";
try {
  // 0. a year click shows six panels at once (the year view must never fall back to fewer)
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

  // 1b. open in a new tab carries on from where the player is: seek the first box's YouTube player, press its ↗, read the opened address
  step = "resume";
  {
    const yt = page.frames().find((f) => f.url().includes("youtube-nocookie.com/embed"));
    assert.ok(yt, "a YouTube player frame is on the page");
    const out = page.locator(".ys-year .yui-screen").nth(0).locator(".ys-out");
    const handle = await page.locator(".ys-year .yui-screen").nth(0).locator("iframe").elementHandle();
    const f0 = await handle.contentFrame();
    await f0.evaluate(() => { const v = document.querySelector("video"); if (v) { v.currentTime = 47; v.play?.().catch(() => {}); } });
    await page.waitForTimeout(3000);   // the player reports its time to the page every half second
    const [tabOpened] = await Promise.all([page.waitForEvent("popup"), out.click()]);
    const m = /[?&]t=(\d+)/.exec(tabOpened.url());
    assert.ok(m && +m[1] >= 47 && +m[1] <= 70, "the new tab opens at the player's time, not zero: " + tabOpened.url());
    await tabOpened.close();
  }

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

  // 2b. a video already in a box only glows that box
  step = "glow";
  await tab(page, "2022");
  await page.waitForFunction(() => document.querySelectorAll(".ys-year .yui-screen").length === 6);
  const shown = await titles();
  await page.locator(".link-row", { hasText: shown[3].slice(0, 25) }).first().click();
  assert.equal(await page.locator(".ys-year .yui-screen.aim").count(), 1, "the box that holds the video glows");
  assert.deepEqual(await titles(), shown, "no box changed");

  // 2c. only the box with sound is left and it is resized over every empty slot: a press still shows its video
  step = "covered";
  for (let n = 5; n >= 1; n--) await box(n).locator(".ys-x").click();
  await box(0).locator(".ys-cover").click();
  const grip = await box(0).locator(".ys-grip").boundingBox();
  await page.mouse.move(grip.x + 5, grip.y + 5); await page.mouse.down(); await page.mouse.move(grip.x + 400, grip.y + 600, { steps: 8 }); await page.mouse.up();
  const sized = (await boxes(page))[0];
  await clickRow(page, "Matsuoka Yoshitsugu Turns");
  now = await boxes(page);
  assert.equal(now.length, 2, "a second box opened although the first covers the slots (box was " + Math.round(sized.w) + "x" + Math.round(sized.h) + ")");
  assert.ok(now.some((b) => b.title.startsWith("Matsuoka Yoshitsugu Turns")));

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
  // 4. where the boxes have no room (a narrow window) a video row fills the one docked box at the bottom left, and its sound starts:
  //    the player is sent an unMute once its frame has loaded, again on the ♪ button, and again after enlarging
  step = "docked sound";
  const narrow = await visit({ width: 700, height: 900, arcs: false });
  try {
    const np = narrow.page;
    // the cloud view redraws every frame, so each press is a DOM click, which needs the page's script thread but not a rendered frame
    const press = (loc) => loc.first().evaluate((el) => el.click(), null, { timeout: 60000 });
    let yt = null;   // the player's own frame counts the unMute commands it receives from the page
    const sent = () => yt.evaluate(() => window.__cmds.length);
    await press(np.getByRole("button", { name: "Links", exact: true }));
    await press(np.locator(".things-tabs button", { hasText: /^2022$/ }));
    await press(np.locator(".link-row"));   // the first 2022 row is a video
    const dbox = np.locator(".yui-screens:not(.ys-year) .yui-screen:not([hidden])");
    await dbox.locator("iframe").waitFor({ state: "attached", timeout: 60000 });
    assert.equal(await dbox.locator(".ys-snd").getAttribute("aria-pressed"), "true", "a row press gives the docked box its sound");
    yt = await (async () => { for (let n = 0; n < 120; n++) { const f = np.frames().find((x) => x.url().includes("youtube-nocookie.com/embed")); if (f) return f; await np.waitForTimeout(500); } throw new Error("no player frame"); })();
    await yt.evaluate(() => { window.__cmds = []; addEventListener("message", (e) => { if (String(e.data).includes('"unMute"')) window.__cmds.push(1); }); });
    await press(dbox.locator(".ys-snd")); await press(dbox.locator(".ys-snd"));   // off, then on
    await np.waitForTimeout(1500);
    assert.ok((await sent()) > 0, "the ♪ button sends the player an unMute");
    assert.equal(await dbox.locator(".ys-snd").getAttribute("aria-pressed"), "true", "the ♪ button turns the sound on");
    const before = await sent();
    await press(dbox.locator(".ys-big")); await np.waitForTimeout(1500);
    assert.ok((await sent()) > before, "enlarging asks the player to unmute again");
    assert.equal(await dbox.locator(".ys-snd").getAttribute("aria-pressed"), "true", "the sound stays on after enlarging");
  } finally { await narrow.browser.close(); }
  console.log("rows.mjs: all checks passed; console errors:", JSON.stringify([...new Set(page.problems)], null, 1));
} catch (e) {
  console.error("FAILED at", step, e.message);
  await page.screenshot({ path: (process.env.OUT ?? ".") + "/rows-fail.png" });
  process.exitCode = 1;
} finally { await browser.close(); }
