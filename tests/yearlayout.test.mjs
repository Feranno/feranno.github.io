// Run: node tests/yearlayout.test.mjs   (js/yearlayout.js on the real content)
// Intent: the captain's ask and approved plan (FEGI-152): the year rings of Things I like go inside wire and cloud;
// earlier is outermost. (Fractal and its twelve children were removed with the fractal look.)
import assert from "node:assert/strict";
import { yearRings, radiusOf, arcPoint, beadAngle, shellPoint, ARC_RADIUS } from "../js/yearlayout.js";
import { records, levelOf } from "../js/views.js";

const all = records();
const roots = all.filter((r) => levelOf(r) === "root");
const rs = yearRings(all);
// 13 rings, earlier first, then 2015 to 2026
assert.deepEqual(rs.map((r) => r.name), ["earlier", ...Array.from({ length: 12 }, (_, i) => String(2015 + i))]);
// every saved link is on exactly one ring: a year from 2015 on has its own, anything before (or undated) is earlier
assert.equal(rs.flatMap((r) => r.recs).length, roots.length);
for (const r of rs) for (const rec of r.recs) assert.equal(r.name === "earlier" ? !(rec.year >= 2015) : rec.year === Number(r.name), true, rec.title);
// oldest first inside a ring, so the beads run in order of date along a strand
for (const r of rs) for (let i = 1; i < r.recs.length; i++) assert.ok((r.recs[i - 1].date ?? "") <= (r.recs[i].date ?? ""));

// earlier outermost, then strictly inward
const radii = rs.map((r) => radiusOf(r.k, rs.length));
assert.ok(radii.every((v, i) => i === 0 || v < radii[i - 1]));

// beads: n links go once round, all different
const angles = Array.from({ length: 53 }, (_, i) => beadAngle(i, 53));
assert.equal(new Set(angles).size, 53);
assert.ok(angles.every((a) => a > 0 && a < 2 * Math.PI));
// cloud shell points lie on their shell
for (const [x, y, z] of Array.from({ length: 20 }, (_, i) => shellPoint(i, 20, 3, 1.3))) assert.ok(Math.abs(Math.hypot(x, y, z) - 3) < 1e-9);
// an arc keeps its links apart and on one circle
const arc = Array.from({ length: 53 }, (_, i) => arcPoint(i, 53));
assert.ok(arc.every(([x, y]) => Math.abs(Math.hypot(x + ARC_RADIUS * 0.45, y) - ARC_RADIUS) < 1e-9));
assert.ok(Math.hypot(arc[0][0] - arc[1][0], arc[0][1] - arc[1][1]) > 0.08);
console.log("yearlayout ok");
