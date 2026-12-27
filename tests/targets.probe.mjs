// Dev-only probe, not loaded by the site and not part of the node test gate: needs a browser.
// Run: node tests/targets.probe.mjs <base-url> [shape ...]   with puppeteer-core and Chrome available
//   (PUPPETEER_CORE=<path to puppeteer-core's index.js>, CHROME=<Chrome executable>); serve the repo root with any static server.
// Intent: the captain's answer on FEGI-153 (small ring targets first, hover lights what the press will take).
// Drives the real page: for each point on a grid, a synthetic pointermove (the page's own hover), then pointerdown and pointerup
// in the same task, so the scene cannot turn between them. Reads what hover lit (state.hovered, the cursor) and what the press did
// (a year-press event, or state.current changing). Hover and press must name the same thing.
const puppeteer = (await import(process.env.PUPPETEER_CORE ?? "puppeteer-core")).default;
const [base, ...shapes] = process.argv.slice(2);
const browser = await puppeteer.launch({ pipe: true, executablePath: process.env.CHROME, headless: "new", protocolTimeout: 900000, args: ["--enable-gpu", "--ignore-gpu-blocklist", "--use-angle=metal"] });
const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 720 });
let bad = 0;
for (const shape of shapes.length ? shapes : ["wire", "fractal", "cloud"]) {
  await page.goto(`${base}/index.html`, { waitUntil: "networkidle2" });
  await new Promise((r) => setTimeout(r, 3500));
  // the look picker is the only way to a shape: the address no longer asks for one
  await page.evaluate((name) => [...document.querySelectorAll(".looks button, .looks-dots button")].find((b) => (b.title || b.getAttribute("aria-label") || b.textContent).trim() === name).click(), shape);
  await new Promise((r) => setTimeout(r, 2500));
  const r = await page.evaluate(async () => {
    const { state } = await import("./js/state.js");
    const { goHome } = await import("./js/panel.js");
    const wait = (ms) => new Promise((res) => setTimeout(res, ms));
    document.querySelector("main").hidden = true;
    let year = null;
    addEventListener("year-press", (e) => { year = e.detail; });
    const fire = (type, x, y) => document.body.dispatchEvent(new PointerEvent(type, { clientX: x, clientY: y, pointerId: 7, isPrimary: true, pointerType: "mouse", bubbles: true }));
    const out = { samples: 0, hoverYear: 0, hoverSection: 0, hoverNone: 0, mismatches: [] };
    for (let y = 130; y < 690; y += 20) for (let x = 140; x < 1240; x += 20) {
      goHome(); await wait(30);
      year = null;
      fire("pointermove", x, y);
      const lit = state.hovered, cursor = document.body.style.cursor;
      const before = state.current;
      fire("pointerdown", x, y); fire("pointerup", x, y);
      await wait(40);
      out.samples++;
      const kind = cursor !== "pointer" ? "none" : lit ? "section" : "year";
      out["hover" + kind[0].toUpperCase() + kind.slice(1)]++;
      const note = (why) => out.mismatches.length < 12 && out.mismatches.push([x, y, kind, why]);
      if (kind === "year" && !year) note("lit a year, press made no year-press");
      if (kind === "section" && year) note("lit a section, press took a year");
      if (kind === "none" && year) note("lit nothing, press took a year");
      if (kind === "section" && lit !== before && state.current !== lit) note("lit a section, press did not open it");
    }
    return out;
  });
  console.log(shape, JSON.stringify(r));
  bad += r.mismatches.length;
}
await browser.close();
process.exit(bad ? 1 : 0);
