// Run: node tests/yearlayout.test.mjs   (js/yearlayout.js on the real content)
// Intent: the captain's ask and approved plan (FEGI-152): the year rings of Things I like go inside wire, fractal and cloud;
// earlier is outermost; fractal's twelve children are 2015 to 2026 and its outer shell is "earlier".
import assert from "node:assert/strict";
import { yearRings, radiusOf, childOf, arcPoint, ringPoint, beadAngle, shellPoint, ARC_RADIUS, FRACTAL_RING } from "../js/yearlayout.js";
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

// fractal: the shell is "earlier" (-1) and the twelve children are 2015 to 2026, child i for year 2015 + i, each used once
assert.deepEqual(rs.map((r) => childOf(r.name)), [-1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);

// beads: n links go once round, all different
const angles = Array.from({ length: 53 }, (_, i) => beadAngle(i, 53));
assert.equal(new Set(angles).size, 53);
assert.ok(angles.every((a) => a > 0 && a < 2 * Math.PI));
// cloud shell points lie on their shell
for (const [x, y, z] of Array.from({ length: 20 }, (_, i) => shellPoint(i, 20, 3, 1.3))) assert.ok(Math.abs(Math.hypot(x, y, z) - 3) < 1e-9);
// an arc keeps its links apart and on one circle; a ring of links is one circle round its child
const arc = Array.from({ length: 53 }, (_, i) => arcPoint(i, 53));
assert.ok(arc.every(([x, y]) => Math.abs(Math.hypot(x + ARC_RADIUS * 0.45, y) - ARC_RADIUS) < 1e-9));
assert.ok(Math.hypot(arc[0][0] - arc[1][0], arc[0][1] - arc[1][1]) > 0.08);
assert.ok(Array.from({ length: 16 }, (_, i) => ringPoint(i, 16, FRACTAL_RING)).every(([x, y]) => Math.abs(Math.hypot(x, y) - FRACTAL_RING) < 1e-9));
console.log("yearlayout ok");
