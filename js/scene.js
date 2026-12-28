// ================================================================
// SCENE: the three.js world, the spheres, rings, sparks,
// the camera's movement, and the animation loop.
// ================================================================

import * as THREE from "three";
import { SECTIONS } from "./content.js";
import {
  HOME_DISTANCE, CAMERA_EASE, RING_RADIUS, DOTS_PER_RING, RING_TILTS,
  SPARK_COUNT, SPARK_TRAVEL, REDUCED_MOTION,
} from "./config.js";
import { state, shellSections } from "./state.js";
import { palette, sectionColor, onThemeChange } from "./theme.js";
import { openingLook } from "./looks.js";
import { yearRings, radiusOf, strandTurn, beadAngle, shellPoint, arcPoint, ringPoint, childOf, FRACTAL_RING } from "./yearlayout.js";

// Build the whole scene. Throws if the browser can't do WebGL
// (main.js catches that and the site keeps working without 3D).
export function createScene() {

  // ---------- Renderer, camera, lights ----------

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });  // alpha: see-through background
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5)); // sharp enough on retina, ~44% fewer pixels than 2x
  renderer.setSize(innerWidth, innerHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    50,                                  // field of view (degrees)
    innerWidth / innerHeight,            // aspect ratio
    0.1, 100                             // draw things between these distances
  );
  camera.position.z = HOME_DISTANCE;

  scene.add(new THREE.AmbientLight("#ffffff", 0.6));        // soft light from everywhere
  const light = new THREE.PointLight("#ffffff", 1.5, 0, 0);  // a bulb with infinite range, no fade
  light.position.set(10, 10, 10);
  scene.add(light);

  // Everything that spins lives in `world`, so one rotation moves it all
  const world = new THREE.Group();
  scene.add(world);


  // ---------- Spheres: a soft glow shell + a wireframe per section ----------

  const sphereSections = [...SECTIONS, { ...SECTIONS.at(-1), radius: 0.16 }];
  const spheres = sphereSections.map((section) => {
    const segments = Math.round(12 + section.radius * 8);   // fewer lines on small spheres

    const glow = new THREE.Mesh(
      new THREE.SphereGeometry(section.radius, 64, 64),
      new THREE.MeshStandardMaterial({
        color: section.color,
        emissive: section.color,         // glows on its own
        emissiveIntensity: 0.4,
        transparent: true,
        opacity: 0.06,
        side: THREE.DoubleSide,          // visible from inside too (the camera flies in)
        depthWrite: false,               // let inner spheres show through outer ones
      })
    );
    const wire = new THREE.Mesh(
      new THREE.SphereGeometry(section.radius, segments, segments),
      new THREE.MeshBasicMaterial({
        color: section.color, wireframe: true, transparent: true, opacity: 0.25, depthWrite: false,
      })
    );
    glow.renderOrder = wire.renderOrder = -section.radius;   // draw big spheres first

    world.add(glow, wire);
    // pos: the sphere's center (inside `world`); peel: see "Layers"
    return {
      section, glow, wire, pos: new THREE.Vector3(), offset: Math.random() * 10,   // offset: don't all breathe in sync
      peel: 0, peelGoal: 0,                        // 0 there … 1 peeled away
    };
  });


  // ---------- Orbit rings: one circle of dots, reused at several tilts ----------

  const dotTexture = makeDotTexture();

  const ringPositions = new Float32Array(DOTS_PER_RING * 3);   // x,y,z for each dot
  for (let i = 0; i < DOTS_PER_RING; i++) {
    const angle = (i / DOTS_PER_RING) * Math.PI * 2;
    ringPositions[i * 3]     = RING_RADIUS * Math.cos(angle);
    ringPositions[i * 3 + 1] = RING_RADIUS * Math.sin(angle);
    ringPositions[i * 3 + 2] = 0;
  }
  const ringGeometry = new THREE.BufferGeometry();
  ringGeometry.setAttribute("position", new THREE.BufferAttribute(ringPositions, 3));

  // Each ring is drawn twice on the same spot (big & faint + small & bright) = a cheap glow
  const haloDot = new THREE.PointsMaterial({ size: 0.3,  map: dotTexture, transparent: true, opacity: 0.15, depthWrite: false });
  const coreDot = new THREE.PointsMaterial({ size: 0.08, map: dotTexture, transparent: true, opacity: 0.9,  depthWrite: false });

  const rings = RING_TILTS.map((degrees, i) => {
    const ring = new THREE.Group();
    ring.add(new THREE.Points(ringGeometry, haloDot));
    ring.add(new THREE.Points(ringGeometry, coreDot));
    ring.rotation.x = THREE.MathUtils.degToRad(degrees);
    ring.userData.speed = 0.1 + 0.02 * i;            // each ring a little faster
    world.add(ring);
    return ring;
  });


  // ---------- Floor: a dotted grid running to the horizon (the "dotted" grid, js/grid.js) ----------
  // Lines of dots every FLOOR_STEP units on a plane below the spheres, out to
  // FLOOR_REACH. Each dot is colored between the dot color and the page
  // background by its distance, so the floor fades into the horizon instead of
  // stopping at an edge. It turns with the spheres' spin (around the vertical
  // only, so the horizon stays level). Built the first time it's chosen;
  // css/style.css hides the flat CSS grid while it shows.
  let floor = null;
  const makeFloor = () => {
    const FLOOR_Y = -4.6, FLOOR_STEP = 1.6, FLOOR_REACH = 64, DOT_GAP = 0.32;
    const lines = Math.floor(FLOOR_REACH / FLOOR_STEP) * 2 + 1, perLine = Math.floor((FLOOR_REACH * 2) / DOT_GAP);
    const count = lines * perLine * 2;
    const positions = new Float32Array(count * 3), fade = new Float32Array(count);
    let n = 0;
    for (let l = 0; l < lines; l++) {
      const across = (l - (lines - 1) / 2) * FLOOR_STEP;
      for (let d = 0; d < perLine; d++) {
        const along = -FLOOR_REACH + d * DOT_GAP;
        for (const [x, z] of [[across, along], [along, across]]) {
          positions[n * 3] = x; positions[n * 3 + 1] = FLOOR_Y; positions[n * 3 + 2] = z;
          fade[n] = Math.min(1, Math.hypot(x, z) / FLOOR_REACH) ** 0.8;   // 0 near … 1 at the edge
          n++;
        }
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    const points = new THREE.Points(geometry, new THREE.PointsMaterial({
      size: 0.07, map: dotTexture, vertexColors: true, transparent: true, opacity: 0.7, depthWrite: false,
    }));
    points.frustumCulled = false;
    points.renderOrder = -100;                         // behind everything else
    scene.add(points);
    const near = new THREE.Vector3(), far = new THREE.Vector3();
    return {
      points,
      paint(dotColor, background) {                    // near dots in the dot color, far ones in the background's
        const color = geometry.attributes.color.array;
        const rgb = (hex) => { const v = parseInt(hex.slice(1), 16); return [(v >> 16) / 255, ((v >> 8) & 255) / 255, (v & 255) / 255]; };
        near.set(...rgb(dotColor)); far.set(...rgb(background));
        for (let i = 0; i < count; i++) {
          const f = fade[i];
          color[i * 3] = near.x + (far.x - near.x) * f;
          color[i * 3 + 1] = near.y + (far.y - near.y) * f;
          color[i * 3 + 2] = near.z + (far.z - near.z) * f;
        }
        geometry.attributes.color.needsUpdate = true;
      },
    };
  };
  function setGrid(kind) {
    if (kind === "dotted" && !floor) { floor = makeFloor(); floor.paint(colors.dots.color, colors.pageBackground); }
    if (floor) floor.points.visible = kind === "dotted";
  }


  // ---------- Sparks: particles that fly out of the hovered sphere ----------

  const sparkData = Array.from({ length: SPARK_COUNT }, () => {
    const theta = Math.random() * Math.PI * 2;        // around the equator
    const phi = Math.acos(2 * Math.random() - 1);     // from the pole (this formula spreads them evenly)
    return {
      dir: new THREE.Vector3().setFromSphericalCoords(1, phi, theta),   // a direction, length 1
      speed: 0.1 + 0.1 * Math.random(),
      offset: Math.random() * 100,                    // so they don't all start together
    };
  });
  const sparkPositions = new Float32Array(SPARK_COUNT * 3);
  const sparkGeometry = new THREE.BufferGeometry();
  sparkGeometry.setAttribute("position", new THREE.BufferAttribute(sparkPositions, 3));
  const sparks = new THREE.Points(sparkGeometry, new THREE.PointsMaterial({
    size: 0.12, map: dotTexture, transparent: true, opacity: 0.9, depthWrite: false,
    blending: THREE.AdditiveBlending,                 // overlaps get brighter, like light
  }));
  sparks.frustumCulled = false;                       // they move after creation, so never skip drawing them
  world.add(sparks);


  // ---------- Wonder (EXPERIMENT): every shell becomes a cloud of sparks ----------
  // Picking "cloud" in the look picker, or ?wonder=1, calls setWonder(true) (js/looks.js): the spheres and
  // orbit rings fade, and every shell at once throws off the same sparks a hovered sphere
  // does (see "Sparks"): particles flying out from its surface in every direction, in its
  // colour, so each shell stays a 3D sphere of particles. The cursor peels them: every
  // shell wider than the cursor's distance from the center swells and fades, and comes
  // back when the cursor moves out again. H lifts them too, one per press,
  // outermost first (js/layers.js, peelWonder). setWonder(false) folds the sparks back
  // and brings the spheres and rings back.

  const wonderGroup = new THREE.Group();          // in `world`, so the clouds turn with everything else
  world.add(wonderGroup);
  const wonderRings = spheres.slice(0, SECTIONS.length).map((sphere) => {
    const count = Math.round(60 + 70 * sphere.section.radius);   // bigger shells, more sparks
    const dots = Array.from({ length: count }, () => {
      const theta = Math.random() * Math.PI * 2, phi = Math.acos(2 * Math.random() - 1);
      return {
        dir: new THREE.Vector3().setFromSphericalCoords(1, phi, theta),
        speed: 0.1 + 0.1 * Math.random(),
        offset: Math.random() * 100,
        delay: Math.random() * 0.35,              // they don't all appear at once
      };
    });
    const positions = new Float32Array(count * 3);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const core = new THREE.PointsMaterial({ size: 0.12, map: dotTexture, transparent: true, opacity: 0, depthWrite: false });
    const points = new THREE.Points(geometry, core);
    points.frustumCulled = false;
    wonderGroup.add(points);
    return { sphere, r: sphere.section.radius, dots, positions, geometry, core, peel: 0 };
  });
  wonderGroup.visible = false;
  // world lines (js/environment.js) keeps the dust away while it shows: there,
  // wonder only folds the spheres away and leaves the fireflies
  let dustHeld = false, yearMode = null;           // yearMode: see "Year arcs"
  const holdDust = (on) => { dustHeld = on; };

  let wonderOn = false, wonderOut = 0;            // 0 folded in … 1 out in circles
  let wonderPeeled = 0;                           // H in wonder (js/layers.js): this many clouds lifted, outermost first
  const peelWonder = (n) => { wonderPeeled = n; };
  function setWonder(on) {
    wonderOn = on;
    wonderPeeled = 0;
    if (on) { for (const s of spheres) s.peelGoal = 1; ringsOn = false; }
    else { restore(); ringsOn = true; }
  }

  function cursorRadius() {                       // the cursor's distance from the center, on the circles' plane (z = 0)
    if (!state.pointerSeen) return Infinity;      // no pointer yet (just loaded, or a touch screen): peel nothing
    pointer.set(state.mouse.x, state.mouse.y);
    raycaster.setFromCamera(pointer, camera);
    const { origin: o, direction: d } = raycaster.ray;
    if (Math.abs(d.z) < 1e-6) return Infinity;
    const t = -o.z / d.z;
    return Math.hypot(o.x + d.x * t, o.y + d.y * t);
  }

  function animateWonder(t, dt) {
    const goal = wonderOn ? 1 : 0;
    wonderOut = REDUCED_MOTION ? goal : wonderOut + Math.sign(goal - wonderOut) * Math.min(Math.abs(goal - wonderOut), dt / 1.2);
    wonderGroup.visible = wonderOut > 0.001 && !dustHeld && yearMode !== "cloud";
    if (!wonderGroup.visible) return;
    const edge = wonderOn ? cursorRadius() : Infinity;
    const k = REDUCED_MOTION ? 1 : 1 - Math.exp(-4 * dt);
    const blending = colors.additiveSparks ? THREE.AdditiveBlending : THREE.NormalBlending;
    wonderRings.forEach((w, n) => {
      w.peel += ((w.r > edge || n < wonderPeeled ? 1 : 0) - w.peel) * k;   // wider than the cursor, or lifted with H: peeled
      w.core.color.set(w.sphere.color);
      if (w.core.blending !== blending) { w.core.blending = blending; w.core.needsUpdate = true; }
      w.core.opacity = 0.9 * Math.min(1, wonderOut * 1.5) * (1 - w.peel);
      const swell = 1 + 0.35 * w.peel;                                  // a peeled shell swells as it fades
      for (let i = 0; i < w.dots.length; i++) {
        const d = w.dots[i];
        const p = Math.min(1, Math.max(0, (wonderOut - d.delay) / (1 - d.delay)));   // 0 folded in … 1 out
        // like a hovered sphere's sparks: out from the surface, then back to it (the % trick)
        const distance = (w.r + ((t * d.speed + d.offset) % SPARK_TRAVEL) * p) * swell;
        w.positions[i * 3]     = d.dir.x * distance;
        w.positions[i * 3 + 1] = d.dir.y * distance;
        w.positions[i * 3 + 2] = d.dir.z * distance;
      }
      w.geometry.attributes.position.needsUpdate = true;
    });
  }


  // ---------- Shapes: what the spheres are made of ----------
  // Five shapes. The look picker in the top-right chooses among them, with
  // wonder's cloud (above) and "plain index" for boring (js/looks.js); ?shape=
  // opens one directly; nothing picked there is kept for the next load.
  //   wire     lines of latitude and longitude, the original
  //   dust     a soft cloud of points on each shell, each shell turning its own way
  //   fractal  thinner lines; the outer shell carries twelve small copies of
  //            itself, each ringed with twelve points of light
  //   spikes   spikes on a regular grid that rise and fall, outside in
  //   boring   no spheres at all: the canvas goes away and the homepage becomes a
  //            plain index (js/boring.js)
  // Switching crossfades: each shape has a weight from 0 to 1 that eases toward
  // the chosen one, and the opacities in animateSpheres() blend by those weights.

  const SHAPES = ["wire", "dust", "fractal", "spikes", "boring"];
  const biggest = Math.max(...SECTIONS.map((s) => s.radius));

  // The 12 corners of an icosahedron, as directions: where the fractal puts its children
  const ICO = (() => {
    const g = (1 + Math.sqrt(5)) / 2;
    return [[-1, g, 0], [1, g, 0], [-1, -g, 0], [1, -g, 0], [0, -1, g], [0, 1, g], [0, -1, -g], [0, 1, -g], [g, 0, -1], [g, 0, 1], [-g, 0, -1], [-g, 0, 1]]
      .map(([x, y, z]) => new THREE.Vector3(x, y, z).normalize());
  })();

  // n points spread evenly over a sphere of radius r (the golden-angle spiral),
  // each nudged a little off the shell so the cloud looks soft, not printed
  function spherePoints(n, r) {
    const out = new Float32Array(n * 3), turn = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < n; i++) {
      const y = 1 - (2 * (i + 0.5)) / n, ring = Math.sqrt(1 - y * y), a = i * turn + 0.08 * (Math.random() - 0.5);
      const d = r * (1 + 0.05 * (Math.random() + Math.random() - 1));
      out[i * 3] = Math.cos(a) * ring * d; out[i * 3 + 1] = y * d; out[i * 3 + 2] = Math.sin(a) * ring * d;
    }
    return out;
  }
  const pointsOf = (positions, color, size) => {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const points = new THREE.Points(geometry, new THREE.PointsMaterial({ color, size, map: dotTexture, transparent: true, opacity: 0, depthWrite: false }));
    points.frustumCulled = false;
    return points;
  };
  const wireOf = (r, color, segments = Math.round(12 + r * 8)) => new THREE.Mesh(
    new THREE.SphereGeometry(r, segments, segments),
    new THREE.MeshBasicMaterial({ color, wireframe: true, transparent: true, opacity: 0, depthWrite: false }));
  const dustCount = (r) => Math.round(90 + 300 * r * r);
  const dustSpeed = (r, i) => (0.04 + 0.12 / r) * (i % 2 ? 1 : -1);
  // spikes: how far a point on the shell (rest position x,y,z, radius r) is pushed out
  function spikeAt(x, y, z, r, swell) {
    const theta = Math.atan2(z, x), phi = Math.acos(Math.max(-1, Math.min(1, y / r)));
    return 1 + 0.45 * swell * Math.max(0, Math.sin(4 * theta) * Math.sin(4 * phi)) ** 4;
  }
  function fractalOf(r, color) {
    const group = new THREE.Group(), seeds = [], parts = [];
    for (const d of ICO) {
      const child = wireOf(r * 0.2, color, 10);
      child.position.copy(d).multiplyScalar(r);
      group.add(child);
      parts.push(child);
      for (const e of ICO) seeds.push(d.x * r + e.x * r * 0.3, d.y * r + e.y * r * 0.3, d.z * r + e.z * r * 0.3);
    }
    const lights = pointsOf(new Float32Array(seeds), color, 0.07);
    group.add(lights);
    parts.push(lights);
    return { group, parts };
  }

  let shape = openingLook().shape;      // the address's, or the wire scene (js/looks.js)
  const shapeWeight = Object.fromEntries(SHAPES.map((s) => [s, s === shape ? 1 : 0]));

  // Every sphere gets the extra pieces now, hung on its wireframe so they
  // breathe, peel and hide with it; only the shape's weight decides what shows.
  spheres.forEach((sphere, i) => {
    const r = sphere.section.radius;
    sphere.dust = pointsOf(spherePoints(dustCount(r), r), sphere.section.color, 0.06);
    sphere.dustSpeed = dustSpeed(r, i);
    sphere.wire.add(sphere.dust);
    sphere.rest = sphere.wire.geometry.attributes.position.array.slice();   // for the spikes
    sphere.spiked = false;
    if (r === biggest) {
      sphere.fractal = fractalOf(r, sphere.section.color);
      sphere.wire.add(sphere.fractal.group);
    }
  });

  function setShape(s) { if (SHAPES.includes(s)) shape = s; }

  function animateShapes(t, dt) {
    const k = REDUCED_MOTION ? 1 : 1 - Math.exp(-2.5 * dt);
    for (const s of SHAPES) shapeWeight[s] += ((s === shape ? 1 : 0) - shapeWeight[s]) * k;
    const motion = REDUCED_MOTION ? 0 : 1;
    for (const sphere of spheres) {
      const r = sphere.section.radius;
      sphere.dust.rotation.y = motion * t * sphere.dustSpeed;
      sphere.dust.rotation.x = motion * t * sphere.dustSpeed * 0.3;
      if (sphere.fractal) { sphere.fractal.group.rotation.y = motion * t * 0.06; sphere.fractal.group.rotation.z = motion * t * 0.03; }
      // spikes: push the wireframe's points out; once they're gone, put it back once
      const amount = shapeWeight.spikes;
      if (amount < 0.002 && !sphere.spiked) continue;
      const pos = sphere.wire.geometry.attributes.position, rest = sphere.rest;
      const swell = amount * (REDUCED_MOTION ? 0.7 : 0.5 + 0.5 * Math.sin(t * 1.2 - r * 1.3));
      for (let i = 0; i < pos.count; i++) {
        const x = rest[i * 3], y = rest[i * 3 + 1], z = rest[i * 3 + 2];
        const f = amount < 0.002 ? 1 : spikeAt(x, y, z, r, swell);
        pos.array[i * 3] = x * f; pos.array[i * 3 + 1] = y * f; pos.array[i * 3 + 2] = z * f;
      }
      pos.needsUpdate = true;
      sphere.spiked = amount >= 0.002;
    }
  }



  // ---------- Picking: which sphere is under a screen position? ----------

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const center = new THREE.Vector3(0, 0, 0);

  // For each sphere, measure how close the mouse ray passes to its center;
  // of the spheres the ray goes through, pick the smallest. Peeled shells
  // (see "Layers") don't count.
  function sectionAt(clientX, clientY) {
    pointer.x = (clientX / innerWidth) * 2 - 1;      // pixels → -1..1
    pointer.y = -(clientY / innerHeight) * 2 + 1;    // screen y points down, 3D y points up
    if (wonderOn) return null;     // wonder: the spheres are gone
    raycaster.setFromCamera(pointer, camera);
    world.updateMatrixWorld();
    let best = null;
    for (const [i, { section, pos, peelGoal, wire }] of spheres.entries()) {
      if (i >= SECTIONS.length && (wonderOn || !["wire", "fractal"].includes(shape))) continue;
      if (peelGoal > 0) continue;                  // peeled away: not there to click
      center.copy(pos).applyMatrix4(world.matrixWorld);
      const phoneWire = innerWidth <= 640 && shape === "wire" && document.body.classList.contains("sphere-navigation");
      const radius = section.radius * (phoneWire ? wire.scale.x : 1);
      if (raycaster.ray.distanceToPoint(center) <= radius && (!best || section.radius < best.radius)) best = section;
    }
    return best;
  }

  // The enclosing shells can surround the camera and make the whole page a hit.
  // Use the largest complete shell in the left half as the visible sphere boundary.
  function insideVisibleSphere(clientX, clientY) {
    world.updateMatrixWorld();
    camera.updateMatrixWorld();
    const focal = innerHeight / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
    let disc = null;
    for (const sphere of spheres) {
      if (sphere.peelGoal > 0) continue;
      const c = sphere.pos.clone().applyMatrix4(world.matrixWorld);
      const distance = c.distanceTo(camera.position);
      const radius = sphere.section.radius * sphere.wire.scale.x;
      if (distance <= radius) continue;
      const projected = c.clone().project(camera);
      const x = (projected.x + 1) * innerWidth / 2;
      const y = (1 - projected.y) * innerHeight / 2;
      const r = focal * radius / Math.sqrt(distance * distance - radius * radius);
      const phoneWire = innerWidth <= 640 && shape === "wire" && document.body.classList.contains("sphere-navigation");
      if (!phoneWire && (x - r < 0 || x + r > (innerWidth <= 640 ? innerWidth : innerWidth / 2) || y - r < 0 || y + r > innerHeight)) continue;
      if (!disc || r > disc.r) disc = { x, y, r };
    }
    return !disc || Math.hypot(clientX - disc.x, clientY - disc.y) <= disc.r;
  }

  // ---------- Animation: one small function per job ----------

  // ---------- Theme: repaint everything when midnight/light switches ----------

  let colors = palette();                          // the current theme's 3D colors (theme.js)

  function applyTheme() {
    colors = palette();
    for (const sphere of spheres) {
      sphere.color = sectionColor(sphere.section, SECTIONS);
      sphere.glow.material.color.set(sphere.color);
      sphere.glow.material.emissive.set(sphere.color);
    }
    for (const dot of [haloDot, coreDot]) dot.color.set(colors.dots.color);
    floor?.paint(colors.dots.color, colors.pageBackground);
    haloDot.opacity = colors.dots.halo;
    coreDot.opacity = colors.dots.core;
    // Additive "light" sparks glow on dark but vanish on white, so light mode draws them normally
    sparks.material.blending = colors.additiveSparks ? THREE.AdditiveBlending : THREE.NormalBlending;
    sparks.material.needsUpdate = true;            // blending changes need the shader rebuilt
  }
  applyTheme();
  onThemeChange(applyTheme);

  // Slow breathing, plus a pulse on the hovered sphere (white at midnight, black in light mode)
  function animateSpheres(t, dt) {
    if (wonderOn) for (const s of spheres) s.peelGoal = 1;   // they stay away until it's clicked again
    else if (state.current && !peelTune.hold) restore();            // opening a section brings every shell back
    const k = REDUCED_MOTION ? 1 : 1 - Math.exp(-peelTune.rate * dt);
    for (const [si, sphere] of spheres.entries()) {
      const { section, glow, wire, offset, color } = sphere;
      // a peeled shell swells a little and fades out (see "Layers")
      sphere.peel += (sphere.peelGoal - sphere.peel) * k;
      const gone = sphere.peel;
      const breathe = (REDUCED_MOTION ? 1 : 1 + 0.008 * Math.sin(2 * t + offset)) * (1 + peelTune.swell * gone);
      const W = shapeWeight;
      glow.rotation.y = wire.rotation.y = REDUCED_MOTION ? 0 : gone * peelTune.twist * (si % 2 ? 1 : -1);   // unspool twist
      // On phones, give each visible wire shell a 44px radial band.
      // The camera projects a sphere to focal*r/sqrt(distance²-r²).
      const phoneWire = innerWidth <= 640 && shape === "wire" && document.body.classList.contains("sphere-navigation");
      const focal = innerHeight / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
      const pixels = (spheres.length - si) * 44;
      const radius = camera.position.length() * pixels / Math.hypot(focal, pixels);
      const scale = phoneWire ? radius / section.radius : breathe;
      glow.scale.setScalar(scale);
      wire.scale.setScalar(scale);
      glow.visible = wire.visible = gone < 0.98 && (si < SECTIONS.length || (!wonderOn && ["wire", "fractal"].includes(shape)));

      const hot = section === state.hovered;
      wire.material.color.set(hot ? colors.hot : color);
      // each shape's share of the lines, the glow and the dust (see "Shapes")
      const lines = W.wire + W.spikes + 0.7 * W.fractal + W.boring;   // dust has no lines (boring hides the canvas)
      wire.material.opacity = Math.min(1, colors.wire[hot ? 1 : 0] * (phoneWire ? 2.4 : 1)) * (1 - gone) * lines;
      // dust has no glow behind it: only the points
      glow.material.opacity = colors.glow[hot ? 1 : 0] * (1 - gone) * (1 - W.dust);
      sphere.dust.material.color.set(hot ? colors.hot : color);
      sphere.dust.material.opacity = (hot ? 0.95 : 0.7) * W.dust * (1 - gone);
      sphere.dust.visible = W.dust > 0.002;
      if (sphere.fractal) {
        sphere.fractal.group.visible = W.fractal > 0.002;
        sphere.fractal.parts.forEach((part, n) => {
          part.material.color.set(hot || n === years.hoverChild() ? colors.hot : color);
          part.material.opacity = Math.min(0.95, colors.wire[hot || n === years.hoverChild() ? 1 : 0] * 1.3) * W.fractal * (1 - gone);
        });
      }
      glow.material.emissiveIntensity = hot ? 1.5 + 0.3 * Math.sin(10 * t) : 0.4;
    }
  }

  // ---------- Layers: H peels the shells one at a time (js/layers.js) ----------
  // peel(i): shell i swells and fades away; restore(): every shell returns.
  // Opening a section restores them.
  function peel(i) { if (spheres[i]) spheres[i].peelGoal = 1; }
  function peelBack(i) { if (spheres[i]) spheres[i].peelGoal = 0; }   // one shell returns
  const peelTune = { hold: false, rate: 3, swell: 0.35, twist: 0 };
  function tune(t) { Object.assign(peelTune, t); }
  function ringsRate(r) { ringRate = r; }
  function restore() { for (const s of spheres) s.peelGoal = 0; }
  // H's time filter (js/timefilter.js): the outer n shells are lifted and the rest stay; opening a section does not bring them back while it holds
  function peelShells(n) { spheres.forEach((s, i) => { s.peelGoal = i < n ? 1 : 0; }); peelTune.hold = n > 0; }
  // where shell i's rim is on screen, up and to the right of its centre: the spot the H control rides
  const rimV = new THREE.Vector3(), rimR = new THREE.Vector3(), rimU = new THREE.Vector3();
  function shellRim(i, degrees = 38) {
    const s = spheres[i];
    if (!s) return null;
    world.updateMatrixWorld(true);
    camera.updateMatrixWorld(true);
    const r = s.section.radius * s.wire.scale.x, a = (degrees * Math.PI) / 180;
    rimR.setFromMatrixColumn(camera.matrixWorld, 0); rimU.setFromMatrixColumn(camera.matrixWorld, 1);
    rimV.setFromMatrixPosition(world.matrixWorld).addScaledVector(rimR, r * Math.cos(a)).addScaledVector(rimU, r * Math.sin(a)).project(camera);
    return { x: (rimV.x + 1) / 2 * innerWidth, y: (1 - rimV.y) / 2 * innerHeight, behind: rimV.z > 1 };
  }

  // ---------- Calm: when the visitor holds still (js/stillness.js) ----------
  // The spin and the rings slow to a stop; any movement starts them again.
  let calm = 0, calmGoal = 0, spinTime = 0;
  function setCalm(on) { calmGoal = on ? 1 : 0; }
  // Hold: the cursor is on a node, so every motion stops where it is (spin, rings, pulses, wonder, shapes) and the node and its title stay put.
  // It is a flag the pointer sets each move and clears on leaving, so the sphere never stays frozen; `motion` is the clock the animations read.
  let held = false, motion = 0;
  function setHold(on) { held = !!on; }

  // Spin each ring in its own tilted plane. setRings(false) (the first H,
  // js/layers.js) draws them in to nothing; setRings(true) spreads them back.
  let ringScale = 1, ringsOn = true, ringRate = 3;
  function setRings(on) { if (!wonderOn) ringsOn = on; }
  function animateRings(dt) {
    const target = ringsOn ? 1 : 0;
    ringScale += (target - ringScale) * (REDUCED_MOTION ? 1 : 1 - Math.exp(-ringRate * dt));
    for (const ring of rings) {
      ring.rotation.z = spinTime * ring.userData.speed;
      ring.scale.setScalar(Math.max(ringScale, 0.001));
      ring.visible = ringScale > 0.01 && yearMode !== "wire";   // wire's year strands take the dots' place
    }
  }

  // Sparks fly out SPARK_TRAVEL units, then restart at the surface (the % trick)
  function animateSparks(t) {
    const hovered = state.hovered;
    sparks.visible = hovered !== null && !wonderOn;
    if (!hovered) return;
    const from = spheres.find((s) => s.section === hovered).pos;

    sparks.material.color.set(sectionColor(hovered, SECTIONS));
    for (let i = 0; i < SPARK_COUNT; i++) {
      const p = sparkData[i];
      const distance = hovered.radius + ((t * p.speed + p.offset) % SPARK_TRAVEL);
      sparkPositions[i * 3]     = from.x + p.dir.x * distance;
      sparkPositions[i * 3 + 1] = from.y + p.dir.y * distance;
      sparkPositions[i * 3 + 2] = from.z + p.dir.z * distance;
    }
    sparkGeometry.attributes.position.needsUpdate = true;   // send the new positions to the GPU
  }

  // Glide the camera toward its goal: the open sphere, or home
  const cameraGoal = new THREE.Vector3(0, 0, HOME_DISTANCE);  // where the camera wants to be
  const lookGoal = new THREE.Vector3();                        // where it wants to look
  const look = new THREE.Vector3();                            // where it's looking now

  function animateCamera(dt) {
    const current = state.current;
    if (document.body.classList.contains("sphere-navigation")) {
      const landing = document.body.classList.contains("sphere-landing");
      const index = shellSections.indexOf(current?.name);
      const distance = landing || index < 0 ? HOME_DISTANCE : spheres[index].section.radius * 3.2 + 1.5;
      const shift = landing || camera.aspect <= 1 ? 0 : Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * distance * camera.aspect * 0.5;
      cameraGoal.set(shift, 0, distance);
      if (innerWidth <= 640 && shape === "wire") lookGoal.set(0, 0, 0);
      else lookGoal.set(shift + state.mouse.x * 0.5, state.mouse.y * 0.5, 0);
    } else if (current) {
      // Close enough to frame the sphere, shifted so it sits in the left half
      const distance = current.radius * 3.2 + 1.5;
      const halfWidth = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * distance * camera.aspect;
      const shift = camera.aspect > 1 ? halfWidth * 0.5 : 0;  // tall screens: no shift
      cameraGoal.set(shift, 0, distance);
      lookGoal.set(shift + state.mouse.x * 0.5, state.mouse.y * 0.5, 0);   // leans toward the cursor here too
    } else {
      // Home: centered, leaning slightly toward the mouse
      cameraGoal.set(0, 0, HOME_DISTANCE);
      lookGoal.set(state.mouse.x * 0.5, state.mouse.y * 0.5, 0);
    }

    // Move a fraction of the remaining distance each frame: fast when far,
    // gentle on arrival. Based on elapsed time, so 60Hz and 120Hz feel the same.
    const k = REDUCED_MOTION && document.body.classList.contains("sphere-navigation") ? 1 : 1 - Math.exp(-CAMERA_EASE * dt);
    camera.position.lerp(cameraGoal, k);
    look.lerp(lookGoal, k);
    camera.lookAt(look);
  }


  // ---------- Year arcs: the saved links inside wire, fractal and cloud ----------
  // One point for each of the 299 saved links, in the 13 rings of the arcs view (earlier, then 2015 to 2026; js/yearlayout.js).
  // The look picker sets the mode (js/looks.js → js/yearshapes.js → setYearMode) and the picked year (years.pick):
  //   wire     13 strands, earliest outermost, replace the orbit dots; a link is a bead on its year's strand; a picked year's strand lights
  //   cloud    the points sit on 13 nested shells in place of wonder's sparks; a picked year's points slide into one arc facing the viewer, the rest dim
  //   fractal  the twelve children are 2015 to 2026 and the outer shell is "earlier"; a picked year's links open as a ring around its child
  // The points live in `world`, so they turn with everything; a slide's target is a spot facing the camera, taken into
  // `world`'s own space each frame.
  const years = (() => {
    const list = yearRings(), K = list.length;
    const items = list.flatMap((r) => r.recs.map((rec, i) => ({ rec, k: r.k, i, n: r.recs.length, name: r.name })));
    const N = items.length, byId = new Map(items.map((it, j) => [it.rec.id, j]));
    const wireAt = new Float32Array(N * 3), cloudAt = new Float32Array(N * 3);
    const group = new THREE.Group();
    group.visible = false;
    world.add(group);
    const X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3(), w = new THREE.Vector3();
    // a point of strand k at angle a, after the strand's own turn
    const onStrand = (k, a, out) => {
      const R = radiusOf(k, K), t = strandTurn(k);
      return out.set(R * Math.cos(a), R * Math.sin(a), 0).applyAxisAngle(X, t.x).applyAxisAngle(Y, t.y);
    };
    items.forEach((it, j) => {
      onStrand(it.k, beadAngle(it.i, it.n), v).toArray(wireAt, j * 3);
      cloudAt.set(shellPoint(it.i, it.n, radiusOf(it.k, K), it.k * 0.9), j * 3);
    });
    // the strands: a fine string of points each (the vendored three.js has no lines)
    const PER = 260, strandAt = new Float32Array(K * PER * 3);
    for (let k = 0; k < K; k++) for (let s = 0; s < PER; s++) onStrand(k, (2 * Math.PI * s) / PER, v).toArray(strandAt, (k * PER + s) * 3);
    const make = (positions, count, size) => {
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute("color", new THREE.BufferAttribute(new Float32Array(count * 4), 4));
      const points = new THREE.Points(geometry, new THREE.PointsMaterial({ size, map: dotTexture, vertexColors: true, transparent: true, depthWrite: false }));
      points.frustumCulled = false;
      group.add(points);
      return { points, geometry, color: geometry.attributes.color.array };
    };
    const pos = new Float32Array(N * 3);
    let keep = null;                                    // the ids still on the sphere while H has peeled it (js/timefilter.js); null = all
    const keepA = new Float32Array(N).fill(1);          // each point's own fade, 1 drawn and pickable, 0 gone
    const dots = make(pos, N, 0.14), strands = make(strandAt, K * PER, 0.085);

    let mode = null, picked = -1, hover = -1, fade = 0, outerOff = false;   // outerOff: H's first press lifts the outer (earlier) ring   // hover: the ring a press here would take (input.js), lit like a hovered sphere
    const ringT = new Float32Array(K), ringA = new Float32Array(K), strandA = new Float32Array(K);
    const rgb = Array.from({ length: K }, () => [0.5, 0.5, 0.5]);
    const paint = () => {
      list.forEach((r, k) => {
        const v = parseInt(sectionColor(SECTIONS[k % SECTIONS.length], SECTIONS).slice(1), 16);
        rgb[k] = [(v >> 16) / 255, ((v >> 8) & 255) / 255, (v & 255) / 255];
      });
      for (const p of [dots, strands]) {
        const add = colors.additiveSparks ? THREE.AdditiveBlending : THREE.NormalBlending;
        if (p.points.material.blending !== add) { p.points.material.blending = add; p.points.material.needsUpdate = true; }
      }
    };
    paint();
    onThemeChange(paint);

    // the twelve children and the shell, in `world`'s space, by ring: ring 0 is the shell (earlier), the rest are the children (childOf)
    const anchors = Array.from({ length: K }, () => new THREE.Vector3());
    const anchorsAt = () => {
      const big = spheres.find((s) => s.fractal);
      anchors[0].set(0, 0, 0);
      if (!big) return;
      for (const r of list) {
        const i = childOf(r.name);                                   // -1 is the shell; the corners of the icosahedron are the children
        if (i >= 0) { big.fractal.parts[i].getWorldPosition(v); anchors[r.k].copy(world.worldToLocal(v)); }
      }
    };

    const alphaOf = (k) => {
      if (mode === "wire") return k === hover ? 1 : picked < 0 ? 0.9 : k === picked ? 1 : 0.3;
      if (mode === "cloud") return k === hover ? 1 : picked < 0 ? 0.9 : k === picked ? 1 : 0.12;
      if (mode === "fractal") return k === picked ? 1 : 0;
      return 0;
    };
    const strandGoal = (k) => (mode === "wire" ? (k === hover ? 1 : picked < 0 ? 0.55 : k === picked ? 1 : 0.15) : 0);

    function step(t, dt) {
      const show = !!mode;
      const e = REDUCED_MOTION ? 1 : 1 - Math.exp(-4 * dt);
      fade += ((show ? 1 : 0) - fade) * e;
      group.visible = fade > 0.01;
      if (!group.visible) return;
      world.updateMatrixWorld(true);
      if (mode === "fractal") anchorsAt();
      for (let k = 0; k < K; k++) {
        ringT[k] += (((mode === "cloud" || mode === "fractal") && k === picked ? 1 : 0) - ringT[k]) * e;
        const gone = outerOff && k === 0;
        ringA[k] += ((gone ? 0 : alphaOf(k)) - ringA[k]) * e;
        strandA[k] += ((gone ? 0 : strandGoal(k)) - strandA[k]) * e;
      }
      const sliding = (k) => ringT[k] > 0.002;
      items.forEach((it, j) => {
        keepA[j] += ((keep && !keep.has(it.rec.id) ? 0 : 1) - keepA[j]) * e;
        const k = it.k, r = mode === "wire" ? wireAt : cloudAt;
        let x = r[j * 3], y = r[j * 3 + 1], z = r[j * 3 + 2];
        if (mode === "fractal") { x = anchors[k].x; y = anchors[k].y; z = anchors[k].z; }
        if (sliding(k)) {
          // the spot in front of the camera, taken into world's space
          if (mode === "cloud") v.set(...arcPoint(it.i, it.n));
          else { v.set(...ringPoint(it.i, it.n, FRACTAL_RING * (k === 0 ? 3.6 : 1))); v.add(w.copy(anchors[k]).applyMatrix4(world.matrixWorld)); }
          world.worldToLocal(v);
          x += (v.x - x) * ringT[k]; y += (v.y - y) * ringT[k]; z += (v.z - z) * ringT[k];
        }
        pos[j * 3] = x; pos[j * 3 + 1] = y; pos[j * 3 + 2] = z;
        const c = rgb[k];
        dots.color[j * 4] = c[0]; dots.color[j * 4 + 1] = c[1]; dots.color[j * 4 + 2] = c[2]; dots.color[j * 4 + 3] = ringA[k] * fade * keepA[j];
      });
      for (let k = 0; k < K; k++) {
        const c = rgb[k];
        for (let s = 0; s < PER; s++) { const o = (k * PER + s) * 4; strands.color[o] = c[0]; strands.color[o + 1] = c[1]; strands.color[o + 2] = c[2]; strands.color[o + 3] = strandA[k] * fade; }
      }
      dots.geometry.attributes.position.needsUpdate = true;
      dots.geometry.attributes.color.needsUpdate = true;
      strands.geometry.attributes.color.needsUpdate = true;
      strands.points.visible = mode === "wire";
    }

    // pixels of a point in `world`'s space
    const toScreen = (x, y, z, out) => {
      v.set(x, y, z).applyMatrix4(world.matrixWorld).project(camera);
      return out.set((v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight, v.z);
    };
    const s2 = new THREE.Vector3();
    const live = () => mode && fade > 0.5;
    // a point behind the camera projects to a mirrored spot with z beyond 1: it is not on screen
    const seen = (p) => p.z > -1 && p.z < 1 && p.x > -20 && p.y > -20 && p.x < innerWidth + 20 && p.y < innerHeight + 20;

    // what a press at (x, y) lands on: a link (and its ring), a wire strand or a fractal child (a ring), else null
    function at(x, y) {
      if (!live()) return null;
      let best = null, d = mode === "cloud" ? 8 : 5;                 // tight: a bead or point only where it is drawn, so a press on a sphere is the sphere's
      const need = mode === "cloud" ? 0.1 : 0.3;
      items.forEach((it, j) => {
        if (ringA[it.k] < need || keepA[j] < 0.5) return;
        toScreen(pos[j * 3], pos[j * 3 + 1], pos[j * 3 + 2], s2);
        if (!seen(s2)) return;
        const dd = Math.hypot(s2.x - x, s2.y - y);
        if (dd < d) { d = dd; best = { rec: it.rec, name: it.name }; }
      });
      if (best) return best;
      if (mode === "wire") {
        let name = null, dist = 3;
        for (let k = outerOff ? 1 : 0; k < K; k++) for (let s = 0; s < PER; s += 2) {
          toScreen(strandAt[(k * PER + s) * 3], strandAt[(k * PER + s) * 3 + 1], strandAt[(k * PER + s) * 3 + 2], s2);
          if (!seen(s2)) continue;
          const dd = Math.hypot(s2.x - x, s2.y - y);
          if (dd < dist) { dist = dd; name = list[k].name; }
        }
        return name ? { name } : null;
      }
      if (mode === "fractal") {
        // a child only inside its drawn size, and only on the viewer's side of the shell
        toScreen(0, 0, 0, s2); const mid = s2.z;
        const r3 = biggest * 0.2;
        let name = null, dist = 1e9;
        for (let k = 1; k < K; k++) {
          toScreen(anchors[k].x, anchors[k].y, anchors[k].z, s2);
          if (!seen(s2) || s2.z > mid) continue;
          const cx = s2.x, cy = s2.y;
          v.set(anchors[k].x, anchors[k].y, anchors[k].z).applyMatrix4(world.matrixWorld);
          w.setFromMatrixColumn(camera.matrixWorld, 0).multiplyScalar(r3).add(v).project(camera);
          const px = Math.hypot((w.x + 1) / 2 * innerWidth - cx, (1 - w.y) / 2 * innerHeight - cy);   // the child's radius in pixels
          const dd = Math.hypot(cx - x, cy - y);
          if (dd < px && dd < dist) { dist = dd; name = list[k].name; }
        }
        return name ? { name } : null;
      }
      return null;
    }

    return {
      mode: (m) => { mode = m; },
      outer: (off) => { outerOff = !!off; },
      keep: (ids) => { keep = ids ? new Set(ids) : null; },
      hover: (name) => { hover = name == null ? -1 : list.findIndex((r) => r.name === name); },
      // the fractal child (0 to 11) under the pointer's target, for js/scene.js's lighting of a hovered sphere; -1 for none
      hoverChild: () => (mode === "fractal" && hover > 0 ? childOf(list[hover].name) : -1),
      pick: (name) => { picked = name == null ? -1 : list.findIndex((r) => r.name === name); },
      at,
      // the pixel a link sits at now, and its ring's color: where its screen's stem hangs (js/screens.js)
      light(id) {
        const j = byId.get(id);
        if (j == null || !live() || ringA[items[j].k] < 0.05 || keepA[j] < 0.5) return null;   // a dot that is not drawn has no stem
        toScreen(pos[j * 3], pos[j * 3 + 1], pos[j * 3 + 2], s2);
        if (!seen(s2)) return null;
        const c = rgb[items[j].k];
        return { x: s2.x, y: s2.y, color: "#" + c.map((u) => Math.round(u * 255).toString(16).padStart(2, "0")).join("") };
      },
      // where each year's label goes: wire's picked strand, fractal's children and outer shell; cloud has none
      labels() {
        if (!live() || (mode !== "wire" && mode !== "fractal")) return [];
        const out = [];
        for (const r of list) {
          if (mode === "wire" && r.k !== picked) continue;   // wire names only the picked strand: thirteen turning labels would crowd the sphere
          if (mode === "wire") onStrand(r.k, 0, v); else v.copy(anchors[r.k]);
          if (mode === "fractal" && r.k === 0) v.set(0, biggest, 0);
          toScreen(v.x, v.y, v.z, s2);
          if (seen(s2)) out.push({ name: r.name, x: s2.x, y: s2.y });
        }
        return out;
      },
      step,
    };
  })();


  // ---------- The loop ----------

  const clock = new THREE.Clock();
  const autoSpin = REDUCED_MOTION ? 0 : 1;

  // Nothing needs drawing when boring mode (js/boring.js) hides the canvas, or
  // while a detail view or an enlarged picture covers it: the blurred spheres
  // behind it just hold still, and the blur isn't redone every frame.
  let paused = false, asked = false, covered = false;
  function update() {
    const on = asked || covered;
    if (on === paused) return;
    paused = on;
    if (!on) { clock.getDelta(); requestAnimationFrame(loop); }   // pick up without a jump
  }
  function setPaused(on) { asked = on; update(); }
  const dialogs = [...document.querySelectorAll("#popup, #lightbox")];
  const watchDialogs = () => { covered = dialogs.some((d) => d.open); update(); };
  new MutationObserver(watchDialogs).observe(document.body, { attributes: true, attributeFilter: ["open"], subtree: true });

  let skip = false;                      // once everything has gone still: every other frame
  function loop() {
    if (paused) return;
    try { frame(); } catch (err) { console.error(err); }   // one bad frame must not stop the next
    requestAnimationFrame(loop);         // the browser pauses this automatically in background tabs
  }
  function frame() {
    if (calm > 0.99 && (skip = !skip)) return;
    const real = clock.getDelta();       // seconds since the last frame
    const dt = real;                     // easings (hover light) keep running; time and spin stop while a node is held (setHold)
    motion += held ? 0 : dt;
    const t = motion;                    // animation time: stops while held

    // spin time runs slower as things calm, and stops when they're still
    calm += (calmGoal - calm) * (REDUCED_MOTION ? 1 : 1 - Math.exp(-0.8 * dt));
    spinTime += held ? 0 : dt * (1 - calm);
    world.rotation.y = autoSpin * 0.1 * spinTime + state.spin.y;
    world.rotation.x = autoSpin * 0.05 * spinTime + state.spin.x;
    if (floor) floor.points.rotation.y = world.rotation.y * 0.5;   // the floor turns too, more slowly, staying level
    animateSpheres(t, dt);
    animateRings(dt);
    animateSparks(t);
    animateWonder(t, dt);
    animateShapes(t, dt);
    years.step(t, dt);
    animateCamera(dt);

    renderer.render(scene, camera);
  }

  function resize() {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
  }

  // What the rest of the site can use
  return {
    canvas: renderer.domElement,
    sectionAt,
    insideVisibleSphere,
    peel,
    peelBack,
    tune,
    ringsRate,
    setRings,
    holdDust,
    restore,
    peelShells,
    shellRim,
    shellVisible: (i) => !!spheres[i] && spheres[i].peelGoal === 0,
    setLinkFilter: (ids) => years.keep(ids),
    setOuterRing: (off) => years.outer(off),
    setCalm,
    setHold,
    setWonder,
    yearModeNow: () => yearMode,
    setYearMode: (m) => { yearMode = m; years.mode(m); },
    pickYear: (name) => years.pick(name),
    hoverYear: (name) => years.hover(name),
    yearAt: (x, y) => years.at(x, y),
    yearLight: (id) => years.light(id),
    yearLabels: () => years.labels(),
    peelWonder,
    wonder: () => wonderOn,
    shape: () => shape,
    setShape,
    setPaused,
    setGrid,
    layers: () => (wonderOn || !["wire", "fractal"].includes(shape) ? spheres.slice(0, SECTIONS.length) : spheres).map((s) => s.section),
    resize,
    start: loop,
    // Compile the shaders before the first frame, off the main thread where the
    // browser can (KHR_parallel_shader_compile), so starting doesn't freeze the page
    warm: async () => {
      if (renderer.extensions.has("KHR_parallel_shader_compile")) await renderer.compileAsync(scene, camera).catch(() => {});
      else renderer.compile(scene, camera);          // no parallel compile here: do it now, before the fade-in
    },
  };
}


// A soft round dot, drawn once on a 2D canvas, used by rings and sparks
function makeDotTexture() {
  const size = 64;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d");
  const half = size / 2;
  const grad = g.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0,   "rgba(255,255,255,1)");     // solid center
  grad.addColorStop(0.3, "rgba(255,255,255,0.8)");
  grad.addColorStop(1,   "rgba(255,255,255,0)");     // transparent edge
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(c);
}
