// ================================================================
// EYE (experiment): an original eye on the outermost sphere.
//
// Preview with ?eye=paint|mould|points and either &photo=1..18 (one of the eye
// images in images/eyes/) or &design=twinkle|reflection|dawn (drawn here).
//   paint   A: the eye is painted onto a shell the size of the sphere
//           (one texture; costs about the same as now)
//   mould   B: the sphere's surface itself rises into the eye: a dense
//           patch takes the image's colours, bright parts lift out of the
//           sphere, and a wire lattice follows the relief
//   points  C: up to 40,000 colored dots fly in from the sphere's surface
//           and settle into the eye (moved on the CPU until they settle)
// Both stay facing you (they don't spin with the world), breathe with the
// sphere, and fade out while a panel is open.
//
// The eyes are drawn here in code: original designs, not any character.
// ================================================================

import * as THREE from "three";

const DESIGNS = ["twinkle", "reflection", "dawn"];
const W = 2048, H = 1024;                 // equirectangular texture: 360° × 180°
const DEG = W / 360;                      // pixels per degree
const FRONT_U = W * 0.25;                 // three.js spheres face +z (the camera) at u = 0.25

export function eyeFromAddress() {
  const q = new URLSearchParams(location.search);
  const mode = q.get("eye");
  if (mode !== "paint" && mode !== "mould" && mode !== "points") return null;
  const design = DESIGNS.includes(q.get("design")) ? q.get("design") : "twinkle";
  // &photo=1..18: one of the eye images in images/eyes/ instead of a drawn eye
  const n = parseInt(q.get("photo"), 10);
  const photo = n >= 1 && n <= 18 ? `images/eyes/eye-${String(n).padStart(2, "0")}.jpg` : null;
  return { mode, design, photo };
}

// Draw the eye centered on the sphere's front, on a transparent equirectangular canvas
function drawEye(design) {
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const g = c.getContext("2d");
  const cx = FRONT_U, cy = H / 2;
  const halfW = 58 * DEG, halfH = 30 * DEG;           // the almond: 116° wide, 60° tall
  const irisR = 22 * DEG;

  const palette = {
    twinkle:    { iris: ["#2a1f5c", "#6b4fc8", "#c9b6ff"], pupil: "#120b26", white: "#f3efe8", lid: "#1b1530" },
    reflection: { iris: ["#10283a", "#2f6f8f", "#9fd0e0"], pupil: "#07131c", white: "#eef0ee", lid: "#0d1a22" },
    dawn:       { iris: ["#3a1d08", "#b8641c", "#f7c873"], pupil: "#160a03", white: "#f5eee2", lid: "#24140a" },
  }[design];

  // The almond outline: two curves meeting at the corners
  const almond = () => {
    g.beginPath();
    g.moveTo(cx - halfW, cy);
    g.bezierCurveTo(cx - halfW * 0.45, cy - halfH * 1.35, cx + halfW * 0.45, cy - halfH * 1.35, cx + halfW, cy);
    g.bezierCurveTo(cx + halfW * 0.45, cy + halfH * 1.2, cx - halfW * 0.45, cy + halfH * 1.2, cx - halfW, cy);
    g.closePath();
  };

  // White, softly shaded toward the corners
  g.save();
  almond(); g.clip();
  // The whites are mostly see-through and fade toward the corners, so the
  // wireframe and the inner spheres show through as the eye's own depth
  const white = g.createRadialGradient(cx, cy, irisR * 0.9, cx, cy, halfW);
  white.addColorStop(0, palette.white + "70"); white.addColorStop(0.7, palette.white + "30"); white.addColorStop(1, palette.white + "00");
  g.fillStyle = white; g.fillRect(cx - halfW, cy - halfH * 1.4, halfW * 2, halfH * 2.8);

  // Iris: a radial gradient, then fine fibers radiating from the pupil
  const irisY = cy - halfH * 0.06;
  const iris = g.createRadialGradient(cx, irisY, irisR * 0.15, cx, irisY, irisR);
  iris.addColorStop(0, palette.iris[2]); iris.addColorStop(0.55, palette.iris[1]); iris.addColorStop(1, palette.iris[0]);
  g.fillStyle = iris; g.beginPath(); g.arc(cx, irisY, irisR, 0, Math.PI * 2); g.fill();
  g.globalAlpha = 0.22;
  for (let i = 0; i < 260; i++) {
    const a = (i / 260) * Math.PI * 2 + Math.sin(i * 12.9) * 0.02;
    const r0 = irisR * (0.32 + 0.05 * Math.sin(i * 3.1)), r1 = irisR * (0.82 + 0.15 * Math.sin(i * 7.7));
    g.strokeStyle = i % 3 ? palette.iris[2] : palette.iris[0];
    g.lineWidth = 1 + (i % 4 === 0);
    g.beginPath(); g.moveTo(cx + Math.cos(a) * r0, irisY + Math.sin(a) * r0); g.lineTo(cx + Math.cos(a) * r1, irisY + Math.sin(a) * r1); g.stroke();
  }
  g.globalAlpha = 1;
  // Limbal ring: the darker edge that makes an iris read as round and alive
  g.strokeStyle = palette.iris[0]; g.lineWidth = irisR * 0.12; g.globalAlpha = 0.8;
  g.beginPath(); g.arc(cx, irisY, irisR * 0.95, 0, Math.PI * 2); g.stroke(); g.globalAlpha = 1;
  // Pupil
  g.fillStyle = palette.pupil; g.beginPath(); g.arc(cx, irisY, irisR * 0.36, 0, Math.PI * 2); g.fill();

  // The light in the eye: each design's own reflection
  if (design === "twinkle") {
    // four-point sparkles, the largest up and to the left
    const sparkle = (x, y, r) => {
      g.fillStyle = "#ffffff";
      g.beginPath();
      g.moveTo(x, y - r); g.quadraticCurveTo(x, y, x + r, y); g.quadraticCurveTo(x, y, x, y + r);
      g.quadraticCurveTo(x, y, x - r, y); g.quadraticCurveTo(x, y, x, y - r); g.fill();
    };
    sparkle(cx - irisR * 0.38, irisY - irisR * 0.4, irisR * 0.34);
    sparkle(cx + irisR * 0.42, irisY + irisR * 0.36, irisR * 0.16);
    sparkle(cx + irisR * 0.1, irisY - irisR * 0.62, irisR * 0.09);
  } else if (design === "reflection") {
    // a window of light, with a small figure standing in it
    const wx = cx - irisR * 0.62, wy = irisY - irisR * 0.58, ww = irisR * 0.62, wh = irisR * 0.5;
    g.globalAlpha = 0.78; g.fillStyle = "#e9f6fb"; g.fillRect(wx, wy, ww, wh);
    g.globalAlpha = 1; g.strokeStyle = "#7fb3c6"; g.lineWidth = 3;
    g.beginPath(); g.moveTo(wx + ww / 2, wy); g.lineTo(wx + ww / 2, wy + wh); g.moveTo(wx, wy + wh / 2); g.lineTo(wx + ww, wy + wh / 2); g.stroke();
    g.fillStyle = "#0e2230";
    const fx = wx + ww * 0.72, fy = wy + wh * 0.98;
    g.beginPath(); g.arc(fx, fy - wh * 0.62, wh * 0.1, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.moveTo(fx - wh * 0.16, fy); g.quadraticCurveTo(fx, fy - wh * 0.7, fx + wh * 0.16, fy); g.fill();
    g.fillStyle = "#ffffff"; g.beginPath(); g.arc(cx + irisR * 0.44, irisY + irisR * 0.4, irisR * 0.07, 0, Math.PI * 2); g.fill();
  } else {
    // dawn: a soft horizon reflected across the upper iris, sun just above it
    const hy = irisY - irisR * 0.18;
    const sky = g.createLinearGradient(0, irisY - irisR, 0, hy);
    sky.addColorStop(0, "rgba(255,245,220,0)"); sky.addColorStop(1, "rgba(255,236,200,0.55)");
    g.save(); g.beginPath(); g.arc(cx, irisY, irisR * 0.92, 0, Math.PI * 2); g.clip();
    g.fillStyle = sky; g.fillRect(cx - irisR, irisY - irisR, irisR * 2, hy - (irisY - irisR));
    g.strokeStyle = "rgba(255,240,210,0.8)"; g.lineWidth = 3;
    g.beginPath(); g.moveTo(cx - irisR, hy); g.quadraticCurveTo(cx, hy - irisR * 0.08, cx + irisR, hy); g.stroke();
    g.restore();
    g.fillStyle = "#fffaf0"; g.beginPath(); g.arc(cx - irisR * 0.3, hy - irisR * 0.2, irisR * 0.13, 0, Math.PI * 2); g.fill();
  }

  // Upper lid's shadow on the eye, for depth
  const shade = g.createLinearGradient(0, cy - halfH * 1.1, 0, cy - halfH * 0.2);
  shade.addColorStop(0, "rgba(0,0,0,0.3)"); shade.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = shade; g.fillRect(cx - halfW, cy - halfH * 1.4, halfW * 2, halfH * 1.2);
  g.restore();

  // Lids: a heavier upper line with lashes, a light lower line
  g.strokeStyle = palette.lid; g.lineCap = "round"; g.globalAlpha = 0.85;
  g.lineWidth = 14;
  g.beginPath(); g.moveTo(cx - halfW, cy); g.bezierCurveTo(cx - halfW * 0.45, cy - halfH * 1.35, cx + halfW * 0.45, cy - halfH * 1.35, cx + halfW, cy); g.stroke();
  g.lineWidth = 5; g.globalAlpha = 0.7;
  g.beginPath(); g.moveTo(cx - halfW * 0.9, cy + halfH * 0.12); g.bezierCurveTo(cx - halfW * 0.45, cy + halfH * 1.2, cx + halfW * 0.45, cy + halfH * 1.2, cx + halfW * 0.92, cy + halfH * 0.1); g.stroke();
  g.globalAlpha = 1; g.lineWidth = 7;
  for (let i = 0; i < 7; i++) {                       // a few lashes at the outer corner
    const s = 0.62 + i * 0.055;
    const x = cx + halfW * (s * 1.1 - 0.12), y = cy - halfH * 1.02 * Math.sin(Math.PI * (1 - (s * 0.9))) ;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + 18 + i * 3, y - 22 + i * 2.5); g.stroke();
  }
  return c;
}

// A photo centered on the sphere's front, about 110° wide, with its edges
// fading out in an oval so it melts into the wireframe instead of a hard frame
function drawPhoto(img) {
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const g = c.getContext("2d");
  const w = 110 * DEG, h = w * img.naturalHeight / img.naturalWidth;
  const x = FRONT_U - w / 2, y = H / 2 - h / 2;
  g.imageSmoothingQuality = "high";
  g.drawImage(img, x, y, w, h);
  // keep only an oval in the middle, softly feathered
  const mask = document.createElement("canvas");
  mask.width = W; mask.height = H;
  const m = mask.getContext("2d");
  m.translate(FRONT_U, H / 2);
  m.scale(1, h / w);
  const fade = m.createRadialGradient(0, 0, w * 0.3, 0, 0, w * 0.5);
  fade.addColorStop(0, "rgba(0,0,0,1)");
  fade.addColorStop(1, "rgba(0,0,0,0)");
  m.fillStyle = fade;
  m.fillRect(-w, -w, w * 2, w * 2);
  g.globalCompositeOperation = "destination-in";
  g.drawImage(mask, 0, 0);
  return c;
}

const loadImage = (src) => new Promise((ok, fail) => { const i = new Image(); i.onload = () => ok(i); i.onerror = fail; i.src = src; });

// How far each part of the eye rises out of the sphere: bright parts (the
// star, the highlights) rise most, so the image becomes a relief
const DEPTH = 0.22;
const lift = (data, i) => {
  const lum = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
  return DEPTH * lum * lum * (data[i + 3] / 255);
};

// Equirectangular pixel → a point on a sphere of radius r (matches SphereGeometry's UVs)
function pointOn(u, v, r, out) {
  const phi = u * Math.PI * 2;                       // around
  const theta = v * Math.PI;                         // from the top
  out[0] = -r * Math.cos(phi) * Math.sin(theta);
  out[1] = r * Math.cos(theta);
  out[2] = r * Math.sin(phi) * Math.sin(theta);
}

export function createEye(scene, radius, choice) {
  const group = new THREE.Group();
  scene.add(group);
  let material = null, fullOpacity = 1;
  let settle = null;                                 // points: per-frame gathering, until it's done
  const ready = choice.photo ? loadImage(choice.photo).then(drawPhoto) : Promise.resolve(drawEye(choice.design));
  ready.then((canvas) => { build(canvas, choice.mode); fullOpacity = material.opacity; material.opacity = 0; }).catch(() => {});

  function build(canvas, mode) {

  if (mode === "mould") {
    // A dense patch of the sphere's front: every point takes the image's
    // colour and rises by its brightness; a coarser wire lattice follows the
    // same relief, so the mesh itself visibly moulds into the eye
    const data = canvas.getContext("2d").getImageData(0, 0, W, H).data;
    const phone = matchMedia("(max-width: 800px)").matches;
    const patch = (wide, tall) => new THREE.SphereGeometry(radius, wide, tall,
      Math.PI / 2 - THREE.MathUtils.degToRad(64), THREE.MathUtils.degToRad(128),   // around the front
      THREE.MathUtils.degToRad(36), THREE.MathUtils.degToRad(108));                 // from above to below the equator
    const mould = (geometry, withColor) => {
      const pos = geometry.attributes.position.array;
      const col = withColor ? new Float32Array((pos.length / 3) * 4) : null;
      for (let k = 0; k < pos.length; k += 3) {
        const x = pos[k], y = pos[k + 1], z = pos[k + 2];
        const u = ((Math.atan2(z, -x) / (Math.PI * 2)) + 1) % 1;      // back to the image's coordinates
        const v = Math.acos(Math.max(-1, Math.min(1, y / radius))) / Math.PI;
        const i = (Math.min(H - 1, Math.round(v * H)) * W + Math.min(W - 1, Math.round(u * W))) * 4;
        const scale = (radius * 1.003 + lift(data, i)) / radius;
        pos[k] = x * scale; pos[k + 1] = y * scale; pos[k + 2] = z * scale;
        if (col) {
          const j = (k / 3) * 4;
          col[j] = (data[i] / 255) ** 2.2; col[j + 1] = (data[i + 1] / 255) ** 2.2; col[j + 2] = (data[i + 2] / 255) ** 2.2;
          col[j + 3] = data[i + 3] / 255;                              // the oval's soft edge
        }
      }
      if (col) geometry.setAttribute("color", new THREE.BufferAttribute(col, 4));
      return geometry;
    };
    const skin = mould(patch(phone ? 180 : 360, phone ? 150 : 300), true);
    material = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.95, depthWrite: false, side: THREE.DoubleSide });
    const surface = new THREE.Mesh(skin, material);
    surface.renderOrder = 10;
    const lattice = new THREE.Mesh(mould(patch(72, 60), false),
      new THREE.MeshBasicMaterial({ color: "#cfe7ff", wireframe: true, transparent: true, opacity: 0.12, depthWrite: false }));
    lattice.renderOrder = 11;
    group.add(surface, lattice);
  } else if (mode === "paint") {
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    material = new THREE.MeshBasicMaterial({ map: texture, transparent: true, opacity: 0.9, depthWrite: false });
    const shell = new THREE.Mesh(new THREE.SphereGeometry(radius * 1.002, 96, 64), material);
    shell.renderOrder = 10;
    group.add(shell);
  } else {
    // Sample the eye's pixels into dots: denser where the eye is detailed
    const data = canvas.getContext("2d").getImageData(0, 0, W, H).data;
    const phone = matchMedia("(max-width: 800px)").matches;
    const MAX = phone ? 15000 : 40000;
    const picks = [];
    for (let y = 0; y < H; y += 2) for (let x = Math.round(W * 0.07); x < W * 0.43; x += 2) {
      const i = (y * W + x) * 4;
      const alpha = data[i + 3] / 255;
      if (alpha > 0.15 && Math.random() < alpha * alpha) picks.push(i);   // solid parts get the most dots
    }
    const n = Math.min(MAX, picks.length);
    const goal = new Float32Array(n * 3), from = new Float32Array(n * 3), pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
    const p = [0, 0, 0];
    for (let k = 0; k < n; k++) {
      const i = picks[Math.floor((k / n) * picks.length + Math.random() * (picks.length / n))] ?? picks[k];
      const x = (i / 4) % W, y = Math.floor(i / 4 / W);
      pointOn(x / W, y / H, radius * 1.004 + lift(data, i), p);
      goal.set(p, k * 3);
      pointOn(Math.random(), Math.acos(2 * Math.random() - 1) / Math.PI, radius, p);   // start anywhere on the sphere
      from.set(p, k * 3); pos.set(p, k * 3);
      col[k * 3] = (data[i] / 255) ** 2.2; col[k * 3 + 1] = (data[i + 1] / 255) ** 2.2; col[k * 3 + 2] = (data[i + 2] / 255) ** 2.2;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(col, 3));
    material = new THREE.PointsMaterial({ size: phone ? 0.05 : 0.035, vertexColors: true, transparent: true, opacity: 0.95, depthWrite: false });
    const points = new THREE.Points(geometry, material);
    points.renderOrder = 10;
    group.add(points);
    const delays = new Float32Array(n).map(() => Math.random() * 0.9);
    const DURATION = 2.6;
    let start = null;
    settle = (t) => {
      start ??= t;
      const e = t - start;
      if (e > DURATION + 1) { pos.set(goal); geometry.attributes.position.needsUpdate = true; settle = null; return; }
      for (let k = 0; k < n; k++) {
        let a = Math.min(1, Math.max(0, (e - delays[k]) / DURATION));
        a = 1 - (1 - a) ** 3;                          // ease out: fast, then settling
        const j = k * 3;
        pos[j] = from[j] + (goal[j] - from[j]) * a;
        pos[j + 1] = from[j + 1] + (goal[j + 1] - from[j + 1]) * a;
        pos[j + 2] = from[j + 2] + (goal[j + 2] - from[j + 2]) * a;
      }
      geometry.attributes.position.needsUpdate = true;
    };
  }

  }

  return {
    // breathe: the sphere's scale; open: is a panel open (then fade out)
    update(t, breathe, open) {
      if (!material) return;
      group.scale.setScalar(breathe);
      const target = open ? 0 : fullOpacity;
      material.opacity += (target - material.opacity) * 0.08;
      group.visible = material.opacity > 0.01;
      settle?.(t);
    },
  };
}
