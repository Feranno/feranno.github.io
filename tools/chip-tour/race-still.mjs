// Saves slide 1 of the GPU card (the finished ball on both designs, js/fpcompare.js renderRace) as the card's image.
//   node race-still.mjs http://localhost:8770/ projects/beyond-tinygpu/ball-race.png
// Needs puppeteer-core; CHROME overrides the browser path.
import { writeFileSync } from "node:fs";
import puppeteer from "puppeteer-core";
const [url, out] = process.argv.slice(2);
const CHROME = process.env.CHROME ?? process.env.HOME + "/Library/Caches/ms-playwright/chromium-1223/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing";
const browser = await puppeteer.launch({ executablePath: CHROME, headless: "new" });
const page = await browser.newPage();
await page.goto(url, { waitUntil: "networkidle0" });
const data = await page.evaluate(async () => {
  const { renderRace } = await import("/js/fpcompare.js");
  await document.fonts.ready;
  const blobUrl = await renderRace(["projects/beyond-tinygpu/floorplan-block-tiny.json", "projects/beyond-tinygpu/floorplan-block-warps.json"]);
  const buf = await (await fetch(blobUrl)).arrayBuffer();
  return Array.from(new Uint8Array(buf));
});
writeFileSync(out, Buffer.from(data));
await browser.close();
