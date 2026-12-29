// Dev-only probe, not loaded by the site and not part of the node test gate: needs a browser and the network (the video is live).
// Run: node tests/montage.probe.mjs <base-url> [evidence-folder]   (PUPPETEER_CORE=<puppeteer-core module path or name>, CHROME=<Chrome executable>;
//   serve the repo root with any static server)
// Intent: the captain's montage remake (FEGI-356), in the guided tour's order: nothing opens by itself, a press on the Play entry starts the
// montage, the copy goes forward through Projects, Links (desktop only), one kept color, the lookup and the Conan screen's enlarge, sound
// and close, then Thoughts and Fiction, and the cursor rests 0.4 to 0.5 s before each press. Runs on a desktop window and on a phone.
const puppeteer = (await import(process.env.PUPPETEER_CORE ?? "puppeteer-core")).default;
const [base, out = "."] = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const got = new Map();
const { createServer } = await import("node:http");
createServer((req, res) => { let b = ""; req.on("data", (c) => (b += c)); req.on("end", () => { try { got.set(req.url.slice(1), JSON.parse(b)); } catch (e) { console.log("info  collector could not read a post:", e.message, b.length); } res.end(); }); }).listen(8899);
const launch = () => puppeteer.launch({ pipe: true, executablePath: process.env.CHROME, headless: "new", args: ["--mute-audio", "--no-first-run"] });
let bad = 0;
const check = (name, ok, detail = "") => { if (!ok) bad++; console.log(`${ok ? "pass" : "FAIL"}  ${name}${detail ? "  " + detail : ""}`); };

async function run(label, { viewport, phone, bridge = false }) {
  const browser = await launch();   // a browser per run: a page opened after another closed can come up with a stale main frame
  await browser.newPage();   // headless Chrome quits when its last page closes
  const expectSections = phone ? ["projects", "thoughts", "anime"] : ["projects", "links", "thoughts", "anime"];
  let page = await browser.newPage();
  await page.setViewport(phone ? { ...viewport, hasTouch: true, isMobile: true } : viewport);
  await page.evaluateOnNewDocument(() => {
    window.__yt = []; window.__claims = [];
    addEventListener("sound-claim", (e) => window.__claims.push(e.detail));
    addEventListener("message", (e) => { if (e.origin === "https://www.youtube.com") try { window.__yt.push(JSON.parse(e.data)); } catch {} });
  });
  page.on("framenavigated", (f) => { if (f === page.mainFrame()) console.log(`info  ${label}: main frame at ${f.url()}`); });
  await page.goto(base + "/index.html", { waitUntil: "load" });
  await sleep(4000);
  // mobile emulation can swap the page's main frame once after the load; a lookup against the stale frame is retried
  const again = async (f) => { for (let k = 0; ; k++) try { return await f(); } catch (e) { if (k > 4) throw e; await sleep(1000); } };
  check(`${label}: nothing opens by itself`, !(await again(() => page.$(".montage"))));
  const entry = await again(() => page.$(".montage-entry"));
  check(`${label}: the Play entry is visible`, Boolean(entry) && await entry.isVisible());
  if (phone) await entry.tap(); else await entry.click();
  // The samples are taken inside the page every 100 ms and read back once at the end: a puppeteer call per sample loses the page
  // whenever Chrome swaps the main frame, and a swap in the middle of the run then costs the whole run.
  await page.evaluate((bridge, label) => {
    const t0 = performance.now(), log = (window.__log = []);
    const sample = () => {
      const d = document.querySelector(".montage-copy")?.contentDocument;
      if (!d) return null;
      const chosen = d.querySelector(".yui-screen.chosen");
      const pressed = (t) => [...d.querySelectorAll("#read-links button")].some((b) => b.textContent.trim() === t && b.getAttribute("aria-pressed") === "true");
      const card = d.querySelector("#read-anime a.card");
      return {
        path: d.defaultView.location.pathname,
        year: pressed("2017"), page2: pressed("2"),
        screens: [...d.querySelectorAll(".yui-screen")].filter((x) => !x.hidden && x.getBoundingClientRect().width > 0).length,
        claims: window.__claims.slice(),
        cardShown: Boolean(card) && card.getBoundingClientRect().width > 0 && d.querySelector("#read-anime button[aria-pressed=true]")?.textContent.trim() === "2026",
        section: new URLSearchParams(d.defaultView.location.search).get("open"),
        palette: d.querySelector("#palette-current")?.textContent ?? null,
        lookup: Boolean(d.querySelector(".keys-palette[open]")),
        typed: d.querySelector(".keys-palette input")?.value ?? "",
        panel: Boolean(d.querySelector("#looks-panel:not([hidden])")) && d.querySelector("#looks-toggle")?.getAttribute("aria-expanded") === "true",
        screen: chosen && !chosen.hidden && chosen.getBoundingClientRect().width > 0,
        big: chosen?.classList.contains("big") ?? false,
        sound: chosen?.querySelector(".ys-snd")?.getAttribute("aria-pressed") === "true",
        cursor: document.querySelector(".montage-cursor")?.style.transform ?? "",
        press: document.querySelector(".montage-cursor")?.classList.contains("press") ?? false,
      };
    };
    window.__timer = setInterval(() => {
      let s;
      try { s = sample(); } catch (e) { window.__err = String(e); return; }
      if (!s) return;
      log.push({ t: (performance.now() - t0) / 1000, ...s });
      if (bridge && s.sound && !log.bridged) { log.bridged = log.length; dispatchEvent(new CustomEvent("sound-claim", { detail: "music" })); }
    }, 100);
    // handed over by the page itself at the end: the page's own request needs no puppeteer handle, which Chrome can swap mid-run
    setTimeout(() => { clearInterval(window.__timer); fetch(`http://localhost:8899/${label}`, { method: "POST", mode: "no-cors", body: JSON.stringify({ log, bridged: log.bridged, err: window.__err }) }); }, 45000);
  }, bridge, label);
  let log = [];
  for (let k = 0; k < 160 && !got.has(label); k++) await sleep(500);
  if (got.has(label)) { const r = got.get(label); log = r.log; log.bridged = r.bridged; if (r.err) log.errs = r.err; got.delete(label); }
  await import("node:fs").then((fs) => fs.writeFileSync(`${out}/${label}-samples.json`, JSON.stringify(log)));
  console.log(`info  ${label}: ${log.length} samples`);
  if (log.errs) console.log(`info  ${label}: a sample failed once: ${log.errs}`);
  const first = (f) => log.find(f)?.t ?? null;
  const sections = [];
  for (const s of log) if (s.section && sections.at(-1) !== s.section) sections.push(s.section);
  check(`${label}: sections open in the tour's order (projects, links on desktop, thoughts, anime = Fiction) and none is revisited`, JSON.stringify(sections.filter((s) => ["projects", "links", "thoughts", "anime"].includes(s))) === JSON.stringify(expectSections) && new Set(sections).size === sections.length, JSON.stringify(sections));
  const palettes = [];
  for (const s of log) if (s.palette && palettes.at(-1) !== s.palette) palettes.push(s.palette);
  check(`${label}: one color change, kept to the end`, palettes.length === 2 && log.at(-1).palette === "forest", JSON.stringify(palettes));
  const opened = first((s) => s.panel), closed = log.find((s) => s.t > (opened ?? 1e9) && !s.panel)?.t;
  check(`${label}: the looks panel opens and then closes`, opened != null && closed != null, `open ${opened}, closed ${closed}`);
  check(`${label}: the lookup opens, types conan and closes by choosing a result`, log.some((s) => s.typed === "conan") && first((s) => s.lookup) != null && log.some((s) => s.screen), `lookup at ${first((s) => s.lookup)}`);
  const soundT = first((s) => s.sound), goneT = log.find((s) => s.t > (soundT ?? 1e9) && !s.screen)?.t, thoughtsT = first((s) => s.section === "thoughts");
  check(`${label}: the Conan screen is enlarged, then its sound is on, then it is closed before Thoughts`, first((s) => s.big) != null && soundT > first((s) => s.big) && goneT != null && goneT < thoughtsT, `big ${first((s) => s.big)} sound ${soundT} gone ${goneT} thoughts ${thoughtsT}`);
  if (!phone) {
    // the 2017 tab itself shows the year's screens, so the opened link adds to them and the close-all button removes every screen
    const yr = first((s) => s.year), p2 = first((s) => s.page2), lookupT = first((s) => s.panel);
    const peak = log.filter((s) => s.t > (p2 ?? 1e9) && s.t < (lookupT ?? 0)).map((s) => s.screens);
    const closedAll = log.find((s) => s.t > (p2 ?? 1e9) && s.screens === 0)?.t;
    check(`${label}: Links beats in order: 2017, then page 2, then the screens are closed, all before the looks panel`, yr < p2 && closedAll > p2 && closedAll < lookupT && Math.max(...peak) > 0, `2017 ${yr}, page 2 ${p2}, screens most ${Math.max(...peak)}, all closed ${closedAll}, panel ${lookupT}`);
  }
  const last = log.at(-1);
  check(`${label}: the copy never leaves the home page, and the montage ends on Fiction's 2026 tab with the Imagination card showing`, new Set(log.map((s) => s.path)).size === 1 && last.section === "anime" && last.cardShown, `paths ${[...new Set(log.map((s) => s.path))]}, last section ${last.section}, card shown ${last.cardShown}`);
  if (bridge) {
    const i = log.bridged, before = log[i - 1]?.claims ?? [], after = log.at(-1).claims;
    const offT = log.find((s, k) => k >= i && !s.sound)?.t;
    check(`${label}: the copy's sound press reaches the page as "montage-copy", and a page music claim turns the copy's sound off without an echo`, before.includes("montage-copy") && offT != null && after.filter((c) => c === "music").length === 1 && !after.includes("montage-music"), `claims before ${JSON.stringify(before)}, after ${JSON.stringify(after)}, sound off at ${offT}`);
  }
  const ytMuted = await page.evaluate(() => window.__yt.filter((m) => m.event === "infoDelivery" && m.info && "muted" in m.info).map((m) => m.info.muted)).catch(() => []);
  console.log(`info  ${label}: lower player muted reports ${JSON.stringify(ytMuted.slice(-3))}`);
  // press times: the cursor rests before each press
  const presses = [];
  for (const s of log) if (s.press && !presses.at(-1)?.open) presses.push({ t: s.t, open: true }); else if (!s.press && presses.at(-1)?.open) presses.at(-1).open = false;
  const rests = presses.map((p) => { let k = log.findIndex((s) => s.t === p.t); const at = log[k].cursor; while (k > 0 && log[k - 1].cursor === at) k--; return +(p.t - log[k].t).toFixed(2); });
  console.log(`info  ${label}: presses at ${presses.map((p) => p.t.toFixed(1)).join(", ")}; cursor still before each press for ${rests.join(", ")} s`);
  check(`${label}: the cursor is still 0.3 to 0.7 s before each press (100 ms sampling)`, rests.length >= (phone ? 10 : 14) && rests.every((r) => r >= 0.3 && r <= 0.7), JSON.stringify(rests));
  await page.screenshot({ path: `${out}/${label}-end.png` }).catch(() => {});
  await browser.close().catch(() => {});
  return log;
}

// A run that loses most of its samples to a swapped frame or a closed target says nothing about the montage, so it is tried again (up to 3 times)
for (const [label, opts] of [["desktop", { viewport: { width: 1440, height: 900 }, phone: false }], ["phone", { viewport: { width: 390, height: 844 }, phone: true }], ["desktop-sound-slot", { viewport: { width: 1440, height: 900 }, phone: false, bridge: true }]]) {
  if (process.env.ONLY && process.env.ONLY !== label) continue;
  for (let attempt = 1; attempt <= 3; attempt++) {
    const before = bad, log = await run(label, opts);
    if (log.length >= 250 || attempt === 3) break;
    console.log(`info  ${label}: only ${log.length} samples (harness lost the page); trying again`);
    bad = before;
  }
}
if (!process.env.KEEP) setTimeout(() => process.exit(bad ? 1 : 0), 0);
console.log(bad ? `${bad} FAILED` : "all passed");
process.exit(bad ? 1 : 0);
