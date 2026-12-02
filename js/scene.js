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
import { state } from "./state.js";
import { palette, sectionColor, onThemeChange, CHOICES, paletteFor, sectionColorIn } from "./theme.js";

// Build the whole scene. Throws if the browser can't do WebGL
// (main.js catches that and the site keeps working without 3D).
export function createScene() {

  // ---------- Renderer, camera, lights ----------

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });  // alpha: see-through background
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));   // sharp on retina, capped for speed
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

  const spheres = SECTIONS.map((section) => {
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
  // Clicking "wonder" in the motto (js/wonder.js) calls setWonder(true): the spheres and
  // orbit rings fade, and every shell at once throws off the same sparks a hovered sphere
  // does (see "Sparks"): particles flying out from its surface in every direction, in its
  // colour, so each shell stays a 3D sphere of particles. The cursor peels them: every
  // shell wider than the cursor's distance from the center swells and fades, and comes
  // back when the cursor moves out again. Only another click on "wonder"
  // (setWonder(false)) folds the sparks back and brings the spheres and rings back.

  const wonderGroup = new THREE.Group();          // in `world`, so the clouds turn with everything else
  world.add(wonderGroup);
  const wonderRings = spheres.map((sphere) => {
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

  let wonderOn = false, wonderOut = 0;            // 0 folded in … 1 out in circles
  function setWonder(on) {
    wonderOn = on;
    if (on) everythingOn = false;
    if (on) { for (const s of spheres) s.peelGoal = 1; ringsOn = false; }
    else { restore(); ringsOn = true; }
  }

  function cursorRadius() {                       // the cursor's distance from the center, on the circles' plane (z = 0)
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
    wonderGroup.visible = wonderOut > 0.001;
    if (!wonderGroup.visible) return;
    const edge = wonderOn ? cursorRadius() : Infinity;
    const k = REDUCED_MOTION ? 1 : 1 - Math.exp(-4 * dt);
    const blending = colors.additiveSparks ? THREE.AdditiveBlending : THREE.NormalBlending;
    for (const w of wonderRings) {
      w.peel += ((w.r > edge ? 1 : 0) - w.peel) * k;                   // wider than the cursor: peeled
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
    }
  }


  // ---------- Everything Everywhere All at Once (EXPERIMENT) ----------
  // Pressing "Thauma" in the motto (js/everything.js) calls setEverything(true): the
  // spheres and rings fade and all five palettes (cell, light, titanium, forest,
  // sea glass) fly out from the center as five small worlds on a ring, face on.
  // The ring turns slowly and each world spins on its own. Pressing it again
  // brings the spheres and rings back. (Chosen 2026-12-01: a · Multiverse, over
  // b · Superposition and c · Segments.)

  const everyGroup = new THREE.Group();
  scene.add(everyGroup);                          // not in `world`: the ring stays face on
  everyGroup.visible = false;
  let everyCopies = null;                         // built on first use
  let everythingOn = false, everyOut = 0;         // 0 gone … 1 all there
  let everyHover = null;                          // the palette id of the world under the pointer
  const biggest = Math.max(...SECTIONS.map((s) => s.radius));
  const worldCenter = new THREE.Vector3();

  function buildEverything() {
    const ids = CHOICES.map((c) => c.id);
    everyCopies = ids.map((id, k) => {
      const p = paletteFor(id);
      const copy = new THREE.Group();
      const parts = SECTIONS.map((section) => {
        const color = sectionColorIn(id, section, SECTIONS);
        const segments = Math.round(12 + section.radius * 8);
        const glow = new THREE.Mesh(
          new THREE.SphereGeometry(section.radius, 48, 48),
          new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.4, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false })
        );
        const wire = new THREE.Mesh(
          new THREE.SphereGeometry(section.radius, segments, segments),
          new THREE.MeshBasicMaterial({ color, wireframe: true, transparent: true, opacity: 0, depthWrite: false })
        );
        glow.renderOrder = wire.renderOrder = -section.radius;
        copy.add(glow, wire);
        return { glow, wire };
      });
      everyGroup.add(copy);
      // its place on the ring (the first at the top), and a tilt and spin of its own
      const angle = (k / ids.length) * Math.PI * 2 + Math.PI / 2;
      return { id, copy, parts, wire: p.wire[0], glow: p.glow[0], angle, phase: Math.random() * 10, tilt: (k - 2) * 0.35, lift: 0 };
    });
  }

  // Which world is under a screen position: the nearest one the pointer's ray passes through
  function worldAt(clientX, clientY) {
    if (!everythingOn || !everyCopies || everyOut < 0.9) return null;
    pointer.set((clientX / innerWidth) * 2 - 1, -(clientY / innerHeight) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    everyGroup.updateMatrixWorld();
    let best = null, bestDistance = Infinity;
    for (const c of everyCopies) {
      c.copy.getWorldPosition(worldCenter);
      const along = worldCenter.clone().sub(raycaster.ray.origin).dot(raycaster.ray.direction);
      if (raycaster.ray.distanceToPoint(worldCenter) <= biggest * c.copy.scale.x && along < bestDistance) { best = c.id; bestDistance = along; }
    }
    return best;
  }
  function hoverWorld(id) { everyHover = id; }

  function setEverything(on) {
    if (on && !everyCopies) buildEverything();
    everythingOn = on;
    everyHover = null;
    if (on) { wonderOn = false; for (const s of spheres) s.peelGoal = 1; ringsOn = false; }
    else { restore(); ringsOn = true; }
  }

  function animateEverything(t, dt) {
    if (!everyCopies) return;
    const goal = everythingOn ? 1 : 0;
    everyOut = REDUCED_MOTION ? goal : everyOut + Math.sign(goal - everyOut) * Math.min(Math.abs(goal - everyOut), dt / 1.4);
    everyGroup.visible = everyOut > 0.001;
    if (!everyGroup.visible) return;
    const e = everyOut * everyOut * (3 - 2 * everyOut);           // eased 0 … 1
    const motion = REDUCED_MOTION ? 0 : 1;
    everyGroup.rotation.set(0, 0, motion * t * 0.04);             // the ring of worlds turns slowly
    for (const c of everyCopies) {
      // out from the center onto the ring, each small world spinning on its own
      const r = 3.0 * e;
      c.copy.position.set(Math.cos(c.angle) * r, Math.sin(c.angle) * r, 0);
      // the world under the pointer swells a little and brightens; the others step back
      c.lift += ((everyHover === c.id ? 1 : everyHover ? -0.5 : 0) - c.lift) * (REDUCED_MOTION ? 1 : 1 - Math.exp(-8 * dt));
      c.copy.scale.setScalar((0.12 + 0.21 * e) * (1 + 0.18 * Math.max(0, c.lift)));
      c.copy.rotation.set(0.3 + 0.1 * c.tilt, motion * t * 0.2 + c.phase, -everyGroup.rotation.z);
      const bright = 1 + 0.6 * c.lift;                          // 1.6 hovered … 0.7 stepped back
      for (const { glow, wire } of c.parts) {
        wire.material.opacity = Math.min(0.95, c.wire * 1.3 * bright) * e;
        glow.material.opacity = c.glow * bright * e;
      }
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
    if (wonderOn || everythingOn) return null;     // wonder / everything: the spheres are gone
    raycaster.setFromCamera(pointer, camera);
    world.updateMatrixWorld();
    let best = null;
    for (const { section, pos, peelGoal } of spheres) {
      if (peelGoal > 0) continue;                  // peeled away: not there to click
      center.copy(pos).applyMatrix4(world.matrixWorld);
      if (raycaster.ray.distanceToPoint(center) <= section.radius && (!best || section.radius < best.radius)) best = section;
    }
    return best;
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
    if (everythingOn && state.current) setEverything(false); // opening a section ends Everything
    if (wonderOn || everythingOn) for (const s of spheres) s.peelGoal = 1;   // they stay away until it's clicked again
    else if (state.current) restore();            // opening a section brings every shell back
    const k = REDUCED_MOTION ? 1 : 1 - Math.exp(-3 * dt);
    for (const sphere of spheres) {
      const { section, glow, wire, offset, color } = sphere;
      // a peeled shell swells a little and fades out (see "Layers")
      sphere.peel += (sphere.peelGoal - sphere.peel) * k;
      const gone = sphere.peel;
      const breathe = (REDUCED_MOTION ? 1 : 1 + 0.008 * Math.sin(2 * t + offset)) * (1 + 0.35 * gone);
      glow.scale.setScalar(breathe);
      wire.scale.setScalar(breathe);
      glow.visible = wire.visible = gone < 0.98;

      const hot = section === state.hovered;
      wire.material.color.set(hot ? colors.hot : color);
      wire.material.opacity = colors.wire[hot ? 1 : 0] * (1 - gone);
      glow.material.opacity = colors.glow[hot ? 1 : 0] * (1 - gone);
      glow.material.emissiveIntensity = hot ? 1.5 + 0.3 * Math.sin(10 * t) : 0.4;
    }
  }

  // ---------- Layers: H peels the shells one at a time (js/layers.js) ----------
  // peel(i): shell i swells and fades away; restore(): every shell returns.
  // Opening a section restores them.
  function peel(i) { if (spheres[i]) spheres[i].peelGoal = 1; }
  function restore() { for (const s of spheres) s.peelGoal = 0; }

  // ---------- Calm: when the visitor holds still (js/stillness.js) ----------
  // The spin and the rings slow to a stop; any movement starts them again.
  let calm = 0, calmGoal = 0, spinTime = 0;
  function setCalm(on) { calmGoal = on ? 1 : 0; }

  // Spin each ring in its own tilted plane. setRings(false) (the first H,
  // js/layers.js) draws them in to nothing; setRings(true) spreads them back.
  let ringScale = 1, ringsOn = true;
  function setRings(on) { if (!wonderOn && !everythingOn) ringsOn = on; }
  function animateRings(dt) {
    const target = ringsOn ? 1 : 0;
    ringScale += (target - ringScale) * (REDUCED_MOTION ? 1 : 1 - Math.exp(-3 * dt));
    for (const ring of rings) {
      ring.rotation.z = spinTime * ring.userData.speed;
      ring.scale.setScalar(Math.max(ringScale, 0.001));
      ring.visible = ringScale > 0.01;
    }
  }

  // Sparks fly out SPARK_TRAVEL units, then restart at the surface (the % trick)
  function animateSparks(t) {
    const hovered = state.hovered;
    sparks.visible = hovered !== null && !wonderOn && !everythingOn;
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
    if (current) {
      // Close enough to frame the sphere, shifted so it sits in the left half
      const distance = current.radius * 3.2 + 1.5;
      const halfWidth = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * distance * camera.aspect;
      const shift = camera.aspect > 1 ? halfWidth * 0.5 : 0;  // tall screens: no shift
      cameraGoal.set(shift, 0, distance);
      lookGoal.set(shift, 0, 0);
    } else {
      // Home: centered, leaning slightly toward the mouse
      cameraGoal.set(0, 0, HOME_DISTANCE);
      lookGoal.set(state.mouse.x * 0.5, state.mouse.y * 0.5, 0);
    }

    // Move a fraction of the remaining distance each frame: fast when far,
    // gentle on arrival. Based on elapsed time, so 60Hz and 120Hz feel the same.
    const k = 1 - Math.exp(-CAMERA_EASE * dt);
    camera.position.lerp(cameraGoal, k);
    look.lerp(lookGoal, k);
    camera.lookAt(look);
  }


  // ---------- The loop ----------

  const clock = new THREE.Clock();
  const autoSpin = REDUCED_MOTION ? 0 : 1;

  function loop() {
    const dt = clock.getDelta();         // seconds since the last frame
    const t = clock.elapsedTime;         // seconds since the start

    // spin time runs slower as things calm, and stops when they're still
    calm += (calmGoal - calm) * (REDUCED_MOTION ? 1 : 1 - Math.exp(-0.8 * dt));
    spinTime += dt * (1 - calm);
    world.rotation.y = autoSpin * 0.1 * spinTime + state.spin.y;
    world.rotation.x = autoSpin * 0.05 * spinTime + state.spin.x;
    animateSpheres(t, dt);
    animateRings(dt);
    animateSparks(t);
    animateWonder(t, dt);
    animateEverything(t, dt);
    animateCamera(dt);

    renderer.render(scene, camera);
    requestAnimationFrame(loop);         // the browser pauses this automatically in background tabs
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
    peel,
    setRings,
    restore,
    setCalm,
    setWonder,
    wonder: () => wonderOn,
    setEverything,
    everything: () => everythingOn,
    worldAt,
    hoverWorld,
    layers: () => spheres.map((s) => s.section),
    resize,
    start: loop,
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
