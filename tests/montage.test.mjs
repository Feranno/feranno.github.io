// Intent: the captain's montage remake (FEGI-356, approved): forward-only beats, three sections, one kept color, the lookup opening
// a screen whose own buttons are used, the cursor resting 0.4 to 0.5 s before each click, 36 s total; and the earlier plan's
// 0.5 s wait, 1.4 s drag and 0.3 s settle, a 16:9 panel of about 40% of the width in the left column, phones and coarse
// pointers on the same replay entry.
import test from "node:test";
import assert from "node:assert/strict";
import { SHOTS, TOTAL_S, WAIT_S, DRAG_S, SETTLE_S, DWELL_S, clickAt, shotAt, dragAt, panelRect, isPhone, toViewport, ease } from "../js/montage-plan.js";

const steps = SHOTS.flatMap((s) => s.steps);
const clicks = steps.filter((st) => st.click);
const label = (st) => `${st.click.find}${st.click.text ? ":" + st.click.text : ""}`;

test("four shots, contiguous from 0, ending at 36 s", () => {
  assert.deepEqual(SHOTS.map((s) => s.id), ["sections", "look", "lookup", "screen"]);
  SHOTS.forEach((s, i) => assert.equal(s.from, i === 0 ? 0 : SHOTS[i - 1].to));
  assert.equal(SHOTS.at(-1).to, 36);
  assert.equal(TOTAL_S, 36);
  assert.equal(shotAt(11.49).id, "sections");
  assert.equal(shotAt(11.5).id, "look");
  assert.equal(shotAt(36), null);
});

test("every step of a shot starts inside that shot and no step is out of order", () => {
  for (const s of SHOTS) for (const st of s.steps) assert.ok(st.at >= s.from && st.at < s.to, `${s.id} at ${st.at}`);
  const ats = steps.map((st) => st.at);
  assert.deepEqual(ats, [...ats].sort((a, b) => a - b));
});

test("the beats go forward: Projects, Books, Fiction, the looks panel, forest, the lookup, then the screen's enlarge, sound and remove", () => {
  assert.deepEqual(clicks.map(label), [
    ".site-nav button:Projects", ".site-nav button:Books", ".site-nav button:Fiction",
    "#looks-toggle", 'button[data-palette="forest"]', "#looks-toggle",
    "#search-hint", ".keys-palette li",
    ".yui-screen.chosen .ys-big", ".yui-screen.chosen .ys-snd", ".yui-screen.chosen .ys-x"]);
  assert.deepEqual(steps.find((st) => st.type), { at: 20.4, type: "conan", per: 0.2 });
});

test("nothing is undone: every section and every color is pressed once, and the looks control is pressed only to open and to close the panel", () => {
  const seen = clicks.map(label);
  for (const l of seen.filter((l) => l !== "#looks-toggle")) assert.equal(seen.filter((x) => x === l).length, 1, l);
  assert.equal(seen.filter((l) => l === "#looks-toggle").length, 2);
  assert.equal(clicks.filter((st) => st.click.find.includes("data-palette")).length, 1);   // one color, kept
  const lastToggle = seen.lastIndexOf("#looks-toggle");
  assert.ok(lastToggle > seen.indexOf('button[data-palette="forest"]'), "the panel closes after the color is picked, not before");
});

test("the cursor rests 0.4 to 0.5 s on a target before each press", () => {
  assert.ok(DWELL_S >= 0.4 && DWELL_S <= 0.5);
  for (const st of clicks) {
    const rest = clickAt(st) - (st.at + st.dur);
    assert.ok(rest >= 0.4 - 1e-9 && rest <= 0.5 + 1e-9, `${label(st)} rests ${rest}`);
  }
  assert.ok(Math.abs(clickAt({ at: 2.55, dur: 0.7 }) - 3.7) < 1e-9);   // Projects presses at 3.7 s, as the approved plan lists
});

test("no stretch of more than 3 s with nothing happening between one press and the next move", () => {
  const events = steps.map((st) => ({ start: st.at, end: st.click ? clickAt(st) : st.type ? st.at + st.type.length * st.per : st.at + (st.dur ?? 0) }));
  for (let i = 1; i < events.length; i++) assert.ok(events[i].start - events[i - 1].end <= 3, `gap before step ${i}: ${events[i].start - events[i - 1].end}`);
  assert.ok(events[0].start - (WAIT_S + DRAG_S + SETTLE_S) <= 3);
});

test("the last press and the cursor leaving finish by 36 s", () => {
  assert.ok(Math.max(...clicks.map(clickAt)) < TOTAL_S);
  const leave = steps.find((st) => st.leave);
  assert.ok(leave.at + leave.dur <= TOTAL_S);
});

test("the drag takes 1.4 s from the panel's top-left to its bottom-right, after a 0.5 s wait", () => {
  assert.deepEqual([WAIT_S, DRAG_S, SETTLE_S], [0.5, 1.4, 0.3]);   // the approved plan's timings
  const r = panelRect(1440, 900, false);
  assert.equal(dragAt(0, r).marquee, null);
  assert.equal(dragAt(WAIT_S, r).marquee.w, 0);
  const mid = dragAt(WAIT_S + DRAG_S / 2, r);
  assert.equal(mid.marquee.w, r.w / 2);          // the ease is symmetric: halfway in time is halfway across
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
