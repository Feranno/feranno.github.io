// ================================================================
// FORKS: the trunk-and-forks shape, shared by its drawing (js/environment.js)
// and by the chase that runs on it (js/chase.js), so a figure standing on
// fork k at u is on the drawn line there and a card's light hangs where the
// chase thinks it does. Pure: no page, no clock; node can import it.
// ================================================================

export const N = 140;                                    // points along each drawn line

export const smooth = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };

// Control points for fork k of K at time t on a W by H page whose left x0
// pixels are covered (the list panel). One shared trunk from the left splits
// into one fork per group; two groups split up and down, mirrored. Shaped to
// leave the right of the page, where cards open (45% across, 120px down),
// readable. u = j / 8 runs from the trunk's start to past the right edge.
export function trunkControls(k, t, W, H, K, x0 = 0) {
  const w = W - x0, mid = (K - 1) / 2, o = [x0 + w * 0.04, H * 0.5], pts = [];
  const end = K === 2 ? H * (k ? 0.74 : 0.26) : H * (K > 1 ? 0.26 + 0.5 * k / (K - 1) : 0.5);
  const spread = 0.2 + 0.08 * Math.abs(k - mid);
  for (let j = 0; j <= 8; j++) {
    const u = j / 8, b = smooth((u - spread) / 0.38);
    pts.push([o[0] + (x0 + w * 1.04 - o[0]) * u, (o[1] + (k - mid) * 2.2 * (1 - b)) * (1 - b) + end * b + Math.sin(t * 0.3 + k) * H * 0.008 * b]);
  }
  return pts;
}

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
