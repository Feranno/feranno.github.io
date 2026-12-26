// ================================================================
// LINES: sampling a drawn line through control points, and where a stem hangs
// off it (used by js/environment.js). Pure: no page, no clock.
// ================================================================

export const N = 140;                                    // points along each drawn line

// A smooth curve through control points (Catmull-Rom), sampled N times into
// out (N x, y pairs). Sample s sits at control index s / (N - 1) * (m - 1), so
// with evenly spaced controls a parameter u runs evenly along the controls.
export function through(out, ctrl) {
  const m = ctrl.length - 1;
  for (let s = 0; s < N; s++) {
    const u = (s / (N - 1)) * m, i = Math.min(m - 1, Math.floor(u)), f = u - i;
    const p0 = ctrl[Math.max(0, i - 1)], p1 = ctrl[i], p2 = ctrl[i + 1], p3 = ctrl[Math.min(m, i + 2)];
    for (let c = 0; c < 2; c++) {
      const a = p0[c], b = p1[c], d = p2[c], e = p3[c];
      out[s * 2 + c] = 0.5 * (2 * b + (-a + d) * f + (2 * a - 5 * b + 4 * d - e) * f * f + (-a + 3 * b - 3 * d + e) * f * f * f);
    }
  }
  return out;
}

// A point along sampled line pts (s from 0 to 1), and the unit direction the line runs there
export function pointAt(pts, s) {
  const u = Math.max(0, Math.min(1, s)) * (N - 1), i = Math.min(N - 2, Math.floor(u)), f = u - i, p = pts;
  const x = p[i * 2] + (p[i * 2 + 2] - p[i * 2]) * f, y = p[i * 2 + 1] + (p[i * 2 + 3] - p[i * 2 + 1]) * f;
  const tx = p[i * 2 + 2] - p[i * 2], ty = p[i * 2 + 3] - p[i * 2 + 1], tl = Math.hypot(tx, ty) || 1;
  return [x, y, tx / tl, ty / tl];
}

// Where the i-th of a line's n records puts out its stem: s along line k,
// the side it curls to (dir) and its length in pixels
export const stemFor = (i, n, k) => ({
  s: 0.1 + 0.85 * ((i + 0.5 + k * 0.37) % n) / n,
  dir: i % 2 ? 1 : -1,
  len: (n > 20 ? 16 : 24) + ((i * 13 + k * 7) % 14),
});
