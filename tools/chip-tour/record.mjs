// Record tools/chip-tour/tour.html frame by frame into an MP4 (ffmpeg reads PNGs on stdin).
// Needs puppeteer-core and ffmpeg. Serve the site root (python3 -m http.server 8765), then:
//   node record.mjs http://localhost:8765/tools/chip-tour/tour.html projects/beyond-tinygpu/chip-tour-ball.mp4
// Set CHROME to a Chrome binary if the default path is not there. About 7 minutes on an M-series Mac.
import puppeteer from "puppeteer-core";
import { spawn } from "node:child_process";
const [url, out] = process.argv.slice(2);
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME ?? process.env.HOME + "/Library/Caches/ms-playwright/chromium-1223/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing",
  headless: "new", args: ["--enable-gpu", "--ignore-gpu-blocklist", "--use-angle=metal"] });
const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 720, deviceScaleFactor: 1.5 });
page.on("pageerror", (e) => console.error("page:", e.message));
await page.goto(url, { waitUntil: "networkidle0" });
await page.waitForFunction(() => window.tour, { timeout: 120000 });
await page.evaluate(() => document.fonts.ready);
const { frames, FPS } = await page.evaluate(() => window.tour);
const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "png", "-i", "-",
  "-c:v", "libx264", "-preset", "slow", "-crf", "24", "-pix_fmt", "yuv420p", "-movflags", "+faststart", out], { stdio: ["pipe", "inherit", "inherit"] });
const t0 = Date.now();
for (let n = 0; n < frames; n++) {
  await page.evaluate((n) => window.frameAt(n), n);
  const png = await page.screenshot({ type: "png" });
  if (!ff.stdin.write(png)) await new Promise((r) => ff.stdin.once("drain", r));
  if (n % 150 === 0) console.log(`frame ${n} / ${frames}, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}
// the poster: a frame from the playback
ff.stdin.end();
await new Promise((r) => ff.on("close", r));
await browser.close();
console.log("done", out);
