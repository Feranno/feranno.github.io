// Intent: the captain's montage redo (FEGI-370): every shown page is reached by a visible press on its real control (Projects, a project's
// page and its back link, the computer project's popup with scroll, play and a speed drag, Fiction, Imagination, Lists, home), the
// cursor rests 0.4 to 0.5 s before each press, and the whole montage is snappy and under 30 s; plus the earlier plan's 0.5 s wait, 1.4 s drag
// and 0.3 s settle and the 16:9 panel of about 40% of the width in the left column.
import test from "node:test";
import assert from "node:assert/strict";
import { SHOTS, TOTAL_S, WAIT_S, DRAG_S, SETTLE_S, DWELL_S, clickAt, shotAt, dragAt, panelRect, isPhone, toViewport, ease } from "../js/montage-plan.js";

const steps = SHOTS.flatMap((s) => s.steps);
const presses = steps.filter((st) => st.click || st.drag);
const label = (st) => { const t = st.click ?? st.drag; return `${t.find}${t.text ? ":" + t.text : ""}${t.has ? "~" + t.has : ""}`; };

test("the captain's limit: the whole montage is under 30 s", () => {
  assert.ok(TOTAL_S < 30);
});

test("shots are contiguous from 0 and end at the plan's total", () => {
  SHOTS.forEach((s, i) => assert.equal(s.from, i === 0 ? 0 : SHOTS[i - 1].to));
  assert.equal(SHOTS.at(-1).to, TOTAL_S);
  assert.equal(shotAt(0).id, SHOTS[0].id);
  assert.equal(shotAt(TOTAL_S), null);
});

test("every step of a shot starts inside that shot and no step is out of order", () => {
  for (const s of SHOTS) for (const st of s.steps) assert.ok(st.at >= s.from && st.at < s.to, `${s.id} at ${st.at}`);
  const ats = steps.map((st) => st.at);
  assert.deepEqual(ats, [...ats].sort((a, b) => a - b));
});

test("the route reaches each page by pressing its real control, in the captain's order, ending Imagination, Lists, home", () => {
  assert.deepEqual(presses.map(label), [
    ".site-nav button:Projects", "a[href^=\"projects/\"]~document", "a.back",
    "#read-projects img[alt^=\"building a computer\"]", ".sap-controls [data-act=play]", ".sap-speed", "dialog[open] button.detail-back",
    ".site-nav button:Fiction", "#read-anime button:2026", "#read-anime a.card~imagination",
    "header a.home", "a.home"]);
});

test("the computer project scrolls to the diagram, presses play, then drags the speed left (slower)", () => {
  const i = (f) => steps.findIndex(f);
  const scroll = i((st) => st.scroll), play = i((st) => st.click?.find === ".sap-controls [data-act=play]"), drag = i((st) => st.drag);
  assert.ok(scroll >= 0 && scroll < play && play < drag);
  assert.deepEqual(steps[scroll].scroll, steps[play].click, "it scrolls to the very control it then presses");
  assert.ok(steps[drag].dx < 0, "the number is dragged left, which lowers the speed (js/sap1.js)");
});

test("each press happens after the previous screen settles: a page-opening press has at least 1.1 s before the next", () => {
  const opens = presses.filter((st) => /projects\/|imagination|home/.test(label(st)) && !st.drag);
  for (const st of opens) {
    const next = steps.find((x) => x.at > st.at);
    assert.ok(next.at - clickAt(st) >= 1.1 - 1e-9 || next.leave, `${label(st)}`);
  }
});

test("the cursor rests 0.4 to 0.5 s on a target before each press", () => {
  assert.ok(DWELL_S >= 0.4 && DWELL_S <= 0.5);
  for (const st of presses) {
    const rest = clickAt(st) - (st.at + st.dur);
    assert.ok(rest >= 0.4 - 1e-9 && rest <= 0.5 + 1e-9, `${label(st)} rests ${rest}`);
  }
});

test("the last press, the drag and the cursor leaving finish by the plan's total", () => {
  assert.ok(Math.max(...presses.map(clickAt)) < TOTAL_S);
  const drag = steps.find((st) => st.drag);
  assert.ok(clickAt(drag) + drag.span < steps.find((st) => st.at > drag.at).at);
  const leave = steps.find((st) => st.leave);
  assert.ok(leave.at + leave.dur <= TOTAL_S);
});

// Intent: the captain's report that the cursor aimed at nothing on the computer project's popup: the next step's cursor move began
// at 12.5 s, before the popup's back button was pressed at 12.75 s, and pulled the cursor off it. Every step starts after the one before has pressed.
test("no step starts before the previous press has landed", () => {
  const ordered = [...steps].sort((a, b) => a.at - b.at);
  for (let i = 1; i < ordered.length; i++) {
    const prev = ordered[i - 1];
    if (prev.click) assert.ok(ordered[i].at >= clickAt(prev), `a step at ${ordered[i].at} starts before the press at ${clickAt(prev)}`);
  }
});

test("the drag takes 1.0 s from the panel's top-left to its bottom-right, after a 0.2 s wait", () => {
  assert.deepEqual([WAIT_S, DRAG_S, SETTLE_S], [0.2, 1.0, 0.2]);   // the retimed plan (FEGI-415 findings)
  const r = panelRect(1440, 900, false);
  assert.equal(dragAt(0, r).marquee, null);
  assert.equal(dragAt(WAIT_S, r).marquee.w, 0);
  const mid = dragAt(WAIT_S + DRAG_S / 2, r);
  assert.ok(Math.abs(mid.marquee.w - r.w / 2) < 1e-6);          // the ease is symmetric: halfway in time is halfway across
  const end = dragAt(WAIT_S + DRAG_S, r);
  assert.deepEqual(end.cursor, { x: r.x + r.w, y: r.y + r.h });
  assert.equal(dragAt(WAIT_S + DRAG_S + SETTLE_S - 0.01, r).phase, "settle");
  assert.equal(dragAt(WAIT_S + DRAG_S + SETTLE_S, r).phase, "shots");
});

test("desktop panel: 16:9, about 40% of the width, in the left column, the video under it at least 200 px wide", () => {
  for (const [vw, vh] of [[1440, 900], [1280, 720], [1920, 1080]]) {
    const r = panelRect(vw, vh, false);
    assert.ok(Math.abs(r.w / r.h - 16 / 9) < 0.02);
    assert.ok(r.w <= Math.round(vw * 0.4) && r.w >= 320);
    assert.ok(r.x + r.w < vw / 2, "left column");
    assert.ok(r.y + r.h + 12 + r.player.h <= vh, `fits ${vw}x${vh}`);
    assert.ok(r.player.w >= 356 && r.player.h >= 200, `player ${r.player.w}x${r.player.h} at ${vw}x${vh}`);   // YouTube's embed minimum is 200x200
  }
  assert.equal(panelRect(1440, 900, false).w, 576);   // 40% of 1440
});

test("desktop panel keeps clear of the header and the player stays inside the window", () => {
  const header = { bottom: 242, right: 110 };   // the logo and section nav column, as main lays them out
  for (const [vw, vh] of [[1440, 900], [1280, 720], [1366, 650], [1280, 610]]) {
    const r = panelRect(vw, vh, false, header);
    assert.ok(r.y + r.h + 12 + r.player.h <= vh, `player inside ${vw}x${vh}`);
    assert.ok(r.player.w >= 356 && r.player.h >= 200);
    assert.ok(r.y - 44 >= header.bottom || r.x >= header.right, `clears the header at ${vw}x${vh}`);
  }
  assert.ok(panelRect(1440, 900, false, header).y - 44 >= 242, "tall windows start below the header");
  assert.ok(panelRect(1366, 650, false, header).x >= 110, "short windows start right of it");
  assert.equal(panelRect(1440, 900, false, null).y, 140);   // no header to clear: the plan's 96 px top
});

test("phone panel fits the viewport with the player at least 200 px wide", () => {
  const r = panelRect(390, 844, true);
  assert.ok(r.x >= 0 && r.x + r.w <= 390);
  assert.ok(r.y + r.h + 12 + r.player.h + 44 <= 844);
  assert.ok(r.player.w >= 200 && r.player.h >= 200);
  assert.equal(r.virtual.w, 390);
});

test("phones, narrow windows and coarse pointers get the replay entry", () => {
  assert.equal(isPhone(390, false), true);
  assert.equal(isPhone(1440, true), true);
  assert.equal(isPhone(1440, false), false);
});

test("the copy's points map to the viewport by the panel's scale", () => {
  const r = panelRect(1440, 900, false);
  const p = toViewport(r, r.virtual.w, r.virtual.h);
  assert.equal(Math.round(p.x), r.x + r.w);
  assert.equal(Math.round(p.y), r.y + r.h);
});

test("ease starts at 0, ends at 1 and clamps", () => {
  assert.equal(ease(-1), 0); assert.equal(ease(0), 0); assert.equal(ease(1), 1); assert.equal(ease(2), 1);
  assert.equal(ease(0.25), 0.0625);   // 4 * 0.25^3: slow start
  assert.equal(ease(0.5), 0.5);
  assert.equal(ease(0.75), 0.9375);
});
