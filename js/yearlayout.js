// ================================================================
// YEAR LAYOUT: where the saved links sit when the year rings are drawn inside the
// look picker's wire, fractal and cloud (js/scene.js builds the 3D parts,
// js/yearshapes.js runs the pressing). Pure: no page, no three.js, so
// tests/yearlayout.test.mjs runs it on the real content.
// The rings are the arcs view's (js/views.js rings): earlier, then 2015 to 2026, over the 299 saved links.
// Positions are plain [x, y, z] in the scene's units (the outermost section sphere is 3.2 wide, js/content.js); the rings
// sit between OUTER and INNER.
// ================================================================

import { records, rings, levelOf, orderBy, RING_FROM } from "./views.js";

export const OUTER = 4.2, INNER = 1.6;           // radius of the earliest ring and of the newest
export const FRACTAL_RING = 1.05;                // radius of a year's ring of links around its child sphere
export const ARC_RADIUS = 3.4, ARC_SPAN = 1.9;   // the arc a year slides into (cloud): radius, and the angle it covers in radians

// "earlier" is named as the arcs view and the list panel name it
export const labelOf = (name) => (name === "earlier" ? "≤2014" : name);

// [{ name, k, recs }] for every ring, earliest first, k = 0 is "earlier"; oldest link first in a ring
export function yearRings(recs = records()) {
  const roots = recs.filter((r) => levelOf(r) === "root");
  const by = new Map(rings(orderBy(roots, "date"), "date"));
  const names = ["earlier", ...Array.from({ length: 2026 - RING_FROM + 1 }, (_, i) => String(RING_FROM + i))];
  return names.map((name, k) => ({ name, k, recs: (by.get(name) ?? []).slice().reverse() }));
}

// the ring a record is on
export const ringNameOf = (rec) => (rec.year && rec.year >= RING_FROM ? String(rec.year) : "earlier");

// fractal: its twelve children, in the icosahedron's corner order, are 2015 to 2026; the outer shell is "earlier"
export const childName = (i) => String(RING_FROM + i);
export const childOf = (name) => (name === "earlier" ? -1 : Number(name) - RING_FROM);

// wire and cloud: ring k of K, earliest outermost
export const radiusOf = (k, K) => OUTER - (OUTER - INNER) * (K > 1 ? k / (K - 1) : 0);

// wire: strand k is a circle of radiusOf(k) turned to its own angles (Euler x then y, radians)
export const strandTurn = (k) => ({ x: 0.3 + 0.95 * ((k * 0.618034) % 1), y: k * 2.399963 });

// wire: link i of n on its strand, evenly along it in order of date, starting a little round from the label
export const beadAngle = (i, n) => (2 * Math.PI * (i + 0.5)) / Math.max(1, n);

// n points evenly over a sphere of radius r (golden angle), turned by `turn` so rings do not line up
export function shellPoint(i, n, r, turn = 0) {
  const y = 1 - (2 * (i + 0.5)) / n, ring = Math.sqrt(Math.max(0, 1 - y * y)), a = i * Math.PI * (3 - Math.sqrt(5)) + turn;
  return [Math.cos(a) * ring * r, y * r, Math.sin(a) * ring * r];
}

// cloud: link i of n slides to a point on an arc facing the viewer, and a ring of links around a fractal child
export function arcPoint(i, n) {
  const a = n > 1 ? -ARC_SPAN / 2 + (ARC_SPAN * i) / (n - 1) : 0;
  return [-ARC_RADIUS * 0.45 + ARC_RADIUS * Math.cos(a), ARC_RADIUS * Math.sin(a), 0];
}
export function ringPoint(i, n, r) {
  const a = (2 * Math.PI * i) / Math.max(1, n) - Math.PI / 2;
  return [r * Math.cos(a), r * Math.sin(a), 0];
}
