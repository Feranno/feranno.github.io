// Shared by rows.mjs and sweep.mjs: a headless Chrome on the running site.
// Needs playwright-core (found from $HOME/node_modules or PW_DIR) and a Chrome binary (CHROME).
// Serve the site root first:  python3 -m http.server 8787
import { createRequire } from "node:module";
const req = createRequire((process.env.PW_DIR ?? process.env.HOME) + "/");
const { chromium } = req("playwright-core");
export const SITE = process.env.SITE ?? "http://localhost:8787/";
const CHROME = process.env.CHROME ?? process.env.HOME + "/Library/Caches/ms-playwright/chromium-1223/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing";

// A visit as a person makes it: open the look picker and choose arcs (arcs: false stays on the cloud every visit opens on).
export async function visit({ width = 2000, height = 1100, arcs = true } = {}) {
  const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ["--autoplay-policy=no-user-gesture-required"] });
  const page = await browser.newPage({ viewport: { width, height } });
  page.problems = [];
  page.on("console", (m) => { if (m.type() === "error") page.problems.push(m.text().slice(0, 200)); });
  page.on("pageerror", (e) => page.problems.push("pageerror: " + e.message));
  await page.goto(SITE, { waitUntil: "load" });
  await page.waitForTimeout(2500);
  if (arcs) {
    await page.locator("[aria-label^='Looks:']").first().click();
    await page.getByRole("button", { name: "arcs", exact: true }).click();
    await page.waitForTimeout(2500);
  }
  return { browser, page };
}

export const openLinks = async (page) => { await page.getByRole("button", { name: "Links", exact: true }).first().click(); await page.waitForTimeout(600); };
export const tab = async (page, name) => { await page.locator(".things-tabs button", { hasText: new RegExp("^" + name + "$") }).click(); await page.waitForTimeout(800); };

// press the row with this title, paging if needed
export async function clickRow(page, title) {
  let row = page.locator(".link-row", { hasText: title });
  for (let n = 2; !(await row.count()) && n < 12; n++) {
    const next = page.locator(".things-pages button", { hasText: new RegExp("^" + n + "$") });
    if (!(await next.count())) break;
    await next.click(); await page.waitForTimeout(300);
  }
  if (!(await row.count())) throw new Error("no row: " + title);
  await row.first().click();
  await page.waitForTimeout(1500);
}

// the year view's boxes: [{ title, shape, frame, x, y, w, h }]
export const boxes = (page) => page.evaluate(() => [...document.querySelectorAll(".ys-year .yui-screen")].map((s) => {
  const r = s.getBoundingClientRect();
  return { title: s.querySelector("iframe")?.title ?? s.querySelector(".ys-card .t")?.textContent ?? "", shape: s.dataset.shape, frame: s.querySelector("iframe")?.src ?? null, sound: s.querySelector(".ys-snd").getAttribute("aria-pressed") === "true", x: r.x, y: r.y, w: r.width, h: r.height };
}));
