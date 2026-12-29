// ================================================================
// MONTAGE PLAN: the opening montage's timing, layout and shots, as plain data and pure functions.
// From the plan the captain approved (FEGI-309): 0.5 s wait, 1.4 s drag, 0.3 s settle, then the beats
// of js/montage-plan.js's SHOTS, which end at 36 s. The module imports nothing, so tests/montage.test.mjs loads it under node;
// js/montage.js plays it. Words live in js/montage-text.js, never here.
// ================================================================

export const WAIT_S = 0.5, DRAG_S = 1.4, SETTLE_S = 0.3, TOTAL_S = 36;

// How long the cursor rests on a target before it presses: long enough for a first-time viewer to see where it is going (0.4 to 0.5 s)
export const DWELL_S = 0.45;

// Where the pretend visitor acts inside the copy of the site. `find` is a CSS selector, `text` the exact label of the
// button when several share the selector. A step whose target is missing is skipped, never an error. Each step starts
// moving at `at`, takes `dur` to arrive, rests DWELL_S and presses (see clickAt). The beats only go forward: three sections,
// one color that stays, then the lookup opens a video's screen and the screen's own buttons are used. Nothing is undone
// except the looks panel closing, which only dismisses what the beat opened.
const nav = (text) => ({ find: ".site-nav button", text });
export const SHOTS = [
  { id: "sections", from: 0, to: 11.5, steps: [
    { at: 2.55, click: nav("Projects"), dur: 0.7 },
    { at: 5.65, click: nav("Books"), dur: 0.7 },
    { at: 8.75, click: nav("Fiction"), dur: 0.7 } ] },
  { id: "look", from: 11.5, to: 18.5, steps: [
    { at: 11.95, click: { find: "#looks-toggle" }, dur: 0.7 },
    { at: 13.95, click: { find: "button[data-palette=\"forest\"]" }, dur: 0.7 },
    { at: 16.95, click: { find: "#looks-toggle" }, dur: 0.7 } ] },
  // the lookup opens from the search control (no keyboard shortcut, so a phone's tap works the same), the word is typed, the first result is pressed
  { id: "lookup", from: 18.5, to: 25, steps: [
    { at: 18.65, click: { find: "#search-hint" }, dur: 0.7 },
    { at: 20.4, type: "conan", per: 0.2 },
    { at: 22.45, click: { find: ".keys-palette li" }, dur: 0.7 } ] },
  // the screen the lookup opened carries its own buttons: enlarge, sound, remove
  { id: "screen", from: 25, to: 36, steps: [
    { at: 25.45, click: { find: ".yui-screen.chosen .ys-big" }, dur: 0.7 },
    { at: 28.35, click: { find: ".yui-screen.chosen .ys-snd" }, dur: 0.7 },
    { at: 31.85, click: { find: ".yui-screen.chosen .ys-x" }, dur: 0.7 },
    { at: 34.5, leave: true, dur: 1.0 } ] },
];

// The second a click step presses: the cursor moves for `dur`, then rests
export const clickAt = (st) => st.at + (st.dur ?? 0.8) + (st.dwell ?? DWELL_S);

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

// The shot playing at second t, or null before the first and after the last
export const shotAt = (t) => SHOTS.find((s) => t >= s.from && t < s.to) ?? null;

// Cubic ease in and out, 0 to 1
export const ease = (p) => { p = clamp(p, 0, 1); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; };

// A phone or a coarse pointer gets the replay entry and no autoplay; so does reduced motion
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
