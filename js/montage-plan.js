// ================================================================
// MONTAGE PLAN: the opening montage's timing, layout and shots, as plain data and pure functions.
// From the plan the captain approved (FEGI-309): 0.5 s wait, 1.4 s drag, 0.3 s settle, then the beats
// of SHOTS below (the guided tour's home-page order), which end at TOTAL_S. The module imports nothing, so tests/montage.test.mjs loads it under node;
// js/montage.js plays it. Words live in js/montage-text.js, never here.
// ================================================================

export const WAIT_S = 0.2, DRAG_S = 1.0, SETTLE_S = 0.2, TOTAL_S = 22.9;

// How long the cursor rests on a target before it presses: long enough for a first-time viewer to see where it is going (0.4 to 0.5 s)
export const DWELL_S = 0.4;

// Where the pretend visitor acts inside the copy of the site. `find` is a CSS selector, `text` the exact label of the
// button and `has` text it contains, when several share the selector. A step whose target is missing is skipped, never an error.
// A step's `beat` is the guided tour beat (js/tour-plan.js) it plays; the looks steps have none, since the tour has no color step.
// Each press step starts moving at `at`, takes `dur` to arrive, rests DWELL_S and presses (see clickAt). The beats are the
// guided tour's order (js/tour-plan.js) on the home page, only going forward: sections, Links, one color that stays, the
// lookup and the video it opens with that video's own buttons, then Thoughts and Fiction. Nothing is undone except the looks
// panel and the opened link and video closing, which only dismiss what a beat opened. The tour's later pages (Imagination,
// Lists, home) are other pages, so the montage ends on Fiction's Imagination card without opening it.
const nav = (text) => ({ find: ".site-nav button", text });
const computer = { find: "#read-projects img[alt^=\"building a computer\"]" };
const play = { find: ".sap-controls [data-act=play]" };
export const SHOTS = [
  { id: "sections", from: 0, to: 3.4, steps: [
    { beat: "projects", at: 2.55, click: nav("Projects"), dur: 0.45 } ] },
  // a project's Document link opens its real page in the copy; that page's own "← Projects" link comes back
  { id: "project", from: 3.4, to: 6.5, steps: [
    { at: 3.5, click: { find: "a[href^=\"projects/\"]", has: "document" }, dur: 0.45 },
    { at: 5.6, click: { find: "a.back" }, dur: 0.45 } ] },
  // the computer project: its card opens the page, the page scrolls down to the SAP-1 diagram, ▶ runs it, and the clock speed (a number) is dragged left to slow it
  { id: "computer", from: 6.5, to: 12.4, steps: [
    { at: 6.5, click: computer, dur: 0.45 },
    { at: 7.4, scroll: play, dur: 1.2 },
    { at: 8.6, click: play, dur: 0.45 },
    { at: 10.2, drag: { find: ".sap-speed" }, dx: -42, span: 0.7, dur: 0.45 },
    { at: 11.9, click: { find: "dialog[open] button.detail-back" }, dur: 0.45 } ] },
  { id: "thoughts", from: 12.4, to: 14.2, steps: [
    { beat: "thoughts", at: 12.5, click: nav("Thoughts"), dur: 0.45 } ] },
  // Fiction's 2026 tab holds the Imagination card; pressing it loads Imagination's own page in the copy, whose "lists" link leads to Lists, whose "← home" link returns to the home page
  { id: "pages", from: 14.2, to: 22.9, steps: [
    { beat: "fiction", at: 14.3, click: nav("Fiction"), dur: 0.45 },
    { beat: "fiction", at: 15.7, click: { find: "#read-anime button", text: "2026" }, dur: 0.45 },
    { beat: "imagination", at: 17.0, click: { find: "#read-anime a.card", has: "imagination" }, dur: 0.45 },
    { beat: "lists", at: 19.0, click: { find: "header a.home" }, dur: 0.45 },
    { beat: "home", at: 21.0, click: { find: "a.home" }, dur: 0.45 },
    { at: 22.2, leave: true, dur: 0.7 } ] },
];

// The second a click step presses: the cursor moves for `dur`, then rests
export const clickAt = (st) => st.at + (st.dur ?? 0.8) + (st.dwell ?? DWELL_S);

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

// Where the clock stands after a skipped shot: a phone's replay jumps from the start of a desktopOnly shot to its end, so no time passes with nothing to show
export const skipPast = (t, phone) => { const s = shotAt(t); return phone && s?.desktopOnly ? s.to : t; };

// The shot playing at second t, or null before the first and after the last
export const shotAt = (t) => SHOTS.find((s) => t >= s.from && t < s.to) ?? null;

// Cubic ease in and out, 0 to 1
export const ease = (p) => { p = clamp(p, 0, 1); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; };

// A phone or a coarse pointer gets the phone layout, a start with no drag-out and no Links beats (the montage itself starts only from a press on its entry)
export const isPhone = (vw, coarse) => vw <= 640 || coarse;

// The montage panel's rectangle {x, y, w, h} in viewport pixels, and the virtual size of the site copy inside it.
// Desktop: about 40% of the width in the left column, 16:9, shrunk until it and the player under it fit the height.
// header: {bottom, right}, the page's fixed header with its section nav column (null on a phone and on windows with no header
// to clear). The controls and panel start below it; when even the smallest panel and the player would not fit below it, they
// start at the 96 px top, right of the header, which keeps the player inside windows at least about 548 px tall.
// Phone: nearly the full width, as tall as the height allows (the copy then lays out as the phone layout does).
export function panelRect(vw, vh, phone, header = null) {
  const gap = 12, bar = 44, playerMin = 200, playerMinW = 356;   // YouTube's embed needs a viewport of at least 200x200
  if (phone) {
    const top = 104, w = vw - 16;
    const playerH = Math.max(playerMin, Math.round(w * 9 / 16));
    const h = clamp(vh - top - bar - gap * 2 - playerH - bar, 200, Math.round(vh * 0.5));   // the last bar is the fallback link's row
    return { x: 8, y: top + bar, w, h, virtual: { w: 390, h: Math.round(390 * h / w) }, player: { w, h: playerH } };
  }
  const playerW = (mw) => Math.max(playerMinW, Math.round(mw * 0.6));
  const total = (top, mw) => top + bar + Math.round(mw * 9 / 16) + gap + Math.round(playerW(mw) * 9 / 16) + 16;
  const fit = (top) => { let w = Math.round(vw * 0.4); while (w > 320 && total(top, w) > vh) w -= 8; return w; };
  let top = Math.max(96, header ? header.bottom + 8 : 0), x = Math.round(vw * 0.04);
  if (total(top, fit(top)) > vh && header) { top = 96; x = Math.max(x, Math.ceil(header.right) + 16); }
  const w = fit(top), pw = playerW(w);
  return { x, y: top + bar, w, h: Math.round(w * 9 / 16), virtual: { w: 1000, h: 563 }, player: { w: pw, h: Math.round(pw * 9 / 16) } };
}

// The drag: the cursor goes from the rectangle's top-left to its bottom-right. At time t (seconds since the start)
// returns the cursor's point and the marquee's rectangle, and the phase.
export function dragAt(t, r) {
  const start = { x: r.x, y: r.y }, end = { x: r.x + r.w, y: r.y + r.h };
  const arrive = { x: start.x - 70, y: start.y - 50 };
  if (t < WAIT_S) {
    const p = ease(t / WAIT_S);
    return { phase: "wait", cursor: { x: arrive.x + (start.x - arrive.x) * p, y: arrive.y + (start.y - arrive.y) * p }, marquee: null };
  }
  if (t < WAIT_S + DRAG_S) {
    const p = ease((t - WAIT_S) / DRAG_S);
    const c = { x: start.x + (end.x - start.x) * p, y: start.y + (end.y - start.y) * p };
    return { phase: "drag", cursor: c, marquee: { x: start.x, y: start.y, w: c.x - start.x, h: c.y - start.y } };
  }
  return { phase: t < WAIT_S + DRAG_S + SETTLE_S ? "settle" : "shots", cursor: end, marquee: null };
}

// A point inside the site copy to viewport coordinates: the copy is drawn at scale r.w / r.virtual.w
export const toViewport = (r, px, py) => { const k = r.w / r.virtual.w; return { x: r.x + px * k, y: r.y + py * k }; };
