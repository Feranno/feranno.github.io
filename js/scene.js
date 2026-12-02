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
import { palette, sectionColor, onThemeChange } from "./theme.js";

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

  // each ring has its own copy of the dots, so the grazers (js/environment.js)
  // can eat one ring's dots and not the others'
  const rings = RING_TILTS.map((degrees, i) => {
    const ring = new THREE.Group();
    const geometry = ringGeometry.clone();
    ring.add(new THREE.Points(geometry, haloDot));
    ring.add(new THREE.Points(geometry, coreDot));
    ring.userData.geometry = geometry;
    ring.userData.eaten = new Uint8Array(DOTS_PER_RING);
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


  // ---------- Shapes: what the spheres are made of ----------
  // Five shapes, picked with Thauma (see "Thauma" below) or ?shape=… in the address;
  // the choice lasts for the visit, like the palette.
  //   wire     lines of latitude and longitude, the original
  //   dust     a soft cloud of points on each shell, each shell turning its own way
  //   fractal  thinner lines; the outer shell carries twelve small copies of
  //            itself, each ringed with twelve points of light
  //   spikes   spikes on a regular grid that rise and fall, outside in
  //   boring   no spheres at all: the canvas goes away and the homepage becomes a
  //            plain index (js/boring.js). In the orrery it's a bare low-poly outline.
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
  const glowOf = (r, color) => new THREE.Mesh(
    new THREE.SphereGeometry(r, 48, 48),
    new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.4, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }));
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

  const askedShape = new URLSearchParams(location.search).get("shape");
  let shape = SHAPES.includes(askedShape) ? askedShape : "wire";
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


  // ---------- Thauma (EXPERIMENT): choose the spheres' shape from an orrery ----------
  // Pressing "Thauma" in the motto (js/everything.js) calls setEverything(true): the
  // spheres and rings fade, and the five shapes come out as small worlds in the
  // current palette. The shape the spheres have now sits in the middle like a
  // sun; the other four orbit it at different distances and sizes, the far ones
  // slower (Kepler), on faint dotted paths, seen a little from above. Point at a
  // planet and the orbits nearly stop; press it and it glides into the middle,
  // and the spheres come back in that shape (chooseShape). Pressing Thauma again
  // leaves the shape as it was. Colors stay with the palette menu (js/theme.js).

  const everyGroup = new THREE.Group();
  scene.add(everyGroup);                          // not in `world`: it keeps its own steady view
  everyGroup.visible = false;
  let everyCopies = null;                         // built each time it opens
  let everythingOn = false, everyOut = 0;         // 0 gone … 1 all there
  let everyHover = null;                          // the shape under the pointer
  let everyChosen = null, chosenPull = 0;         // a pressed planet glides to the middle
  let orbitTime = 0;                              // runs slower while a world is pointed at
  const worldCenter = new THREE.Vector3();
  const orbitPaths = [];
  // the four planets: distance from the sun, size, and where each starts
  const PLANETS = [{ r: 2.2, size: 0.14 }, { r: 2.95, size: 0.19 }, { r: 3.7, size: 0.2 }, { r: 4.45, size: 0.15 }];
  const SUN_SIZE = 0.34;

  // One small world in shape `kind`, in the current palette: a group, its
  // materials with their resting opacities, and what moves each frame.
  function buildWorld(kind) {
    const p = palette(), group = new THREE.Group(), mats = [], movers = [];
    const wireBase = Math.min(0.9, p.wire[0] * 1.3);
    const add = (object, base, parent = group) => { object.renderOrder = -10; parent.add(object); mats.push({ m: object.material, base }); return object; };
    SECTIONS.forEach((section, i) => {
      const color = sectionColor(section, SECTIONS), r = section.radius;
      if (kind === "wire") {
        add(glowOf(r, color), p.glow[0]);
        add(wireOf(r, color), wireBase);
      } else if (kind === "dust") {
        const dust = add(pointsOf(spherePoints(dustCount(r), r), color, 0.05), 0.75);
        const speed = dustSpeed(r, i);
        movers.push((t) => { dust.rotation.y = t * speed; dust.rotation.x = t * speed * 0.3; });
      } else if (kind === "boring") {
        // one color, few lines, nothing moving: the plain index, as a planet
        add(wireOf(r, p.dots.color, 8), 0.3);
      } else if (kind === "spikes") {
        const wire = add(wireOf(r, color), wireBase);
        const pos = wire.geometry.attributes.position, rest = pos.array.slice();
        movers.push((t) => {
          const swell = REDUCED_MOTION ? 0.7 : 0.5 + 0.5 * Math.sin(t * 1.2 - r * 1.3);
          for (let j = 0; j < pos.count; j++) {
            const x = rest[j * 3], y = rest[j * 3 + 1], z = rest[j * 3 + 2], f = spikeAt(x, y, z, r, swell);
            pos.array[j * 3] = x * f; pos.array[j * 3 + 1] = y * f; pos.array[j * 3 + 2] = z * f;
          }
          pos.needsUpdate = true;
        });
      } else if (kind === "fractal") {
        add(wireOf(r, color), wireBase * 0.7);
        if (r === biggest) {
          const { group: children, parts } = fractalOf(r, color);
          for (const part of parts) mats.push({ m: part.material, base: part.isPoints ? 0.8 : wireBase });
          group.add(children);
          movers.push((t) => { children.rotation.y = t * 0.06; children.rotation.z = t * 0.03; });
        }
      }
    });
    return { group, mats, movers };
  }

  function clearEverything() {
    for (const c of everyCopies ?? []) everyGroup.remove(c.copy);
    for (const { path } of orbitPaths) everyGroup.remove(path);
    orbitPaths.length = 0;
    everyCopies = null;
  }
  function buildEverything() {
    const others = SHAPES.filter((s) => s !== shape);
    everyCopies = [shape, ...others].map((kind, k) => {
      const { group, mats, movers } = buildWorld(kind);
      everyGroup.add(group);
      const c = { id: kind, copy: group, mats, movers, phase: Math.random() * 10, tilt: (k - 2) * 0.35, lift: 0 };
      if (kind === shape) return Object.assign(c, { orbit: 0, size: SUN_SIZE, speed: 0, start: 0 });
      const planet = PLANETS[k - 1];
      return Object.assign(c, { orbit: planet.r, size: planet.size, speed: 0.55 * (2.2 / planet.r) ** 1.5, start: (k - 1) * 1.9 + 0.4 });
    });
    for (const { r } of PLANETS) {
      // the path, drawn as faint dots like the orbit rings
      const n = Math.round(r * 44), dots = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; dots[i * 3] = Math.cos(a) * r; dots[i * 3 + 2] = Math.sin(a) * r; }
      const path = pointsOf(dots, colors.dots.color, 0.05);
      orbitPaths.push({ path, r });
      everyGroup.add(path);
    }
  }
  // A new palette while the orrery is open repaints its worlds
  onThemeChange(() => { if (everyCopies && everythingOn) { clearEverything(); buildEverything(); } });

  // Which world is under a screen position: the nearest one the pointer's ray passes through
  function worldAt(clientX, clientY) {
    if (!everythingOn || !everyCopies || everyOut < 0.9 || everyChosen) return null;
    pointer.set((clientX / innerWidth) * 2 - 1, -(clientY / innerHeight) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    everyGroup.updateMatrixWorld();
    let best = null, bestDistance = Infinity;
    for (const c of everyCopies) {
      c.copy.getWorldPosition(worldCenter);
      const along = worldCenter.clone().sub(raycaster.ray.origin).dot(raycaster.ray.direction);
      const reach = biggest * c.copy.scale.x * everyGroup.scale.x;
      if (raycaster.ray.distanceToPoint(worldCenter) <= reach && along < bestDistance) { best = c.id; bestDistance = along; }
    }
    return best;
  }
  function hoverWorld(id) { everyHover = id; }
  // A pressed planet glides into the middle and the spheres take its shape
  function chooseShape(kind) {
    if (!everythingOn || !SHAPES.includes(kind)) return;
    everyChosen = kind;
    chosenPull = 0;
    everyHover = null;
    setShape(kind);
  }

  function setEverything(on) {
    if (on) { clearEverything(); buildEverything(); }  // the sun is whichever shape the spheres have now
    everythingOn = on;
    everyHover = null;
    if (on) { everyChosen = null; wonderOn = false; for (const s of spheres) s.peelGoal = 1; ringsOn = false; }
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
    if (everyChosen) chosenPull = REDUCED_MOTION ? 1 : Math.min(1, chosenPull + dt / 0.7);
    const pull = chosenPull * chosenPull * (3 - 2 * chosenPull);
    orbitTime += dt * motion * (everyHover || everyChosen ? 0.15 : 1);   // pointing at a world nearly stops the orbits
    everyGroup.scale.setScalar(Math.min(1, camera.aspect / 1.4));       // narrow screens: the whole system shrinks to fit
    everyGroup.rotation.set(0.42, 0, 0);                                // seen a little from above, so the orbits are ellipses
    for (const c of everyCopies) {
      const chosen = c.id === everyChosen;
      const a = c.start + orbitTime * c.speed, r = c.orbit * e * (chosen ? 1 - pull : 1);
      c.copy.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
      // the world under the pointer swells a little and brightens; the others step back
      c.lift += ((everyHover === c.id ? 1 : everyHover ? -0.5 : 0) - c.lift) * (REDUCED_MOTION ? 1 : 1 - Math.exp(-8 * dt));
      const size = chosen ? c.size + (SUN_SIZE - c.size) * pull : c.size;
      c.copy.scale.setScalar(size * (0.35 + 0.65 * e) * (1 + 0.18 * Math.max(0, c.lift)));
      c.copy.rotation.set(0.3 + 0.1 * c.tilt, motion * t * 0.2 + c.phase, 0);
      for (const move of c.movers) move(motion * t);
      const bright = 1 + 0.6 * c.lift;                          // 1.6 pointed at … 0.7 stepped back
      const fade = everyChosen && !chosen ? 1 - pull : 1;       // the rest fade as the chosen one arrives
      for (const { m, base } of c.mats) m.opacity = Math.min(0.95, base * bright) * e * fade;
    }
    for (const { path } of orbitPaths) {
      path.scale.setScalar(Math.max(e, 0.001));
      path.material.color.set(colors.dots.color);
      path.material.opacity = 0.32 * e * (everyHover ? 0.5 : 1) * (everyChosen ? 1 - pull : 1);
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
      const W = shapeWeight;
      glow.scale.setScalar(breathe);
      wire.scale.setScalar(breathe);
      glow.visible = wire.visible = gone < 0.98;

      const hot = section === state.hovered;
      wire.material.color.set(hot ? colors.hot : color);
      // each shape's share of the lines, the glow and the dust (see "Shapes")
      const lines = W.wire + W.spikes + 0.7 * W.fractal + W.boring;   // dust has no lines (boring hides the canvas)
      wire.material.opacity = colors.wire[hot ? 1 : 0] * (1 - gone) * lines;
      // dust has no glow behind it: only the points
      glow.material.opacity = colors.glow[hot ? 1 : 0] * (1 - gone) * (1 - W.dust);
      sphere.dust.material.color.set(hot ? colors.hot : color);
      sphere.dust.material.opacity = (hot ? 0.95 : 0.7) * W.dust * (1 - gone);
      sphere.dust.visible = W.dust > 0.002;
      if (sphere.fractal) {
        sphere.fractal.group.visible = W.fractal > 0.002;
        for (const part of sphere.fractal.parts) {
          part.material.color.set(hot ? colors.hot : color);
          part.material.opacity = Math.min(0.95, colors.wire[hot ? 1 : 0] * 1.3) * W.fractal * (1 - gone);
        }
      }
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
  // the chart (js/chart.js) keeps the rings away while it shows, whatever else asks for them
  let ringsHeld = false;
  const holdRings = (on) => { ringsHeld = on; };
  function animateRings(dt) {
    const target = ringsOn && !ringsHeld ? 1 : 0;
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
      // (not in Thauma: the planets would slide away from the pointer reaching for them)
      if (everythingOn) lookGoal.set(0, 0, 0);
      else lookGoal.set(state.mouse.x * 0.5, state.mouse.y * 0.5, 0);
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

  // Boring mode (js/boring.js) hides the canvas; nothing needs drawing then
  let paused = false;
  function setPaused(on) {
    if (on === paused) return;
    paused = on;
    if (!on) { clock.getDelta(); requestAnimationFrame(loop); }   // pick up without a jump
  }

  function loop() {
    if (paused) return;
    const dt = clock.getDelta();         // seconds since the last frame
    const t = clock.elapsedTime;         // seconds since the start

    // spin time runs slower as things calm, and stops when they're still
    calm += (calmGoal - calm) * (REDUCED_MOTION ? 1 : 1 - Math.exp(-0.8 * dt));
    spinTime += dt * (1 - calm);
    world.rotation.y = autoSpin * 0.1 * spinTime + state.spin.y;
    world.rotation.x = autoSpin * 0.05 * spinTime + state.spin.x;
    if (floor) floor.points.rotation.y = world.rotation.y * 0.5;   // the floor turns too, more slowly, staying level
    animateSpheres(t, dt);
    animateRings(dt);
    animateSparks(t);
    animateWonder(t, dt);
    animateShapes(t, dt);
    animateEverything(t, dt);
    animateCamera(dt);

    renderer.render(scene, camera);
    requestAnimationFrame(loop);         // the browser pauses this automatically in background tabs
  }

  // ---------- Ring dots for the grazers (js/environment.js) ----------
  // ringDots() lists every uneaten dot where it is on screen, as
  // [ring, index, x, y, ...]; eatDot() hides one; regrowDot() puts a random
  // eaten dot back. Hidden rings (H) have nothing to eat.
  const dotOnScreen = new THREE.Vector3();
  function ringDots(out = []) {
    out.length = 0;
    if (ringScale < 0.5 || paused) return out;
    for (let r = 0; r < rings.length; r++) {
      const ring = rings[r], eaten = ring.userData.eaten;
      for (let i = 0; i < DOTS_PER_RING; i++) {
        if (eaten[i]) continue;
        dotOnScreen.set(ringPositions[i * 3], ringPositions[i * 3 + 1], 0).applyMatrix4(ring.matrixWorld).project(camera);
        if (dotOnScreen.z > 1) continue;
        out.push(r, i, (dotOnScreen.x + 1) / 2 * innerWidth, (1 - dotOnScreen.y) / 2 * innerHeight);
      }
    }
    return out;
  }
  function setDot(r, i, on) {
    const ring = rings[r], pos = ring.userData.geometry.attributes.position;
    ring.userData.eaten[i] = on ? 0 : 1;
    pos.setZ(i, on ? 0 : 1e5);                         // far past the camera's reach: gone
    pos.needsUpdate = true;
  }
  const eatDot = (r, i) => setDot(r, i, false);
  function regrowDot() {
    const r = Math.floor(Math.random() * rings.length), eaten = rings[r].userData.eaten;
    const gone = []; for (let i = 0; i < DOTS_PER_RING; i++) if (eaten[i]) gone.push(i);
    if (gone.length) setDot(r, gone[Math.floor(Math.random() * gone.length)], true);
  }
  const regrowAll = () => { for (let r = 0; r < rings.length; r++) for (let i = 0; i < DOTS_PER_RING; i++) if (rings[r].userData.eaten[i]) setDot(r, i, true); };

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
    holdRings,
    restore,
    setCalm,
    setWonder,
    wonder: () => wonderOn,
    setEverything,
    everything: () => everythingOn,
    worldAt,
    hoverWorld,
    chooseShape,
    shape: () => shape,
    setShape,
    setPaused,
    setGrid,
    ringDots,
    eatDot,
    regrowDot,
    regrowAll,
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
