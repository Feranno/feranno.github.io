// Shared 3D engine for the three tour drafts.
// The chip is drawn from chip.json (pulled out of the real GDS). Every view is a "state":
// where the camera is, and how visible each group of parts is. apply(state) flies there.
import * as THREE from "../../../js/vendor/three.js";

const Color = new THREE.MeshBasicMaterial().color.constructor; // the site build of three.js does not export Color
const KIND_NAMES = ["fill", "logic", "ff", "delay", "clock"];
export const SPACER_COLOURS = { decap: 0x3fbfa8, tap: 0xe0605a, fill: 0x7a7f8a };
export const KIND_COLOURS = { fill: 0x6b6f78, logic: 0x5b8def, ff: 0xf2b134, delay: 0x9b7be0, clock: 0x4cc9a0 };
const NEUTRAL = 0x8a8f99;
// heights in µm-ish scene units (the real stack is under 5 µm; "lift" stretches it)
const Z = { die: [-0.6, 0], cell: [0, 0.5], rail: [0.5, 0.58], m2: [0.9, 0.96], m3: [1.3, 1.36], m4: [1.7, 1.8], pin: [1.7, 2.6] };
const DETAIL = [ // the flip-flop's own layers, bottom to top, and their colours (as in the video)
  { key: "diffusion", name: "silicon", colour: 0x3fae5a, z: [0, 0.06] },
  { key: "polysilicon", name: "gates", colour: 0xd8453f, z: [0.07, 0.14] },
  { key: "local interconnect", name: "local wiring", colour: 0x9a70d0, z: [0.2, 0.28] },
  { key: "metal 1", name: "metal wiring", colour: 0x4f86e8, z: [0.34, 0.42] },
];

const EXPLODE = 0.35; // how far apart the flip-flop's layers lift
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a, b, t) => a + (b - a) * t;

// One BufferGeometry of boxes (or flat tops). `rects` is a flat list x, y, w, h, x, y, w, h… in chip µm,
// or an array of [x, y, w, h]. Writes straight into typed arrays: no small arrays per vertex.
const SHADES = [1, 0.62, 0.78, 0.62, 0.78];
function boxes(rects, z0, z1, { sides = true, W, H }) {
  const flat = Array.isArray(rects[0]) ? rects.flat() : rects;
  const n = flat.length / 4, per = sides ? 20 : 4, tri = sides ? 10 : 2;
  const pos = new Float32Array(n * per * 3), col = new Float32Array(n * per * 3), idx = new Uint32Array(n * tri * 3);
  let v = 0, f = 0, p = 0;
  const vert = (x, y, z, shade) => { pos[p] = x; pos[p + 1] = y; pos[p + 2] = z; col[p] = col[p + 1] = col[p + 2] = shade; p += 3; v++; };
  const quad = () => { idx[f++] = v - 4; idx[f++] = v - 3; idx[f++] = v - 2; idx[f++] = v - 4; idx[f++] = v - 2; idx[f++] = v - 1; };
  for (let i = 0; i < flat.length; i += 4) {
    const ax = flat[i] - W / 2, az = H / 2 - flat[i + 1], bx = ax + flat[i + 2], bz = az - flat[i + 3];
    // top: (a,a) (a,b) (b,b) (b,a)
    vert(ax, z1, az, 1); vert(ax, z1, bz, 1); vert(bx, z1, bz, 1); vert(bx, z1, az, 1); quad();
    if (!sides) continue;
    const c = [[ax, az], [bx, az], [bx, bz], [ax, bz]];
    for (let s = 0; s < 4; s++) {
      const [x0, q0] = c[s], [x1, q1] = c[(s + 1) % 4], sh = SHADES[s + 1];
      vert(x0, z0, q0, sh); vert(x0, z1, q0, sh); vert(x1, z1, q1, sh); vert(x1, z0, q1, sh); quad();
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  return g;
}
const microns = (a) => Float32Array.from(a, (v) => v / 100); // the JSON stores hundredths of a µm

// opts (all optional, for the recorded tour in tools/chip-tour/):
//   ffAt     [x, y] in chip µm: show the flip-flop close-up at another dfxtp_2 than the one in chip.json
//   manual   true: no animation loop; call api.tick(dt) to draw each frame (fixed steps for recording)
//   pixelRatio  the renderer's pixel ratio (default: the screen's, at most 2)
export async function createChip(container, dataUrl = "chip.json", opts = {}) {
  const data = await (await fetch(dataUrl)).json();
  const [W, H] = data.die;
  const toScene = (x, y) => [x - W / 2, -(y - H / 2)];
  const B = (rects, z, opts = {}) => boxes(rects, z[0], z[1], { ...opts, W, H });

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(opts.pixelRatio ?? Math.min(devicePixelRatio, 2));
  renderer.setClearColor(0x0b0d17);
  container.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.05, 5000);
  const world = new THREE.Group(); scene.add(world);          // world.scale.y = "lift"

  const groups = {}; // name -> { mesh(es), opacity current/target, colour current/target }
  function addGroup(name, geom, colour, { opacity = 1, parent = world } = {}) {
    const mat = new THREE.MeshBasicMaterial({ color: colour, vertexColors: true, transparent: true, opacity, depthWrite: true, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(geom, mat); mesh.visible = opacity > 0; parent.add(mesh);
    groups[name] = { mesh, mat, o: opacity, c: new Color(colour) };
    return mesh;
  }

  // die and parts
  addGroup("die", B([0, 0, W, H], Z.die), 0x1c1f26);
  // cells: kind, x, y, w, h (x, y, w, h in hundredths of a µm). Kinds 5 and 6 (decap, tap) are spacers
  // too: they join the "fill" group, and each spacer type also gets its own group for the deeper shot.
  const byKind = KIND_NAMES.map(() => []);
  const spacers = { fill: [], decap: [], tap: [] };
  let xMin = Infinity, xMax = -Infinity, rowMin = Infinity, rowMax = -Infinity;
  for (let i = 0; i < data.cells.length; i += 5) {
    const c = data.cells, x = c[i + 1] / 100, y = c[i + 2] / 100, w = c[i + 3] / 100;
    const k = c[i], h = c[i + 4] / 100;
    byKind[k >= 5 ? 0 : k].push(x, y, w, h);
    if (k === 0 || k >= 5) spacers[k === 5 ? "decap" : k === 6 ? "tap" : "fill"].push(x, y, w, h);
    xMin = Math.min(xMin, x); xMax = Math.max(xMax, x + w);
    const r = Math.round(y / 2.72); rowMin = Math.min(rowMin, r); rowMax = Math.max(rowMax, r);
  }
  KIND_NAMES.forEach((k, i) => addGroup(k, B(byKind[i], Z.cell), NEUTRAL));
  for (const [k, rects] of Object.entries(spacers)) addGroup("x:" + k, B(rects, [0, 0.53]), SPACER_COLOURS[k], { opacity: 0 });

  // power rails along every row (metal 1): rows are 2.72 µm apart, rails on each row boundary
  const rails = []; for (let r = rowMin; r <= rowMax + 1; r++) rails.push(xMin, r * 2.72 + 0.35 - 0.24, xMax - xMin, 0.48);
  addGroup("rails", B(rails, Z.rail), 0xa9c2ff);
  addGroup("m2", B(microns(data.m2), Z.m2, { sides: false }), 0xe6963a);
  addGroup("m3", B(microns(data.m3), Z.m3, { sides: false }), 0x3cbebe);
  addGroup("m4", B(microns(data.m4), Z.m4), 0xe050a0);
  addGroup("power", B(microns(data.power), Z.m4), 0xe050a0);
  addGroup("pins", B(microns(data.pins), Z.pin), 0xffd24a);

  // the one flip-flop the tour visits
  const [fx, fy] = opts.ffAt ?? data.ff.at, [, , fw, fh] = data.ff.at;
  addGroup("ffbox", B([fx - 0.05, fy - 0.05, fw + 0.1, fh + 0.1], [Z.cell[0], Z.cell[1] + 0.02]), KIND_COLOURS.ff, { opacity: 0 });
  const detail = new THREE.Group(); world.add(detail);
  const detailMeshes = DETAIL.map((L) => {
    const rects = (data.ff.layers[L.key] || []).map(([x, y, w, h]) => [fx + x, fy + y, w, h]);
    const m = addGroup("d:" + L.key, B(rects, L.z), L.colour, { parent: detail, opacity: 0 });
    return { L, m };
  });
  // transistors: where a gate strip (poly) crosses silicon (diffusion)
  const transistors = [];
  for (const p of data.ff.layers.polysilicon) for (const d of data.ff.layers.diffusion) {
    const x0 = Math.max(p[0], d[0]), x1 = Math.min(p[0] + p[2], d[0] + d[2]);
    const y0 = Math.max(p[1], d[1]), y1 = Math.min(p[1] + p[3], d[1] + d[3]);
    if (x1 - x0 > 0.01 && y1 - y0 > 0.01) {
      const c = [(x0 + x1) / 2, (y0 + y1) / 2];
      if (!transistors.some((t) => Math.abs(t[0] - c[0]) < 0.2 && Math.abs(t[1] - c[1]) < 0.6)) transistors.push(c);
    }
  }
  addGroup("transistors", B(transistors.map(([x, y]) => [fx + x - 0.09, fy + y - 0.09, 0.18, 0.18]), [0.14, 0.2]), 0xffffff, { opacity: 0 });

  // beacon: a soft column that marks "it's here" when zoomed out
  const beacon = new THREE.Group(); world.add(beacon);
  const bmat = new THREE.MeshBasicMaterial({ color: 0xffd24a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const bcol = new THREE.Mesh(boxes([-0.5, -0.5, 1, 1], 0, 1, { W: 0, H: 0 }), bmat); beacon.add(bcol);
  let beaconO = 0, beaconT = 0;

  // ---------- labels (HTML, follow a 3D point) ----------
  const labelLayer = document.createElement("div"); labelLayer.className = "chip-labels"; container.appendChild(labelLayer);
  const labels = new Map();
  function setLabels(list = []) {
    const keep = new Set(list.map((l) => l.text));
    for (const [k, el] of labels) if (!keep.has(k)) { el.classList.remove("on"); }
    for (const l of list) {
      let el = labels.get(l.text);
      if (!el) { el = document.createElement("div"); el.className = "chip-label"; el.textContent = l.text; labelLayer.appendChild(el); labels.set(l.text, el); }
      el.world = l.at; el.liftZ = l.z ?? 1; requestAnimationFrame(() => el.classList.add("on"));
    }
  }

  // ---------- states ----------
  let ALL = ["die", ...KIND_NAMES, "x:fill", "x:decap", "x:tap", "rails", "m2", "m3", "m4", "power", "pins", "ffbox", ...DETAIL.map((d) => "d:" + d.key), "transistors"];
  const BASE = { die: 1, fill: 1, logic: 1, ff: 1, delay: 1, clock: 1, rails: 0.9, m2: 0.75, m3: 0.8, m4: 0.9, power: 0.9, pins: 0.9, ffbox: 0 };
  // a focus is a box in chip µm [x, y, w, h]; the camera frames it
  const F = { chip: [0, 0, W, H], ff: [fx, fy, fw, fh], top: [0, H - 30, W, 30] };
  let cam = { x: W / 2, y: H / 2, dist: 600, polar: 0.01, az: 0 }, camFrom = null, camTo = null, camT = 1, camDur = 1;
  let lift = 1, liftFrom = 1, liftTo = 1, explode = 0, explodeFrom = 0, explodeTo = 0;
  const fit = ([x, y, w, h], pad = 1.15) => {
    // frame the box inside the part of the screen the panels leave free
    const cw = container.clientWidth, ch = container.clientHeight;
    const fw = Math.max(0.2, (cw - safe.left - safe.right) / cw), fh = Math.max(0.2, (ch - safe.top - safe.bottom) / ch);
    const tv = Math.tan((camera.fov * Math.PI) / 360);
    return Math.max((w / 2) * pad / (tv * camera.aspect * fw), (h / 2) * pad / (tv * fh));
  };
  let current = null;
  function apply(state, dur = 1.6) {
    current = state;
    const focus = typeof state.focus === "string" ? F[state.focus] : state.focus || F.chip;
    const [x, y, w, h] = focus;
    camFrom = { ...cam };
    camTo = { x: x + w / 2, y: y + h / 2, dist: fit(focus, state.pad ?? 1.15) * (state.zoom ?? 1) * (1 + 0.35 * Math.sin(state.tilt ?? 0)), polar: state.tilt ?? 0.01, az: state.turn ?? 0 };
    camT = dur ? 0 : 1; camDur = dur || 1; if (!dur) cam = { ...camTo };
    liftFrom = lift; liftTo = state.lift ?? 1; explodeFrom = explode; explodeTo = state.explode ?? 0;
    const show = { ...BASE, ...(state.show || {}) };
    for (const k of ALL) {
      const g = groups[k]; if (!g) continue;
      g.to = show[k] ?? 0; g.from = g.mat.opacity;
      g.cFrom = g.mat.color.clone();
      const kc = state.colour === "kinds" && KIND_COLOURS[k] != null ? KIND_COLOURS[k] : (KIND_NAMES.includes(k) ? NEUTRAL : null);
      g.cTo = kc != null ? new Color(kc) : g.mat.color.clone();
    }
    beaconT = state.beacon ? 1 : 0;
    if (state.beacon) { const b = typeof state.beacon === "string" ? F[state.beacon] : state.beacon; const [sx, sz] = toScene(b[0] + b[2] / 2, b[1] + b[3] / 2); beacon.position.set(sx, 0, sz); const m = camTo.dist * 0.012; beacon.scale.set(Math.max(b[2], m), (camTo.dist * 0.12) / (state.lift ?? 1), Math.max(b[3], m)); }
    setLabels(state.labels);
    fadeT = 0; fadeDur = dur || 0.001;
  }
  let fadeT = 1, fadeDur = 1;

  // ---------- optional look-around (drag) ----------
  let drag = null, lookAz = 0, lookPolar = 0, lookEnabled = false;
  renderer.domElement.addEventListener("pointerdown", (e) => { if (lookEnabled) drag = { x: e.clientX, y: e.clientY, az: lookAz, p: lookPolar }; });
  addEventListener("pointermove", (e) => { if (!drag) return; lookAz = drag.az + (e.clientX - drag.x) * 0.004; lookPolar = Math.max(-0.5, Math.min(0.5, drag.p - (e.clientY - drag.y) * 0.003)); });
  addEventListener("pointerup", () => (drag = null));

  // ---------- hover (optional) ----------
  const ray = new THREE.Raycaster(); let hoverCb = null; const mouse = new THREE.Vector2(2, 2);
  renderer.domElement.addEventListener("pointermove", (e) => { const r = renderer.domElement.getBoundingClientRect(); mouse.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); });

  let safe = { left: 0, right: 0, top: 0, bottom: 0 };
  function resize() {
    const w = container.clientWidth, h = container.clientHeight;
    renderer.setSize(w, h); camera.aspect = w / h;
    camera.setViewOffset(w, h, -(safe.left - safe.right) / 2, -(safe.top - safe.bottom) / 2, w, h);
    if (current && camT >= 1) { const s = current; const keep = camDur; apply(s, 0); camDur = keep; }
  }
  new ResizeObserver(resize).observe(container); resize();

  let drawn = false, elapsed = 0;
  const clock = new THREE.Clock(); const tmp = new THREE.Vector3();
  function frame() { step(Math.min(clock.getDelta(), 0.25)); requestAnimationFrame(frame); }
  function step(dt) {
    elapsed += dt;
    if (camT < 1) {
      camT = Math.min(1, camT + dt / camDur); const e = ease(camT);
      // fly out and back in for long moves, like a camera crane
      const far = Math.hypot(camTo.x - camFrom.x, camTo.y - camFrom.y);
      const hop = Math.max(0, far - Math.max(camFrom.dist, camTo.dist) * 0.3) * 0.9 * Math.sin(Math.PI * e);
      cam = { x: lerp(camFrom.x, camTo.x, e), y: lerp(camFrom.y, camTo.y, e), dist: Math.exp(lerp(Math.log(camFrom.dist), Math.log(camTo.dist), e)) + hop,
        polar: lerp(camFrom.polar, camTo.polar, e), az: lerp(camFrom.az, camTo.az, e) };
      lift = lerp(liftFrom, liftTo, e); explode = lerp(explodeFrom, explodeTo, e);
    }
    if (fadeT < 1) {
      fadeT = Math.min(1, fadeT + dt / fadeDur); const e = ease(fadeT);
      for (const k of ALL) { const g = groups[k]; if (!g || g.to == null) continue; g.mat.opacity = lerp(g.from, g.to, e); g.mesh.visible = g.mat.opacity > 0.01; g.mat.depthWrite = g.mat.opacity > 0.6; g.mat.color.copy(g.cFrom).lerp(g.cTo, e); }
    }
    beaconO += (beaconT * (0.25 + 0.15 * Math.sin(elapsed * 3)) - beaconO) * 0.1; bmat.opacity = beaconO; bcol.visible = beaconO > 0.01;
    world.scale.y = lift;
    detailMeshes.forEach(({ m }, i) => (m.position.y = explode * i * EXPLODE));
    groups.transistors.mesh.position.y = explode * EXPLODE;
    detail.position.y = 0.02;

    const [cx, cz] = toScene(cam.x, cam.y);
    const polar = Math.max(0.01, Math.min(1.35, cam.polar + (lookEnabled ? lookPolar : 0))), az = cam.az + (lookEnabled ? lookAz : 0);
    camera.position.set(cx + cam.dist * Math.sin(polar) * Math.sin(az), cam.dist * Math.cos(polar), cz + cam.dist * Math.sin(polar) * Math.cos(az));
    camera.up.set(0, 1, 0); if (polar < 0.05) camera.up.set(-Math.sin(az), 0, -Math.cos(az));
    camera.lookAt(cx, 0, cz);
    // keep depth precision: the layers are fractions of a µm apart, the camera can be 1000 µm away
    const near = Math.max(0.01, cam.dist * 0.05), far = cam.dist * 8 + 50;
    if (Math.abs(camera.near - near) > near * 0.01 || camera.far !== far) { camera.near = near; camera.far = far; camera.updateProjectionMatrix(); }
    renderer.render(scene, camera);
    if (!drawn) { drawn = true; container.dispatchEvent(new Event("chip-drawn")); }

    // labels
    const r = renderer.domElement;
    for (const el of labels.values()) {
      if (!el.world) continue;
      const [sx, sz] = toScene(el.world[0], el.world[1]); tmp.set(sx, el.liftZ * lift, sz).project(camera);
      el.style.transform = `translate(${((tmp.x + 1) / 2) * r.clientWidth}px, ${((1 - tmp.y) / 2) * r.clientHeight}px) translate(-50%, -100%)`;
    }
    if (hoverCb) {
      ray.setFromCamera(mouse, camera);
      const targets = KIND_NAMES.map((k) => groups[k].mesh).filter((m) => m.visible && m.material.opacity > 0.3);
      const hit = ray.intersectObjects(targets, false)[0];
      hoverCb(hit ? KIND_NAMES[KIND_NAMES.findIndex((k) => groups[k].mesh === hit.object)] : null, mouse);
    }
  }
  if (!opts.manual) requestAnimationFrame(frame);

  const api = {
    debug: () => ({ cam, camTo, safe, near: camera.near, far: camera.far, op: Object.fromEntries(Object.entries(groups).map(([k, g]) => [k, +g.mat.opacity.toFixed(2)])), fadeT, camT }),
    apply, W, H, F, transistors: transistors.length,
    setLook(on) { lookEnabled = on; if (!on) { lookAz = 0; lookPolar = 0; } },
    onHover(cb) { hoverCb = cb; },
    busy: () => camT < 1,
    // px the panels cover on each side; shots are framed in what is left
    setSafe(next, dur = 0.8) { safe = { ...safe, ...next }; const keep = current; resize(); if (keep) apply(keep, dur); },
    detailNames: DETAIL.map((d) => d.name),
    tick: (dt) => step(dt),
    // An extra group of cells (rects: x, y, w, h… in chip µm), drawn just above the cells.
    // Hidden until a state's `show` names it, like every other group.
    overlay(name, rects, colour, z = [0, 0.56]) {
      addGroup(name, B(rects, z), colour, { opacity: 0 });
      ALL = [...ALL, name];
    },
    // Set a group's opacity (and colour) now, for things that change every frame
    set(name, opacity, colour) {
      const g = groups[name]; if (!g) return;
      g.to = opacity; g.mat.opacity = opacity; g.mesh.visible = opacity > 0.01; g.mat.depthWrite = opacity > 0.6;
      if (colour != null) { g.mat.color.set(colour); g.cTo = g.mat.color.clone(); }
    },
    canvas: renderer.domElement,
  };

  return api;
}

// ---------- the shared tour script ----------
// Eight stops, each a few beats. A beat is a state plus one or two short sentences.
// `where` is the zoomed-out view that shows where the stop sits on the whole chip.
export function tourStops(chip) {
  const { W, H, F } = chip;
  const ff = F.ff, [fx, fy, fw, fh] = ff;
  const patch = [fx - 34, fy - 14, 76, 31];
  const powerClose = [8, 92, 64, 28];
  const ghost = { fill: 0.08, logic: 0.08, ff: 0.08, delay: 0.08, clock: 0.08, rails: 0, m2: 0, m3: 0, m4: 0, power: 0, pins: 0 };
  const cellsOnly = { rails: 0, m2: 0, m3: 0, m4: 0, power: 0, pins: 0 };
  const ffOnly = { ...ghost, fill: 0.05, logic: 0.05, ff: 0.05, delay: 0.05, clock: 0.05, rails: 0.15, ffbox: 1 };
  const inside = { ...ffOnly, ffbox: 0, "d:diffusion": 1, "d:polysilicon": 1, "d:local interconnect": 0.9, "d:metal 1": 0.85 };
  const stops = [
    { id: "chip", title: "The whole chip", short: "What is this?", level: 1,
      beats: [
        { text: "This is my GPU as a factory would print it. It is 509 × 226 µm, about as wide as five hairs side by side.", state: { focus: "chip" } },
        { text: "Each colour is a different material. Tilted, it still looks flat, because all the layers together are under 5 µm tall.", state: { focus: "chip", tilt: 0.95, turn: 0.35 } },
        { text: "Here the height is stretched 12 times, so you can see the stack: parts at the bottom, wires in layers above them.", state: { focus: "chip", tilt: 1.0, turn: 0.5, lift: 12, zoom: 0.9 } },
      ],
      where: { focus: "chip", tilt: 0.7, turn: 0.3 } },
    { id: "pins", title: "The pins", short: "How do numbers get in?", level: 1,
      beats: [
        { text: "The pins along the top edge are the chip's only contact with the outside world.", state: { focus: "chip", show: { ...ghost, pins: 1 }, tilt: 0.7, lift: 3 } },
        { text: "Eight lines carry numbers in, eight carry them out, and eight go both ways. The clock and reset come in here too.", state: { focus: [W * 0.05, H - 26, W * 0.5, 26], show: { ...ghost, pins: 1, m4: 0.5 }, tilt: 0.9, turn: -0.3, lift: 3, labels: [{ text: "pins", at: [W * 0.3, H - 1], z: 2.4 }] } },
      ],
      where: { focus: "chip", tilt: 0.7, show: { ...ghost, pins: 1 }, beacon: "top" } },
    { id: "power", title: "The power", short: "Where does power go?", level: 1,
      beats: [
        { text: "Thick stripes run from top to bottom. They bring power down from the edge.", state: { focus: "chip", show: { ...ghost, power: 1 }, tilt: 0.6 } },
        { text: "Thin rails run along every row of parts. Together, stripes and rails carry power to every switch on the chip, like a building's wiring.", state: { focus: powerClose, show: { ...ghost, power: 1, rails: 1, fill: 0.25, logic: 0.25, ff: 0.25, delay: 0.25, clock: 0.25 }, tilt: 0.75, turn: 0.5, lift: 4,
          labels: [{ text: "stripe", at: [powerClose[0] + 2.6, powerClose[1] + 12], z: 2 }, { text: "rail", at: [powerClose[0] + 30, powerClose[1] + 3.6], z: 0.7 }] } },
      ],
      where: { focus: "chip", tilt: 0.7, show: { ...ghost, power: 1, rails: 0.5 }, beacon: powerClose } },
    { id: "parts", title: "What fills it", short: "What is it made of?", level: 2,
      beats: [
        { text: "Take the wires away and 17,519 parts are left. From up here they all look alike.", state: { focus: "chip", show: cellsOnly } },
        { text: "Most of them, 10,298, are spacers. They fill the gaps and steady the power supply. They do no work.", state: { focus: "chip", show: { ...cellsOnly, logic: 0.15, ff: 0.15, delay: 0.15, clock: 0.15 }, colour: "kinds" } },
        { text: "Hide the spacers and the working parts remain: logic gates that calculate (blue), flip-flops that remember (yellow), delay cells (purple) and clock buffers (green).", state: { focus: "chip", show: { ...cellsOnly, fill: 0.06 }, colour: "kinds", tilt: 0.5, turn: 0.2, legend: true } },
      ],
      where: { focus: "chip", tilt: 0.6, show: { ...cellsOnly, fill: 0.06 }, colour: "kinds" } },
    { id: "rows", title: "The rows", short: "How is it organised?", level: 2,
      beats: [
        { text: "Every part is the same height, 2.72 µm, and sits in a row, like books on a shelf. Only the width changes.", state: { focus: patch, show: { ...cellsOnly, rails: 0.8 }, colour: "kinds", tilt: 0.75, turn: 0.6, lift: 3 } },
        { text: "Neighbouring rows share a power rail, so the parts line up edge to edge with no gaps.", state: { focus: patch, show: { ...cellsOnly, rails: 1 }, colour: "kinds", tilt: 0.25, turn: 0, lift: 3, zoom: 0.8 } },
      ],
      where: { focus: "chip", tilt: 0.6, show: { ...cellsOnly }, colour: "kinds", beacon: patch } },
    { id: "ff", title: "One flip-flop", short: "What remembers a bit?", level: 2,
      beats: [
        { text: "The bright part in the middle is a flip-flop. It remembers one bit.", state: { focus: [fx - 26, fy - 12, fw + 52, fh + 24], show: { ...cellsOnly, fill: 0.15, logic: 0.25, ff: 0.35, delay: 0.25, clock: 0.25, ffbox: 1 }, colour: "kinds", tilt: 0.8, turn: 0.4, lift: 3, beacon: ff } },
        { text: "It has three connections: D, the bit coming in; CLK, the clock; and Q, the bit it is holding. On each tick of the clock it copies D and holds it at Q until the next tick.", state: { focus: ff, show: ffOnly, tilt: 0.85, turn: 0.3, lift: 4, pad: 1.6,
          labels: [{ text: "CLK", at: [fx + 0.3, fy + 1.4], z: 0.6 }, { text: "D", at: [fx + 1.5, fy + 1.5], z: 0.6 }, { text: "Q", at: [fx + 7.2, fy + 1.4], z: 0.6 }] } },
        { text: "Every number my GPU remembers between ticks, such as which instruction runs next, is kept in flip-flops like this one. There are 1,027 of them.", state: { focus: "chip", show: { ...cellsOnly, fill: 0.05, logic: 0.08, delay: 0.08, clock: 0.08 }, colour: "kinds", tilt: 0.6, beacon: ff } },
      ],
      where: { focus: "chip", tilt: 0.6, show: { ...cellsOnly, fill: 0.05, logic: 0.1, delay: 0.1, clock: 0.1 }, colour: "kinds", beacon: ff } },
    { id: "inside", title: "Inside the flip-flop", short: "What is a transistor?", level: 3,
      beats: [
        { text: "Lift the flip-flop's layers apart. From the bottom: silicon, the gates that switch it, then two layers of wiring.", state: { focus: [fx, fy + 0.6, fw, fh], show: inside, tilt: 0.95, turn: 0.75, lift: 4, explode: 1, pad: 2.3,
          labels: [{ text: "silicon", at: [fx + fw + 0.2, fy + 0.5], z: 0.06 }, { text: "gates", at: [fx + fw + 0.2, fy + 1.2], z: 0.49 }, { text: "local wiring", at: [fx + fw + 0.2, fy + 2], z: 0.98 }, { text: "metal wiring", at: [fx + fw + 0.2, fy + 2.9], z: 1.47 }] } },
        { text: "Take the wiring away. Wherever a red gate crosses green silicon, there is a transistor: a switch that is either on or off. This flip-flop has 26.", state: { focus: ff, show: { ...inside, "d:local interconnect": 0, "d:metal 1": 0, transistors: 1 }, tilt: 0.01, lift: 4, explode: 0, pad: 1.3 } },
        { text: "Put the wiring back. On their own, 26 switches do nothing. The wiring joins them into something that remembers.", state: { focus: ff, show: inside, tilt: 0.8, turn: -0.4, lift: 4, explode: 0, pad: 1.4 } },
      ],
      where: { focus: "chip", tilt: 0.6, show: { ...cellsOnly, fill: 0.05, logic: 0.1, delay: 0.1, clock: 0.1, ffbox: 1 }, colour: "kinds", beacon: ff } },
    { id: "out", title: "Back out", short: "How big is it all?", level: 1,
      beats: [
        { text: "That flip-flop is the bright spot. The whole GPU is about 94,500 transistors joined by 249 mm of wire, a little longer than a pencil.", state: { focus: "chip", tilt: 0.75, turn: 0.4, beacon: ff } },
        { text: "Free software drew all of it from my code in about 25 minutes.", state: { focus: "chip", tilt: 0.01 } },
      ],
      where: { focus: "chip", tilt: 0.7, beacon: ff } },
  ];

  // ---------- "Go deeper": one fold per checkpoint, for the curious reader ----------
  // Each has a few short paragraphs (with **real names** in bold) and its own camera shot.
  const wiresPatch = [W / 2 - 18, H / 2 - 10, 36, 20];
  const pinsClose = [W * 0.06, H - 14, 70, 14];
  const pair = [6, 110, 26, 20];
  const rowClose = [fx - 10, fy - 4, 28, 11];
  const DEEPER = {
    chip: { paras: [
        "This drawing is called a **layout**, saved as a GDS file. It holds the exact shapes the factory turns into masks, roughly one mask per layer. The process is **SkyWater 130 nm** (sky130). It is open: its rules and its library of parts are public, which is why I can show you all of this.",
        "From the bottom up: silicon, then **polysilicon** for the transistor gates, then a thin **local interconnect**, then layers of metal wiring. Wires on neighbouring metal layers run at right angles. Here, metal 2 (orange) runs up and down and metal 3 (teal) runs across, so any two wires can cross without touching. Where a wire changes layer, a small plug called a **via** joins the two.",
      ], state: { focus: wiresPatch, show: { ...ghost, m2: 1, m3: 1 }, tilt: 0.01, legendItems: [["metal 2", 0xe6963a], ["metal 3", 0x3cbebe]] } },
    pins: { paras: [
        "If you count, there are 43 pin shapes, not 24. Tiny Tapeout gives every design the same pins: eight inputs, eight outputs and eight two-way lines. Each two-way line needs three pins: the bit coming in, the bit going out, and an **output enable** that decides which way it points. That makes 8 + 8 + 24 = 40, plus the clock, a reset and an enable: 43.",
        "The pins sit on metal 4 and don't reach the outside world directly. Tiny Tapeout puts many small designs on one shared chip and uses a **multiplexer**, a switch that picks one of many inputs, to connect the package's pins to whichever design is selected.",
      ], state: { focus: pinsClose, show: { ...ghost, pins: 1, m4: 0.8, m3: 0.3 }, tilt: 0.6, turn: -0.2, lift: 1.5 } },
    power: { paras: [
        "The stripes come in pairs about 3.3 µm apart: one carries power (1.8 V in this process), the other ground. They're on metal 4, the thickest layer my design is allowed to use. Thick wires lose less voltage along their length.",
        "Where a stripe crosses a row, a stack of vias carries power down to that row's metal 1 rail. Without the stripes, the thin rails would have to carry current hundreds of µm sideways, and parts in the middle of the chip would get a lower voltage than parts at the edge. Chip designers call that voltage loss **IR drop**, and the stripes are there to keep it small.",
      ], state: { focus: pair, show: { ...ghost, power: 1, rails: 1, fill: 0.2, logic: 0.2, ff: 0.2, delay: 0.2, clock: 0.2 }, tilt: 0.55, turn: 0.5, lift: 3,
        labels: [{ text: "a power and ground pair", at: [17.5, pair[1] + 16], z: 2 }] } },
    parts: { paras: [
        "The 10,298 spacers come in three kinds. 5,822 are **decap** cells: tiny capacitors between power and ground. When thousands of parts switch on the same tick, they briefly pull extra current, and the decaps supply it so the voltage doesn't dip.",
        "1,577 are **tap** cells. They tie the silicon underneath to power and ground. Without them, a stray current can lock a part into a short circuit, called **latch-up**. The other 2,899 are plain **fill**, which keeps every row continuous.",
        "The working parts come from a library of pre-drawn **standard cells**. A free tool called Yosys turned my SystemVerilog into a list of these cells. The most common logic cell in my GPU is the **multiplexer**: 549 of them, each picking one of two inputs.",
      ], state: { focus: "chip", show: { ...cellsOnly, fill: 0, logic: 0.06, ff: 0.06, delay: 0.06, clock: 0.06, "x:fill": 1, "x:decap": 1, "x:tap": 1 }, colour: "kinds", tilt: 0.35,
        legendItems: [["decap", SPACER_COLOURS.decap], ["tap", SPACER_COLOURS.tap], ["fill", SPACER_COLOURS.fill]] } },
    rows: { paras: [
        "Widths aren't free either. Every part is a whole number of **sites** wide, and a site is 0.46 µm. All 17,519 parts here are exact multiples of it. With a fixed height and a fixed step, placement becomes a grid puzzle. The placer (OpenROAD) first spreads the parts so that connected ones sit close together, then snaps each one into a legal slot in a row.",
        "Each part has a power rail along one edge and ground along the other. Every other row is flipped upside down, so neighbouring rows can share one rail. Inside each part, the transistors near the power rail are a different type from those near ground. You'll meet both in checkpoint 7.",
      ], state: { focus: rowClose, show: { ...cellsOnly, rails: 1 }, colour: "kinds", tilt: 0.01, lift: 3 } },
    ff: { paras: [
        "Its library name is **dfxtp_2**: a D flip-flop that acts on the rising edge of the clock. The _2 means its output is twice as strong as the smallest version, so it can drive longer wires. 1,022 of my flip-flops are this one; five are the stronger dfxtp_4.",
        "A flip-flop has two timing rules. D must be steady a moment before the clock ticks (**setup time**) and stay steady a moment after (**hold time**). The setup rule limits the clock speed: the slowest chain of logic between two flip-flops, the **critical path**, has to finish within one tick. The hold rule is why the chip has 1,378 delay cells: some paths were so short that a new value could arrive before the flip-flop had finished catching the old one.",
        "The 282 clock buffers form a **clock tree**, a branching network that brings each tick to all 1,027 flip-flops at nearly the same moment. Shown here: the flip-flops (yellow), the delay cells (purple) and the clock tree (green).",
      ], state: { focus: "chip", show: { ...cellsOnly, fill: 0.04, logic: 0.06 }, colour: "kinds", tilt: 0.5, turn: 0.2 } },
    inside: { paras: [
        "The 26 transistors split evenly. The 13 in the top row are **PMOS**: they switch on when their gate is at 0. The 13 in the bottom row are **NMOS**: they switch on at 1. They work in pairs. For each input, one pulls the output up to power and the other pulls it down to ground, and only one conducts at a time. This pairing is called **CMOS**, and it's why a chip uses very little power while nothing is switching.",
        "Inside, the flip-flop is two **latches** in a row. While the clock is low, the first latch follows D and the second holds the old value. When the clock rises, the first latch freezes and the second copies its value out to Q. The two are never open at the same time, so a value moves exactly one step per tick.",
      ], state: { focus: ff, show: { ...inside, "d:local interconnect": 0, "d:metal 1": 0.3, transistors: 1 }, tilt: 0.01, lift: 4, pad: 1.5,
        labels: [{ text: "PMOS · 13", at: [fx + fw / 2, fy + 3.5], z: 0.2 }, { text: "NMOS · 13", at: [fx + fw / 2, fy - 0.75], z: 0.2 }] } },
    out: { paras: [
        "For scale: the first microprocessor, Intel's 4004 from 1971, had about 2,300 transistors. My GPU has about 94,500. An NVIDIA H100 has about 80 billion, made with transistors far smaller than these.",
        "The 25 minutes was the open-source flow. Yosys turned my code into cells. OpenROAD placed them, built the clock tree, routed 249 mm of wire, and added 47 **antenna diodes**. These protect transistor gates from electric charge that collects on long wires while the chip is being made. Finally, the **design rule checks** confirmed that every shape is legal for the factory.",
      ], state: { focus: "chip", tilt: 1.0, turn: -0.6, lift: 12, zoom: 0.9 } },
  };
  return stops.map((st) => ({ ...st, deeper: DEEPER[st.id] }));
}
