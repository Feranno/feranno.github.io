// ================================================================
// EYE (experiment, eye-experiments branch only): the spheres become an
// eye for a moment, then go back to being spheres.
//
// Loaded only when the eye is about to appear (main.js). It then:
//   - reshapes the six spheres on the graphics card: the outermost becomes
//     the eyeball, the next a clear dome (cornea), the inner ones gather
//     into the iris, which a shader paints (iris, clouds, specks, a
//     pulsing star, highlights), in the site's thin-line and dot style;
//   - adds eyelids and lashes made of the same soft dots as the orbit
//     rings, and blinks now and then;
//   - follows the pointer with the iris; hovering a section tints the iris
//     that section's colour and turns the star toward it; opening a
//     section dilates the pupil and the eye melts back into spheres.
//
// Original designs (palettes nova, tide, verdant), not any character.
// Reduced motion: the spheres keep their shape; the eye fades in and out.
// ================================================================

import * as THREE from "three";
import { state } from "./state.js";
import { SECTIONS } from "./content.js";
import { sectionColor, getTheme, palette } from "./theme.js";
import { sectionFromMenu } from "./panel.js";
import { REDUCED_MOTION } from "./config.js";

export const PALETTES = {
  nova:    { top: "#2a0a4a", bottom: "#ff6fc4", a1: "#ffb347", a2: "#7fd6ff", star: "#fff4fd", glow: "#ff5cc8", rays: 6, sharp: 14 },
  tide:    { top: "#06204a", bottom: "#4fe3e0", a1: "#c08cff", a2: "#ffd56b", star: "#f2feff", glow: "#38c6ff", rays: 8, sharp: 22 },
  verdant: { top: "#0c2626", bottom: "#b8f25e", a1: "#ffe36b", a2: "#62c9ff", star: "#fbffe6", glow: "#d6ff4a", rays: 6, sharp: 10 },
};

const SHOW_S = 1.6, HIDE_S = 1.1, DILATE_S = 0.45;

export function initEye({ world, camera, spheres, rings, sparks }, onFrame) {
  const phone = matchMedia("(max-width: 800px)").matches;
  const byRank = [...spheres].sort((a, b) => b.section.radius - a.section.radius);
  const R = byRank[0].section.radius;
  const ZI = R * 0.8, IRIS_R = R * 0.47;                     // the iris plane, and the iris's half-height
  const CORNEA = { cz: R * 0.39, r: R * 0.66 };

  // ---------- Morph targets, on the graphics card ----------
  // Each sphere point gets an "aEye" position; one number, uMorph, blends
  // every sphere between its own shape and the eye at no per-frame cost.
  const uMorph = { value: 0 };
  function target(rank, d) {
    const theta = Math.acos(Math.max(-1, Math.min(1, d[2]))), a = Math.atan2(d[1], d[0]);
    const front = theta <= Math.PI / 2;
    const f = front ? theta / (Math.PI / 2) : (Math.PI - theta) / (Math.PI / 2);
    if (rank === 0) return [d[0] * R, d[1] * R, d[2] * R];                       // eyeball
    if (rank === 1) {                                                             // cornea dome
      if (front) {
        const top = Math.acos((ZI - CORNEA.cz) / CORNEA.r), al = f * top;
        return [CORNEA.r * Math.sin(al) * Math.cos(a), CORNEA.r * Math.sin(al) * Math.sin(a), CORNEA.cz + CORNEA.r * Math.cos(al)];
      }
      const rim = Math.sqrt(CORNEA.r ** 2 - (ZI - CORNEA.cz) ** 2);
      return [rim * f * Math.cos(a), rim * f * Math.sin(a), ZI - 0.01];
    }
    if (rank === 2) return [IRIS_R * f * Math.cos(a) / 1.2, IRIS_R * f * Math.sin(a), front ? ZI + 0.04 * (1 - f * f) : ZI - 0.02];
    return [0.02 * f * Math.cos(a), 0.02 * f * Math.sin(a), ZI];                 // inner spheres gather
  }
  const morphable = [];
  byRank.forEach((sphere, rank) => {
    for (const mesh of [sphere.glow, sphere.wire]) {
      const pos = mesh.geometry.attributes.position.array, eye = new Float32Array(pos.length);
      for (let k = 0; k < pos.length; k += 3) {
        const len = Math.hypot(pos[k], pos[k + 1], pos[k + 2]) || 1;
        eye.set(target(rank, [pos[k] / len, pos[k + 1] / len, pos[k + 2] / len]), k);
      }
      mesh.geometry.setAttribute("aEye", new THREE.BufferAttribute(eye, 3));
      mesh.material.onBeforeCompile = (shader) => {
        shader.uniforms.uMorph = uMorph;
        shader.vertexShader = shader.vertexShader
          .replace("#include <common>", "#include <common>\nattribute vec3 aEye;\nuniform float uMorph;")
          .replace("#include <begin_vertex>", "vec3 transformed = mix(position, aEye, uMorph);");
      };
      mesh.material.customProgramCacheKey = () => "eye-morph";
      mesh.material.needsUpdate = true;
      morphable.push({ mesh, rank, wire: mesh === sphere.wire });
    }
  });

  // ---------- The iris: a shader in the site's line-and-dot style ----------
  const uniforms = {
    uT: { value: 0 }, uO: { value: 0 }, uR: { value: IRIS_R }, uDilate: { value: 0 }, uStarTurn: { value: 0 }, uTint: { value: 0 },
    cTop: { value: new THREE.Color() }, cBot: { value: new THREE.Color() }, cA1: { value: new THREE.Color() }, cA2: { value: new THREE.Color() },
    cStar: { value: new THREE.Color() }, cGlow: { value: new THREE.Color() }, cTint: { value: new THREE.Color() }, uRays: { value: 6 }, uSharp: { value: 14 },
  };
  const irisGeo = new THREE.SphereGeometry(1, phone ? 64 : 112, phone ? 64 : 112);
  { // place it straight at its eye shape
    const pos = irisGeo.attributes.position.array;
    for (let k = 0; k < pos.length; k += 3) pos.set(target(2, [pos[k], pos[k + 1], pos[k + 2]]), k);
  }
  const iris = new THREE.Mesh(irisGeo, new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: `varying vec2 vP; uniform float uR;
      void main() { vP = position.xy / uR; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `varying vec2 vP;
      uniform float uT, uO, uDilate, uStarTurn, uTint, uRays, uSharp;
      uniform vec3 cTop, cBot, cA1, cA2, cStar, cGlow, cTint;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
      float fbm(vec2 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * noise(p); p *= 2.03; a *= 0.5; } return s; }
      float blob(vec2 q, vec2 c, vec2 s, float rot) { vec2 d = q - c; float cs = cos(rot), sn = sin(rot);
        d = vec2(cs * d.x - sn * d.y, sn * d.x + cs * d.y) / s; return smoothstep(1.0, 0.55, length(d)); }
      void main() {
        vec2 q = vP * vec2(1.2, 1.0);
        float r = length(q), ang = atan(q.y, q.x);
        float edge = smoothstep(1.0, 0.95, r);
        if (edge <= 0.0) discard;
        vec3 bot = mix(cBot, cTint, uTint * 0.75), a2c = mix(cA2, cTint, uTint * 0.5);
        vec3 col = mix(bot, cTop, smoothstep(-0.95, 0.7, q.y));
        float inner = smoothstep(1.0, 0.25, r);
        col = mix(col, cA1, smoothstep(0.52, 0.82, fbm(q * 2.4 + vec2(0.0, uT * 0.06))) * 0.55 * inner);
        col = mix(col, a2c, smoothstep(0.55, 0.85, fbm(q * 3.2 - vec2(uT * 0.05, 0.0) + 7.0)) * 0.5 * inner);
        float fibre = smoothstep(0.93, 1.0, sin(ang * 72.0 + noise(vec2(ang * 9.0, r * 4.0)) * 3.0));
        col += fibre * 0.16 * smoothstep(0.95, 0.4, r) * smoothstep(0.25, 0.45, r);
        vec2 g = q * 28.0, id = floor(g), f = fract(g) - 0.5;
        float h = hash(id), tw = 0.5 + 0.5 * sin(uT * 3.0 + h * 50.0);
        col += step(0.84, h) * smoothstep(0.22, 0.0, length(f)) * tw * smoothstep(0.98, 0.35, r);
        col *= mix(1.0, 0.38, smoothstep(0.2, 0.95, q.y));
        col = mix(col, cTop * 0.3, smoothstep(0.8, 0.97, r));
        float dots = smoothstep(0.35, 0.0, length(vec2(fract(ang / 6.2832 * 64.0) - 0.5, (r - 0.86) * 18.0)));
        col += dots * 0.35;
        float pupil = 0.27 + 0.5 * uDilate;
        col = mix(col, cTop * 0.15, smoothstep(pupil + 0.08, pupil - 0.06, length(q * vec2(1.0, 0.92))) * (0.8 + 0.2 * uDilate));
        float pulse = (0.8 + 0.16 * sin(uT * 2.4) + 0.05 * sin(uT * 6.3)) * (1.0 - 0.7 * uDilate);
        float ray = pow(abs(cos((ang - uStarTurn + 0.05 * sin(uT * 0.8)) * uRays * 0.5)), uSharp);
        float sr = r / (0.92 * pulse + 0.001);
        float star = pow(ray * smoothstep(1.0, 0.0, sr), 1.3), core = exp(-sr * sr * 30.0);
        col += mix(cGlow, cTint, uTint * 0.6) * exp(-sr * sr * 3.5) * 0.6 * pulse;
        col = mix(col, cStar, clamp(star * 1.7 + core * 1.2, 0.0, 1.0));
        col = mix(col, vec3(1.0), max(blob(q, vec2(-0.45, 0.5), vec2(0.2, 0.15), -0.4), blob(q, vec2(0.5, -0.45), vec2(0.075, 0.075), 0.0)) * 0.95);
        col = mix(col, cA1 * 1.15, blob(q, vec2(0.55, 0.12), vec2(0.14, 0.045), 1.2) * 0.9);
        col = mix(col, a2c * 1.15, blob(q, vec2(0.38, -0.62), vec2(0.12, 0.04), 0.5) * 0.85);
        gl_FragColor = vec4(col, edge * uO);
        #include <colorspace_fragment>
      }`,
  }));
  iris.renderOrder = 20;
  const gaze = new THREE.Group();                // turns the iris toward the pointer
  gaze.add(iris);
  world.add(gaze);

  // ---------- Lids and lashes, in orbit-ring dots ----------
  const dot = (() => {
    const c = document.createElement("canvas"); c.width = c.height = 64;
    const g = c.getContext("2d"), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.3, "rgba(255,255,255,0.8)"); gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  })();
  const onFront = (x, y, lift = 0.08) => [x, y, Math.sqrt(Math.max(0, R * R - x * x - y * y)) + lift];
  const lidCurve = (t, up) => [t * R * 0.82, (up ? R * 0.55 : -R * 0.47) * (1 - t * t) + R * 0.04 * t];
  const N = 90, upper = new Float32Array(N * 3), lower = new Float32Array(N * 3), closed = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const t = (i / (N - 1)) * 2 - 1;
    const [ux, uy] = lidCurve(t, true), [lx, ly] = lidCurve(t, false);
    upper.set(onFront(ux, uy), i * 3); lower.set(onFront(lx, ly), i * 3);
    closed.set(onFront(lx, ly * 0.2), i * 3);       // where the upper lid lands in a blink
  }
  const lashes = [];                                // short strokes off the outer half of the upper lid
  for (let k = 0; k < 7; k++) {
    const [x, y] = lidCurve(0.35 + k * 0.09, true);
    for (let s = 1; s <= 5; s++) lashes.push(...onFront(x + s * 0.06 * (1 + k * 0.08), y + s * 0.07, 0.08 + s * 0.02));
  }
  const upperNow = Float32Array.from(upper), lashBase = new Float32Array(lashes), lashNow = Float32Array.from(lashBase);
  const upperGeo = new THREE.BufferGeometry(); upperGeo.setAttribute("position", new THREE.BufferAttribute(upperNow, 3));
  const lowerGeo = new THREE.BufferGeometry(); lowerGeo.setAttribute("position", new THREE.BufferAttribute(lower, 3));
  const lashGeo = new THREE.BufferGeometry(); lashGeo.setAttribute("position", new THREE.BufferAttribute(lashNow, 3));
  const lidHalo = new THREE.PointsMaterial({ size: 0.3, map: dot, transparent: true, opacity: 0, depthWrite: false });
  const lidCore = new THREE.PointsMaterial({ size: 0.09, map: dot, transparent: true, opacity: 0, depthWrite: false });
  const lids = new THREE.Group();
  for (const geo of [upperGeo, lowerGeo, lashGeo]) lids.add(new THREE.Points(geo, lidHalo), new THREE.Points(geo, lidCore));
  for (const p of lids.children) { p.renderOrder = 21; p.frustumCulled = false; }
  world.add(lids);

  // ---------- Showing, hiding, reacting ----------
  let shown = 0, goal = 0, dilate = 0, closing = false, wasOpen = false;
  let nextBlink = 3 + Math.random() * 3, blink = 0, tint = 0;
  const gazeNow = { x: 0, y: 0 }, starNow = { a: 0 };
  const want = new THREE.Color(), projected = new THREE.Vector3();
  let onHidden = null;

  function setPalette(name) {
    const P = PALETTES[name] ?? PALETTES.nova;
    uniforms.cTop.value.set(P.top); uniforms.cBot.value.set(P.bottom); uniforms.cA1.value.set(P.a1); uniforms.cA2.value.set(P.a2);
    uniforms.cStar.value.set(P.star); uniforms.cGlow.value.set(P.glow); uniforms.uRays.value = P.rays; uniforms.uSharp.value = P.sharp;
  }

  // Where should the star point? At the hovered menu item if there is one, else at the pointer
  function starAngle() {
    projected.set(0, 0, ZI).applyMatrix4(world.matrixWorld).project(camera);
    const cx = (projected.x + 1) / 2 * innerWidth, cy = (1 - projected.y) / 2 * innerHeight;
    let tx = (state.mouse.x + 1) / 2 * innerWidth, ty = (1 - state.mouse.y) / 2 * innerHeight;
    const button = [...document.querySelectorAll("nav button")].find((b) => sectionFromMenu(b) === state.hovered);
    if (button) { const r = button.getBoundingClientRect(); tx = r.left + r.width / 2; ty = r.top + r.height / 2; }
    return Math.atan2(-(ty - cy), tx - cx);
  }

  onFrame((t, dt) => {
    const speed = goal > shown ? 1 / SHOW_S : 1 / HIDE_S;
    shown = Math.max(0, Math.min(1, shown + Math.sign(goal - shown) * dt * speed));
    if (shown === 0 && goal === 0) {
      if (closing) { closing = false; onHidden?.(); }
      iris.visible = lids.visible = false;
      uMorph.value = 0;
      return;                                       // nothing extra drawn or computed while hidden
    }
    iris.visible = lids.visible = true;
    const e = shown * shown * (3 - 2 * shown);
    uMorph.value = REDUCED_MOTION ? 0 : e;

    // face the camera as an eye; the spheres keep their spin otherwise
    world.rotation.x *= 1 - e;
    world.rotation.y *= 1 - e;

    // recolour the spheres: a white eyeball, a nearly clear cornea, inner spheres fade out
    const light = getTheme() === "light";
    for (const { mesh, rank, wire } of morphable) {
      const m = mesh.material;
      if (rank === 0) {
        want.set(light ? "#5c5c5c" : "#e6ebf5");
        m.color.lerp(want, e);
        m.opacity += ((wire ? 0.16 : 0.08) - m.opacity) * e;
      } else if (rank === 1) m.opacity *= 1 - 0.75 * e;
      else m.opacity *= 1 - e;
    }
    for (const ring of rings) ring.visible = e < 0.6;
    sparks.visible = sparks.visible && e < 0.3;

    // the iris follows the pointer, tints to the hovered section, and the star turns to it
    const k = Math.min(1, dt * 5);
    gazeNow.x += (state.mouse.x * 0.22 - gazeNow.x) * k;
    gazeNow.y += (state.mouse.y * 0.16 - gazeNow.y) * k;
    gaze.rotation.set(-gazeNow.y, gazeNow.x, 0);
    const hovered = state.hovered;
    tint += ((hovered ? 1 : 0) - tint) * Math.min(1, dt * 4);
    if (hovered) uniforms.cTint.value.set(sectionColor(hovered, SECTIONS));
    const aim = starAngle(), diff = Math.atan2(Math.sin(aim - starNow.a), Math.cos(aim - starNow.a));
    starNow.a += diff * Math.min(1, dt * 3);
    uniforms.uStarTurn.value = hovered ? starNow.a : 0.05 * Math.sin(t * 0.5);
    uniforms.uTint.value = tint;

    // opening a section: the pupil opens and the eye melts back into spheres
    const open = Boolean(state.current);
    if (open && !wasOpen && goal === 1) { hide(); dilate = 0.001; }
    wasOpen = open;
    if (dilate > 0) dilate = Math.min(1, dilate + dt / DILATE_S);
    uniforms.uDilate.value = dilate;

    uniforms.uT.value = t;
    uniforms.uO.value = Math.max(0, (e - 0.3) / 0.7);
    const dots = palette().dots;
    lidHalo.color.set(dots.color); lidCore.color.set(dots.color);
    lidHalo.opacity = dots.halo * 1.4 * e; lidCore.opacity = dots.core * e;

    // a blink now and then: the upper lid sweeps down and back
    nextBlink -= dt;
    if (nextBlink <= 0 && !REDUCED_MOTION) { blink = 0.0001; nextBlink = 4 + Math.random() * 4; }
    if (blink > 0) {
      blink += dt / 0.28;
      const b = blink < 0.5 ? blink * 2 : Math.max(0, 2 - blink * 2);
      for (let j = 0; j < upperNow.length; j++) upperNow[j] = upper[j] + (closed[j] - upper[j]) * b;
      for (let j = 0; j < lashNow.length; j += 3) { lashNow[j] = lashBase[j]; lashNow[j + 1] = lashBase[j + 1] - b * R * 0.5; lashNow[j + 2] = lashBase[j + 2]; }
      upperGeo.attributes.position.needsUpdate = lashGeo.attributes.position.needsUpdate = true;
      uniforms.uO.value *= 1 - 0.85 * b;
      if (blink >= 1) blink = 0;
    }
  });

  function show(name) { setPalette(name); dilate = 0; goal = 1; closing = false; }
  function hide() { if (goal === 1) { goal = 0; closing = true; } }
  return {
    show, hide,
    get visible() { return goal === 1; },
    set onHidden(fn) { onHidden = fn; },
  };
}
