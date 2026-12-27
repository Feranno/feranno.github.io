// Opens every Things I like link of the named year tabs the way a visitor does and records, per link:
// what the box showed, whether a video's player reported an error or playing, and whether the box's
// sound button unmutes and mutes it (read from the player's own muted flag). One JSON line per link.
//   node tools/link-check/sweep.mjs earlier 2015 2016 > sweep-a.jsonl
// ONLY=<regexp> keeps the links whose title matches; LIMIT=<n> the first n rows of each page.
import { visit, openLinks, tab, boxes } from "./lib.mjs";

const years = process.argv.slice(2);
const { browser, page } = await visit();
await page.evaluate(() => {
  // the last thing each player frame said: its state, muted flag, volume, error
  window.__st = new Map();
  addEventListener("message", (e) => {
    let d; try { d = typeof e.data === "string" ? JSON.parse(e.data) : e.data; } catch { return; }
    if (!d || !e.source) return;
    const o = window.__st.get(e.source) ?? {};
    if (d.event === "onError") o.error = d.info;
    if (d.event === "infoDelivery" && d.info) { for (const k of ["playerState", "muted", "volume"]) if (k in d.info) o[k] = d.info[k]; }
    if (d.event === "onStateChange") o.playerState = d.info;
    if (d.method || d.event === "ready" || d.player_id) o.vimeo = d;
    window.__st.set(e.source, o);
  });
});
const stateOf = (title) => page.evaluate((title) => {
  const f = [...document.querySelectorAll(".ys-year .yui-screen iframe")].find((x) => x.title === title);
  return f ? { ...(window.__st.get(f.contentWindow) ?? {}) } : null;
}, title);
const waitFor = async (title, ok, ms) => { const t0 = Date.now(); let s; while (Date.now() - t0 < ms) { s = await stateOf(title); if (s && ok(s)) return s; await page.waitForTimeout(250); } return s; };

await openLinks(page);
for (const y of years) {
  await tab(page, y);
  const pages = Math.max(1, await page.locator(".things-pages button").count());
  for (let pg = 1; pg <= pages; pg++) {
    if (pg > 1) { await page.locator(".things-pages button", { hasText: new RegExp("^" + pg + "$") }).click(); await page.waitForTimeout(300); }
    const n = await page.locator(".link-row").count();
    for (let r = 0; r < Math.min(n, Number(process.env.LIMIT ?? 99)); r++) {
      const row = page.locator(".link-row").nth(r);
      const title = await row.locator(".link-title").textContent();
      if (process.env.ONLY && !new RegExp(process.env.ONLY).test(title)) continue;
      const errs0 = page.problems.length;
      if ((await row.getAttribute("target")) === "_blank") {   // a text link: a real link to a new tab
        const href = await row.getAttribute("href");
        console.log(JSON.stringify({ year: y, title, shape: "newtab", href, rel: await row.getAttribute("rel") }));
        continue;
      }
      await row.click(); await page.waitForTimeout(500);
      const box = (await boxes(page)).find((b) => b.title === title);
      const out = { year: y, title, shape: box?.shape ?? "none", frame: box?.frame?.replace(/\?.*/, "") ?? null };
      if (box?.shape === "video") {
        const s = await waitFor(title, (s) => s.error !== undefined || s.playerState === 1 || s.vimeo, 12000);
        out.error = s?.error ?? null; out.state = s?.playerState ?? null;
        if (s?.error === undefined && box.frame.includes("youtube")) {
          const idx = (await boxes(page)).findIndex((b) => b.title === title);
          const snd = page.locator(".ys-year .yui-screen").nth(idx).locator(".ys-snd");
          await snd.click(); const on = await waitFor(title, (s) => s.muted === false, 4000);
          await snd.click(); const off = await waitFor(title, (s) => s.muted === true, 4000);
          out.unmuted = on?.muted === false; out.volume = on?.volume ?? null; out.remuted = off?.muted === true;
        }
      }
      out.console = page.problems.slice(errs0).filter((p) => !/font-size:0|Failed to load resource/.test(p));
      console.log(JSON.stringify(out));
    }
  }
}
await browser.close();
