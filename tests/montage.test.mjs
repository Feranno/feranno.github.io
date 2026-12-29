// Intent: the captain's approved montage plan (FEGI-309): a 0.5 s wait, a 1.4 s drag and a 0.3 s settle, then six
// ordered shots ending at 36 s; a 16:9 panel of about 40% of the width in the left column; phones and coarse pointers
// get no autoplay; the player and its panel meet the plan's sizes.
import test from "node:test";
import assert from "node:assert/strict";
import { SHOTS, TOTAL_S, WAIT_S, DRAG_S, SETTLE_S, shotAt, skipPast, dragAt, panelRect, isPhone, toViewport, ease } from "../js/montage-plan.js";

test("six shots in the approved order, contiguous, ending at 36 s", () => {
  assert.deepEqual(SHOTS.map((s) => [s.id, s.from, s.to]), [["draw", 0, 5], ["section", 5, 11], ["level", 11, 17], ["look", 17, 23], ["year", 23, 30], ["search", 30, 36]]);
  assert.equal(TOTAL_S, 36);
  assert.equal(shotAt(10.99).id, "section");
  assert.equal(shotAt(11).id, "level");
  assert.equal(shotAt(36), null);
});

test("every step of a shot happens inside that shot", () => {
  for (const s of SHOTS) for (const st of s.steps) assert.ok(st.at >= s.from && st.at < s.to, `${s.id} at ${st.at}`);
});

// Captain's answer to the montage review: the copy shows the site's own default look and opens sections from the left list; phones skip the year shot
test("only the year shot is desktop-only, and every section shot clicks the left section list", () => {
  assert.deepEqual(SHOTS.filter((s) => s.desktopOnly).map((s) => s.id), ["year"]);
  const nav = SHOTS.filter((s) => ["section", "level"].includes(s.id)).flatMap((s) => s.steps.filter((st) => st.click?.find === ".site-nav button").map((st) => st.click.text));
  assert.deepEqual(nav, ["Books", "About", "Projects"]);
});

test("a phone's clock jumps from the start of the year shot to its end; a desktop's does not move", () => {
  assert.equal(skipPast(23, true), 30);
  assert.equal(skipPast(27.5, true), 30);
  assert.equal(skipPast(22.9, true), 22.9);
  assert.equal(skipPast(30, true), 30);
  assert.equal(skipPast(27.5, false), 27.5);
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
