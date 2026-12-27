// Run: node tests/yearlayout.test.mjs   (js/yearlayout.js on the real content)
// Intent: the captain's ask and approved plan (FEGI-152): the year rings of Things I like go inside wire, fractal and cloud;
// earlier is outermost; fractal's twelve children are 2015 to 2026 and its outer shell is "earlier".
import assert from "node:assert/strict";
import { yearRings, radiusOf, childName, childOf, ringNameOf, arcPoint, ringPoint, beadAngle, shellPoint, ARC_RADIUS, FRACTAL_RING } from "../js/yearlayout.js";
import { records, levelOf } from "../js/views.js";

const all = records();
const rs = yearRings(all);
// 13 rings, earlier first, then 2015 to 2026; the counts are the saved links' (the list panel's year view)
assert.deepEqual(rs.map((r) => r.name), ["earlier", ...Array.from({ length: 12 }, (_, i) => String(2015 + i))]);
assert.deepEqual(rs.map((r) => r.recs.length), [33, 17, 9, 23, 24, 32, 53, 35, 18, 10, 15, 14, 16]);
assert.equal(rs.flatMap((r) => r.recs).length, all.filter((r) => levelOf(r) === "root").length);
assert.ok(rs.every((r) => r.recs.every((rec) => ringNameOf(rec) === r.name)));
// oldest first inside a ring, so the beads run in order of date along a strand
for (const r of rs) for (let i = 1; i < r.recs.length; i++) assert.ok((r.recs[i - 1].date ?? "") <= (r.recs[i].date ?? ""));

// earlier outermost, then strictly inward
const radii = rs.map((r) => radiusOf(r.k, rs.length));
assert.ok(radii.every((v, i) => i === 0 || v < radii[i - 1]));
assert.equal(radii[0], 4.2);
assert.ok(Math.abs(radii[12] - 1.6) < 1e-9);

// fractal: child i is year 2015 + i, and "earlier" is the shell (-1)
assert.deepEqual([0, 11].map(childName), ["2015", "2026"]);
assert.equal(childOf("2026"), 11);
assert.equal(childOf("earlier"), -1);
assert.equal(childOf(childName(5)), 5);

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
