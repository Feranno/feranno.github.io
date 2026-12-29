// Dev-only probe, not part of the node test gate: needs Chrome and a static server on the repo root.
// Run: node tests/montage.probe.mjs <base-url>   (PUPPETEER_CORE=<puppeteer-core entry>, CHROME=<Chrome executable>)
// Intent: the captain's montage redo (FEGI-370). Plays the montage at 1440x900 and prints, for each press, the element under the pretend cursor
// and the page the copy shows. Passes when no press missed its control (data-misses 0) and the copy visited the project page, Imagination and Lists.
const puppeteer = (await import(process.env.PUPPETEER_CORE ?? "puppeteer-core")).default;
const [base] = process.argv.slice(2);
const browser = await puppeteer.launch({ pipe: true, executablePath: process.env.CHROME, headless: "new", args: ["--mute-audio", "--no-first-run"] });
await browser.newPage();
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto(base + "/index.html", { waitUntil: "load" });
await new Promise((r) => setTimeout(r, 3000));
await page.click(".montage-entry");
const seen = new Set(), presses = [];
let was = false;
for (const t0 = Date.now(); Date.now() - t0 < 30000;) {
  const s = await page.evaluate(() => {
    const f = document.querySelector(".montage-copy"), c = document.querySelector(".montage-cursor");
    const d = f?.contentDocument; if (!d || !c) return null;
    const dlg = [...d.querySelectorAll("dialog[open] iframe")][0];
    return { press: c.classList.contains("press"), path: d.defaultView.location.pathname, inner: dlg?.contentDocument?.defaultView.location.pathname ?? null };
  }).catch(() => null);
  if (s) { seen.add(s.path); if (s.inner) seen.add(s.inner); if (s.press && !was) presses.push(`${((Date.now() - t0) / 1000).toFixed(1)}s ${s.inner ?? s.path}`); was = s.press; }
  await new Promise((r) => setTimeout(r, 60));
}
const misses = await page.evaluate(() => Number(document.querySelector(".montage")?.dataset.misses ?? 0));
console.log(presses.join("\n"));
const ok = (name, v) => console.log(`${v ? "pass" : "FAIL"}  ${name}`);
ok("no press missed its control", misses === 0);
ok("the project page, Imagination and Lists were shown", ["/projects/beyond-tinygpu/", "/imagination/", "/lists/index.html"].every((p) => seen.has(p)));
await browser.close();
