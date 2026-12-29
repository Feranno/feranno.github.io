// Dev-only probe, not loaded by the site and not part of the node test gate: needs a browser and the network (the video is live).
// Run: node tests/montage.probe.mjs <base-url> [evidence-folder]   (PUPPETEER_CORE=<puppeteer-core index.js>, CHROME=<Chrome executable>;
//   serve the repo root with any static server)
// Intent: FEGI-310's scenarios, from the plan the captain approved (FEGI-309): the desktop montage and its isolation, stop/skip/replay,
// phone and reduced motion, and the live video with the site's one-sound and M rules.
const puppeteer = (await import(process.env.PUPPETEER_CORE ?? "puppeteer-core")).default;
const [base, out = "."] = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await puppeteer.launch({ pipe: true, executablePath: process.env.CHROME, headless: "new", args: ["--mute-audio", "--use-angle=metal", "--ignore-gpu-blocklist", "--no-first-run"] });
// BLOCK=<n> runs one block of this file in its own browser, so a run can be split and a block retried (a long run on a shared machine can lose its browser)
const want = (n) => !process.env.BLOCK || Number(process.env.BLOCK) === n;
await browser.newPage();   // headless Chrome quits when its last page closes, so one blank page stays open between the probe's own pages
let bad = 0;
const check = (name, ok, detail = "") => { if (!ok) bad++; console.log(`${ok ? "pass" : "FAIL"}  ${name}${detail ? "  " + detail : ""}`); };

async function open(opts = {}, url = base + "/index.html") {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, ...opts.viewport });
  if (opts.reduced) await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  if (opts.slowScene) {   // a slow first visit: the copy's lazily loaded scene module arrives late
    await page.setRequestInterception(true);
    page.on("request", (rq) => (rq.url().includes("/js/scene.js") ? setTimeout(() => rq.continue(), opts.slowScene) : rq.continue()));
  }
  await page.evaluateOnNewDocument(() => {
    window.__claims = []; window.__yt = [];
    addEventListener("sound-claim", (e) => window.__claims.push(e.detail));
    addEventListener("message", (e) => { if (e.origin === "https://www.youtube.com") try { window.__yt.push(JSON.parse(e.data)); } catch {} });
  });
  await page.goto(url, { waitUntil: "domcontentloaded" });
  return page;
}
const storage = (page) => page.evaluate(() => JSON.stringify([Object.entries(localStorage), Object.entries(sessionStorage).filter(([k]) => k !== "montage-seen")]));
const has = (page, sel) => page.evaluate((s) => Boolean(document.querySelector(s)), sel);
const rect = (page, sel) => page.evaluate((s) => { const r = document.querySelector(s)?.getBoundingClientRect(); return r && { x: r.x, y: r.y, w: r.width, h: r.height }; }, sel);
const copyText = (page, sel) => page.evaluate((s) => document.querySelector(".montage-copy")?.contentDocument?.querySelector(s)?.textContent.trim() ?? null, sel);
const ytState = (page) => page.evaluate(() => { const l = window.__yt.filter((m) => m.event === "infoDelivery" && m.info).map((m) => m.info); const last = (k) => [...l].reverse().find((i) => k in i)?.[k]; return { state: last("playerState"), muted: last("muted"), errors: window.__yt.filter((m) => m.event === "onError").length }; });

// ---- desktop: the opening, the shots, isolation
if (want(1)) {
  const page = await open();
  const before = await storage(page);
  const hlen = await page.evaluate(() => history.length);
  const real = await page.evaluate(() => [location.href, document.querySelector("#palette-current").textContent, document.documentElement.dataset.theme ?? ""].join("|"));
  await sleep(900);
  const early = await page.evaluate(() => { const m = document.querySelector(".montage-marquee"); return m && m.getBoundingClientRect().width; });
  check("desktop: the drag starts after the wait (marquee growing at 0.9 s)", early > 0 && early < 576, `width ${early}`);
  await sleep(1600);
  const r = await rect(page, ".montage-frame");
  check("desktop: panel 16:9, at least 512 wide (it shrinks to clear the header's section nav), in the left column", r && r.w >= 512 && r.w <= 578 && Math.abs(r.w / r.h - 16 / 9) < 0.02 && r.x + r.w < 720, JSON.stringify(r));
  const v = await rect(page, ".montage-video");
  check("desktop: the video is visible under the panel, at least 200 px each way, not covered", v && v.w >= 356 && v.h >= 200 && v.y >= r.y + r.h, JSON.stringify(v));
  await page.screenshot({ path: `${out}/desktop-panel-drawn.png` });
  const clearOfHeader = (rects) => rects.header && rects.bar && rects.frame && rects.header.bottom <= rects.bar.top && rects.header.bottom <= rects.frame.top;
  const headerRects = (pg) => pg.evaluate(() => { const g = (q) => { const r = document.querySelector(q)?.getBoundingClientRect(); return r && { top: r.top, bottom: r.bottom }; }; return { header: g("header"), bar: g(".montage-bar"), frame: g(".montage-frame") }; });
  check("desktop 1440x900: the controls and the panel start below the header and its section nav", clearOfHeader(await headerRects(page)), JSON.stringify(await headerRects(page)));
  const openingPalette = await page.evaluate(() => document.querySelector(".montage-copy").contentDocument.querySelector("#palette-current").textContent);
  const seen = [];
  const inCopy = (body) => `(() => { const d = document.querySelector(".montage-copy")?.contentDocument; return d ? (${body})(d) : null; })()`;
  // the site opens on About with every shell peeled: the draw shot must bring the sphere back before the section shot's press at 5.4 s
  const atHome = await page.waitForFunction(`(() => { const d = document.querySelector(".montage-copy")?.contentDocument; return d && d.body.classList.contains("sphere-landing") && !d.body.classList.contains("peel-empty"); })()`, { timeout: 2300, polling: 50 }).then(() => true, () => false);
  check("draw shot: the copy is at Home with the sphere back (not peeled away) before the first section press", atHome);
  const probes = [
    ["About opened by pressing the outer shell", inCopy(`(d) => !d.body.classList.contains("sphere-landing") && d.querySelector(".names-sub [aria-current]")?.textContent.trim() === "About"`)],
    ["back at the sphere after a press outside it", inCopy(`(d) => d.body.classList.contains("sphere-landing")`)],
    ["Projects opened by pressing its shell", inCopy(`(d) => !d.body.classList.contains("sphere-landing") && d.querySelector(".names-sub [aria-current]")?.textContent.trim() === "Projects"`)],
    ["project card detail opened", inCopy(`(d) => d.querySelector("#popup")?.open === true`)],
    ["dust skin picked", inCopy(`(d) => d.querySelector('button[data-look="dust"]')?.matches('[aria-pressed="true"], [aria-current]')`)],
    ["a palette other than the opening one picked", inCopy(`(d) => d.querySelector("#palette-current")?.textContent !== ${JSON.stringify(openingPalette)}`)],
    ["cloud skin picked", inCopy(`(d) => d.querySelector('button[data-look="cloud"]')?.matches('[aria-pressed="true"], [aria-current]')`)],
    ["2020 chosen", inCopy(`(d) => [...d.querySelectorAll(".things-tabs button")].some((b) => b.getAttribute("aria-pressed") === "true" && b.textContent.trim() === "2020")`)],
    ["lookup typed", inCopy(`(d) => d.querySelector(".keys-palette input")?.value === "conan"`)],
  ];
  for (const [name, expr] of probes) {
    const ok = await page.waitForFunction(expr, { timeout: 25000, polling: 100 }).then(() => true, () => false);
    seen.push([name, ok]);
    await page.screenshot({ path: `${out}/desktop-shot-${seen.length}.png` });
  }
  check("shots: section, return, level, card, skin, palette, year and lookup each happened in the copy, in order", seen.every(([, g]) => g), JSON.stringify(seen));
  await page.waitForFunction(() => document.querySelector(".montage-cursor")?.hidden, { timeout: 15000 }).catch(() => {});
  check("finished: the montage stays with its controls, the cursor is gone", (await has(page, ".montage .m-replay")) && await page.evaluate(() => document.querySelector(".montage-cursor").hidden));
  check("isolation: storage unchanged by the copy's clicks", (await storage(page)) === before, before.slice(0, 120));
  check("isolation: the tab's history is as long as before, so Back is the visitor's own", (await page.evaluate(() => history.length)) === hlen, `${hlen}`);
  const gone = await page.waitForFunction(() => document.querySelector(".montage-copy").contentDocument.querySelectorAll(".yui-screens iframe").length === 0, { timeout: 8000 }).then(() => true, () => false);
  check("finished: the copy's looping year videos are gone", gone);
  check("isolation: the real page is as it was", (await page.evaluate(() => [location.href, document.querySelector("#palette-current").textContent, document.documentElement.dataset.theme ?? ""].join("|"))) === real);
  await page.reload({ waitUntil: "domcontentloaded" }); await sleep(1500);
  check("reload in the same visit: no automatic restart, the replay entry shows", !(await has(page, ".montage")) && await page.evaluate(() => !document.querySelector(".montage-entry").hidden));
  await page.close();
}

// ---- stop, skip, replay, keyboard
if (want(2)) {
  const page = await open();
  await sleep(3200);
  await page.keyboard.press("Tab"); await sleep(100);
  check("keyboard: the first Tab does not stop the montage and lands on its first control", (await has(page, ".montage")) && await page.evaluate(() => document.activeElement.classList.contains("m-pause")));
  const names = await page.$$eval(".montage-btn", (b) => b.map((x) => x.getAttribute("aria-label")));
  check("every control has an accessible name", names.length === 4 && names.every(Boolean), names.join(","));
  await page.keyboard.press("Enter"); await sleep(200);
  const pausedAt = await page.evaluate(() => document.querySelector(".m-pause").getAttribute("aria-pressed"));
  check("keyboard: Enter on pause pauses", pausedAt === "true");
  await page.keyboard.press("Enter"); await sleep(200);
  await page.keyboard.press("Escape"); await sleep(200);
  check("keyboard: Esc on a control skips; focus lands on the replay entry", !(await has(page, ".montage")) && await page.evaluate(() => document.activeElement.classList.contains("montage-entry")));
  await page.keyboard.press("Enter"); await sleep(600);
  check("replay (keyboard): the montage comes back from the start", await has(page, ".montage"));
  await page.evaluate(() => { document.activeElement?.blur(); });
  await page.click("#looks-toggle"); await sleep(400);
  check("a real press on a page control stops it and the control acts on that same press", !(await has(page, ".montage")) && await page.evaluate(() => document.querySelector("#looks-toggle").getAttribute("aria-expanded") === "true" && !document.querySelector(".montage-entry").hidden));
  await page.click("#looks-toggle"); await sleep(300);
  await page.click(".montage-entry"); await sleep(2800);
  const wr = await rect(page, ".montage-frame");
  await page.mouse.move(wr.x + wr.w / 2, wr.y + wr.h / 2);
  await page.mouse.wheel({ deltaY: 200 }); await sleep(300);
  check("a wheel over the panel stops it", !(await has(page, ".montage")));
  await page.click(".montage-entry"); await sleep(600);
  await page.keyboard.press("ArrowDown"); await sleep(300);
  check("another key stops it", !(await has(page, ".montage")));
  await sleep(2500);
  check("no automatic restart during the visit", !(await has(page, ".montage")));
  await page.click(".montage-entry"); await sleep(2800);
  await page.evaluate(() => { window.__up = 0; addEventListener("pointerup", () => window.__up++); });
  const pr = await rect(page, ".montage-frame");
  await page.mouse.click(pr.x + pr.w / 2, pr.y + pr.h / 2); await sleep(300);
  check("a press on the panel only closes the montage: the page's own press handlers never see it", !(await has(page, ".montage")) && (await page.evaluate(() => window.__up)) === 0);
  await page.close();
}

// ---- the video, live: muted start, sound, competing source, M, stop
if (want(3)) {
  const page = await open();
  await sleep(2600);
  await page.waitForFunction(() => window.__yt.some((m) => m.event === "onReady" || m.event === "infoDelivery"), { timeout: 20000 }).catch(() => {});
  await sleep(2500);
  let s = await ytState(page);
  console.log("player after load:", JSON.stringify(s));
  check("video: the live player answered and started muted", s.state !== undefined && s.muted === true && s.errors === 0, JSON.stringify(s));
  await page.screenshot({ path: `${out}/desktop-video-live.png` });
  await page.click(".m-sound"); await sleep(1500);
  s = await ytState(page);
  check("video: sound control unmutes and claims the site's sound slot", s.muted === false && (await page.evaluate(() => window.__claims.includes("montage"))), JSON.stringify(s));
  await page.evaluate(() => dispatchEvent(new CustomEvent("sound-claim", { detail: "music" }))); await sleep(1200);
  s = await ytState(page);
  check("video: another source taking the sound silences it", s.muted === true && (await page.evaluate(() => document.querySelector(".m-sound").getAttribute("aria-pressed"))) === "false", JSON.stringify(s));
  await page.keyboard.press("m"); await sleep(1200);
  s = await ytState(page);
  check("video: M does not revive a displaced source", s.muted === true, JSON.stringify(s));
  await page.click(".m-sound"); await sleep(1200);
  await page.keyboard.press("m"); await sleep(1200);
  s = await ytState(page);
  check("video: M mutes the audible player, and the montage keeps playing", s.muted === true && await has(page, ".montage"), JSON.stringify(s));
  await page.keyboard.press("m"); await sleep(1200);
  s = await ytState(page);
  check("video: M again brings it back", s.muted === false, JSON.stringify(s));
  await page.click(".m-skip"); await sleep(300);
  check("video: skip removes the player (nothing keeps playing) and focus goes to the replay entry", !(await has(page, ".montage-video")) && await page.evaluate(() => document.activeElement.classList.contains("montage-entry")));
  await page.close();
}

// ---- the video blocked: the montage stays usable and a link stands in
if (want(4)) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.evaluateOnNewDocument(() => { window.__claims = []; addEventListener("sound-claim", (e) => window.__claims.push(e.detail)); });
  await page.setRequestInterception(true);
  page.on("request", (r) => (/youtube\.com|ytimg|google/.test(new URL(r.url()).hostname) ? r.abort() : r.continue()).catch(() => {}));
  await page.goto(base + "/index.html", { waitUntil: "domcontentloaded" });
  await sleep(11500);
  const link = await page.evaluate(() => { const a = document.querySelector(".montage-link"); return a && { shown: !a.hidden, href: a.href, h: a.getBoundingClientRect().height }; });
  check("video blocked: a visible link to the video appears", link && link.shown && link.href.includes("nMouIB-L8Nc") && link.h >= 44, JSON.stringify(link));
  check("video blocked: the montage keeps playing and no sound is claimed", (await has(page, ".montage-frame.in")) && (await page.evaluate(() => window.__claims.length)) === 0);
  await page.screenshot({ path: `${out}/desktop-video-blocked.png` });
  await page.close();
}

// ---- short desktop windows: the panel clears the header (below it, or right of it) and the video stays inside the window
if (want(5)) for (const [vw, vh] of [[1280, 720], [1366, 650]]) {
  const page = await open({ viewport: { width: vw, height: vh } });
  await sleep(3200);
  const rr = await page.evaluate(() => { const g = (q) => { const r = document.querySelector(q)?.getBoundingClientRect(); return r && { left: r.left, right: r.right, top: r.top, bottom: r.bottom }; }; return { header: g("header"), bar: g(".montage-bar"), frame: g(".montage-frame"), video: g(".montage-video"), link: g(".montage-link") }; });
  const apart = (a, b) => a.bottom <= b.top || a.right <= b.left || b.right <= a.left;
  check(`desktop ${vw}x${vh}: the controls and the panel do not meet the header and its section nav, the video is inside the window`, rr.header && apart(rr.header, rr.bar) && apart(rr.header, rr.frame) && rr.video.bottom <= vh, JSON.stringify(rr));
  await page.close();
}

// ---- phone: touch, replay entry only
if (want(6)) {
  const page = await open({ viewport: { width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 } });
  await sleep(3000);
  check("phone: no drag, no player before the replay entry is tapped", !(await has(page, ".montage")));
  const e = await rect(page, ".montage-entry");
  check("phone: the replay entry is at least 44 px and has no box", e && e.w >= 44 && e.h >= 44 && await page.evaluate(() => { const c = getComputedStyle(document.querySelector(".montage-entry")); return c.backgroundColor === "rgba(0, 0, 0, 0)" && c.borderTopWidth === "0px"; }), JSON.stringify(e));
  check("phone: the replay entry is in the header row beside the music button", await page.evaluate(() => { const e = document.querySelector(".montage-entry"); return e.parentElement.classList.contains("looks-controls") && e.nextElementSibling?.id === "music" && e.getBoundingClientRect().top < 80; }));
  await page.screenshot({ path: `${out}/phone-entry.png` });
  await page.tap(".montage-entry"); await sleep(2500);
  const f = await rect(page, ".montage-frame"), vid = await rect(page, ".montage-video");
  check("phone: a tap opens a panel that fits the viewport, with the player under it", f && f.x >= 0 && f.x + f.w <= 390 && vid && vid.y + vid.h <= 844 && vid.w >= 200 && vid.h >= 200, JSON.stringify({ f, vid }));
  const targets = await page.$$eval(".montage-btn", (bs) => bs.map((b) => { const r = b.getBoundingClientRect(), c = getComputedStyle(b); return [r.width, r.height, c.backgroundColor, c.borderTopWidth]; }));
  check("phone: every control is at least 44 px and borderless with no fill", targets.length === 4 && targets.every(([w, h, bg, bw]) => w >= 44 && h >= 44 && bg === "rgba(0, 0, 0, 0)" && bw === "0px"), JSON.stringify(targets));
  check("phone: no sideways scroll", await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await page.screenshot({ path: `${out}/phone-panel.png` });
  // the phone copy opens like the desktop one (wire sphere, sphere navigation, a bottom section row), so the same presses play:
  // Home shows, About opens, Home returns, Projects opens, a project's detail opens
  const seq = await page.evaluate(() => new Promise((done) => {
    const log = [], t0 = Date.now();
    const iv = setInterval(() => {
      const d = document.querySelector(".montage-copy")?.contentDocument;
      if (d) {
        const cur = d.querySelector(".names-sub [aria-current]")?.textContent.trim(), landing = d.body.classList.contains("sphere-landing");
        const k = d.querySelector("#popup")?.open ? "popup" : landing ? "home" : cur === "About" ? "about" : cur === "Projects" ? "projects" : "";
        if (k && log[log.length - 1] !== k) log.push(k);
      }
      if (log.includes("popup") || Date.now() - t0 > 25000) { clearInterval(iv); done(log); }
    }, 50);
  }));
  const want = ["home", "about", "home", "projects", "popup"];   // the copy opens on About behind the peeled sphere, so About counts only after it has reached Home
  let at = 0; for (const k of seq) if (k === want[at]) at++;
  check("phone replay: Home shows, About opens, Home returns, Projects opens and a project's detail opens in the copy", at === want.length, JSON.stringify(seq));
  const cov = await page.evaluate(() => { const c = document.querySelector(".montage-cover"); return c && [getComputedStyle(c).display, getComputedStyle(c).backgroundColor !== "rgba(0, 0, 0, 0)"]; });
  check("phone: a cover in the page's colour hides the reading text behind the panel", cov && cov[0] === "block" && cov[1], JSON.stringify(cov));
  const href = await page.evaluate(() => location.href);
  const mu = await page.evaluate(() => { const r = document.querySelector("#music").getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
  await page.touchscreen.tap(mu[0], mu[1]); await sleep(400);
  check("phone: a tap on the cover over the music button only closes the montage; the music does not start", !(await has(page, ".montage")) && (await page.evaluate(() => location.href)) === href && (await page.evaluate(() => document.querySelector("#music").getAttribute("aria-pressed"))) === "false");
  await page.tap(".montage-entry"); await sleep(2500);
  const slip = await page.touchscreen.touchStart(mu[0], mu[1]);
  await slip.move(mu[0] + 5, mu[1] + 4); await slip.end(); await sleep(400);   // Chrome sends no touchmove inside a tap's slop, so this pins the outcome, not the listener
  check("phone: a tap that slips a few pixels over the music button still only closes the montage", !(await has(page, ".montage")) && (await page.evaluate(() => document.querySelector("#music").getAttribute("aria-pressed"))) === "false");
  await page.tap(".montage-entry"); await sleep(2500);
  await page.mouse.wheel({ deltaY: 300 }); await sleep(400);
  check("phone: a wheel on the cover stops the montage", !(await has(page, ".montage")));
  await page.tap(".montage-entry"); await sleep(2500);
  const sw = await page.touchscreen.touchStart(195, 400);
  await sw.move(195, 300); await sw.end(); await sleep(400);
  check("phone: a swipe that starts on the cover stops the montage", !(await has(page, ".montage")));
  await page.evaluate(() => document.querySelector(".m-skip")?.click());   // a failed check above leaves it up
  await page.tap(".montage-entry"); await sleep(2500);
  await sleep(8000);
  await page.screenshot({ path: `${out}/phone-shot.png` });
  await page.tap(".m-skip"); await sleep(300);
  check("phone: skip by touch closes it and the entry returns", !(await has(page, ".montage")) && await page.evaluate(() => !document.querySelector(".montage-entry").hidden));
  await page.close();
}

// ---- phone replay, year shot: the cursor stays inside the panel through the shots and 2020 gets chosen, on a tall and a short phone
if (want(7)) for (const [vw, vh] of [[390, 844], [375, 667]].filter((_, i) => !process.env.VP || Number(process.env.VP) === i)) {
  const page = await open({ viewport: { width: vw, height: vh, deviceScaleFactor: 1, isMobile: true, hasTouch: true } });
  await sleep(3000);
  await page.tap(".montage-entry");
  const res = await page.evaluate(() => new Promise((done) => {
    const t0 = Date.now();
    let outside = 0, year = false, samples = 0;
    const iv = setInterval(() => {
      const f = document.querySelector(".montage-frame")?.getBoundingClientRect(), c = document.querySelector(".montage-cursor");
      const d = document.querySelector(".montage-copy")?.contentDocument;
      if (f && c && !c.hidden) {
        const k = c.getBoundingClientRect(), x = k.left, y = k.top;
        samples++;
        if (x < f.left - 1 || x > f.right + 1 || y < f.top - 1 || y > f.bottom + 1) outside++;
      }
      if ([...(d?.querySelectorAll(".things-tabs button") ?? [])].some((b) => b.getAttribute("aria-pressed") === "true" && b.textContent.trim() === "2020")) year = true;
      if (Date.now() - t0 > 33000) { clearInterval(iv); done({ outside, year, samples }); }
    }, 100);
  }));
  check(`phone ${vw}x${vh} replay: the cursor stays inside the panel through the shots and 2020 is chosen`, res.samples > 100 && res.outside === 0 && res.year, JSON.stringify(res));
  await page.close();
}

// ---- a slow first visit: the shots wait for the copy's sphere, so the section shot still goes Home, then opens About
if (want(8)) {
  const page = await open({ slowScene: 4000 });
  await page.evaluate(() => {
    window.__log = [];
    setInterval(() => {
      const d = document.querySelector(".montage-copy")?.contentDocument;
      if (!d) return;
      const landing = d.body.classList.contains("sphere-landing"), cur = d.querySelector(".names-sub [aria-current]")?.textContent.trim();
      const k = landing ? "home" : cur === "About" ? "about" : "";
      if (k && window.__log[window.__log.length - 1] !== k) window.__log.push(k);
    }, 50);
  });
  await sleep(26000);
  const log = await page.evaluate(() => window.__log);
  check("slow scene: About appears twice: the site's own opening, then the press after the copy went Home", log.filter((k) => k === "about").length >= 2, JSON.stringify(log));
  await page.close();
}

// ---- a narrow desktop window (641 to 800 px) autoplays and gets the same cover
if (want(9)) {
  const page = await open({ viewport: { width: 700, height: 900 } });
  await sleep(3500);
  const c = await page.evaluate(() => { const e = document.querySelector(".montage-cover"); return e && getComputedStyle(e).display; });
  check("narrow window: the montage plays and the cover is up", (await has(page, ".montage-frame.in")) && c === "block");
  const href = await page.evaluate(() => location.href);
  const mu = await page.evaluate(() => { const r = document.querySelector("#music").getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
  await page.mouse.click(mu[0], mu[1]); await sleep(300);
  check("narrow window: a click on the cover over the music button only closes the montage; the music does not start", !(await has(page, ".montage")) && (await page.evaluate(() => location.href)) === href && (await page.evaluate(() => document.querySelector("#music").getAttribute("aria-pressed"))) === "false");
  await page.screenshot({ path: `${out}/narrow-after-close.png` });
  await page.close();
}

// ---- reduced motion
if (want(10)) {
  const page = await open({ reduced: true });
  await sleep(3000);
  check("reduced motion: no automatic drag or player", !(await has(page, ".montage")));
  await page.click(".montage-entry"); await sleep(400);
  const m = await page.evaluate(() => ({ marquee: getComputedStyle(document.querySelector(".montage-marquee")).display, frame: getComputedStyle(document.querySelector(".montage-frame")).opacity, dur: getComputedStyle(document.querySelector(".montage-frame")).transitionDuration }));
  check("reduced motion: the panel is there at once, no marquee, no transition", m.marquee === "none" && m.frame === "1" && /^0s/.test(m.dur), JSON.stringify(m));
  await page.screenshot({ path: `${out}/reduced-motion-panel.png` });
  await page.close();
}

await browser.close();
console.log(bad ? `${bad} FAILED` : "all passed");
process.exit(bad ? 1 : 0);
