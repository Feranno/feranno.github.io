// ================================================================
// LOOKS: the picker in the top-right. Five dots and the palette's name;
// pressing them opens one panel with every palette and every shape, so a
// visitor sees all the looks at once and picks any of them with one press.
//   colors        cell, light, titanium, forest, sea glass (js/theme.js)
//   shape         dust, wire, cloud, world lines (and its trunk and forks, one thought,
//                 mirrored lens and concentric arcs layouts), fractal, spikes (js/scene.js, "Shapes";
//                 cloud is wonder's sparks, which come off the wire spheres;
//                 world lines is the cloud with the lines of js/environment.js behind it)
//   map           the site as a map of its sections and cards (js/map.js); a shape leaves it
//   plain index   boring mode: no spheres (js/boring.js); a shape or Esc leaves it
// Each pick is kept in this browser (js/config.js, REMEMBERED), so a returning
// visitor opens on their last look. An address that asks (?palette=,
// ?shape=, ?wonder=1) still opens exactly as asked.
// Styles: css/style.css, "Look picker".
// ================================================================

import { ASKED, REMEMBERED, remember } from "./config.js";
import { CHOICES, getTheme, choose, swatch } from "./theme.js";
import { SECTIONS } from "./content.js";

// world lines and its four other layouts: the cloud with the lines of js/environment.js behind it
const LINE_LOOKS = { "world lines": "field", "trunk and forks": "trunk", "one thought": "thought", "mirrored lens": "lens", "concentric arcs": "arcs" };
const SHAPES = ["dust", "wire", "cloud", "world lines", "trunk and forks", "one thought", "mirrored lens", "concentric arcs", "fractal", "spikes"];
const SCENE_SHAPES = ["wire", "dust", "fractal", "spikes", "boring"];   // as in js/scene.js

// The look a visit opens on, as js/scene.js shapes: what the address asks,
// else the visitor's last pick, else the dust orb (Dec 10)
export function openingLook() {
  if (ASKED.has("shape") || ASKED.has("wonder")) {
    const shape = ASKED.get("shape");
    if (shape === "map") return { shape: "dust", wonder: false, map: true };
    return { shape: SCENE_SHAPES.includes(shape) ? shape : "dust", wonder: ASKED.get("wonder") === "1" };
  }
  const look = REMEMBERED.look;
  if (look === "cloud") return { shape: "wire", wonder: true };
  if (LINE_LOOKS[look]) return { shape: "wire", wonder: true, lines: LINE_LOOKS[look] };
  if (look === "plain") return { shape: "boring", wonder: false };
  if (look === "map") return { shape: "dust", wonder: false, map: true };
  if (!look) return { shape: "wire", wonder: true, lines: "field" };   // world lines, the default
  return { shape: SCENE_SHAPES.includes(look) ? look : "dust", wonder: false };
}

const el = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  e.append(...kids);
  return e;
};

// Nested rings in the sphere colors, outermost sphere on the outside: the
// spheres seen head-on, small
function rings(colors) {
  const step = 100 / colors.length;
  const stops = [...colors].reverse().map((c, i) => `${c} ${(i * step).toFixed(1)}% ${((i + 1) * step).toFixed(1)}%`);
  return `radial-gradient(circle closest-side, ${stops.join(", ")})`;
}

export function initLooks(scene) {
  const root = document.querySelector("#looks");
  if (!root) return;
  const toggle = root.querySelector("#looks-toggle");
  const panel = root.querySelector("#looks-panel");
  const dots = root.querySelector(".looks-dots");
  const colorGroup = root.querySelector(".looks-colors");
  const shapeGroup = root.querySelector(".looks-shapes");
  const plain = root.querySelector(".looks-plain:not(.looks-map)");
  const mapBtn = root.querySelector(".looks-map");
  const keyHint = root.querySelector(".looks-key");

  const inPlain = () => document.body.classList.contains("boring");
  const inMap = () => document.body.classList.contains("mapmode");
  // (the shape is "boring" before js/boring.js has opened the plain index on a visit that starts there)
  let lines = openingLook().lines || null;                        // world lines on: wonder, with the lines for a background
  const look = () => inMap() ? "map" : inPlain() || scene.shape() === "boring" ? "plain" : scene.wonder() ? (lines ? Object.keys(LINE_LOOKS).find((n) => LINE_LOOKS[n] === lines) : "cloud") : scene.shape();

  const paletteButtons = CHOICES.map((c) => {
    const { bg, colors } = swatch(c.id, SECTIONS);
    const dot = el("i");
    dot.style.setProperty("--dot", colors[Math.floor(colors.length / 2) - 1]);   // a middle sphere's color: the outer ones are pale in most palettes
    dot.dataset.palette = c.id;
    dots.append(dot);
    const chip = el("span", { class: "swatch" });
    chip.style.setProperty("--swatch-bg", bg);
    chip.style.setProperty("--swatch-rings", rings(colors));
    const b = el("button", { type: "button", "aria-pressed": "false" }, chip, c.label);
    b.dataset.palette = c.id;
    b.addEventListener("click", () => { choose(c.id); remember({ palette: c.id }); refresh(); });
    colorGroup.append(b);
    return b;
  });

  const shapeButtons = SHAPES.map((s) => {
    const b = el("button", { type: "button", "aria-pressed": "false" }, s);
    b.dataset.look = s;
    b.addEventListener("click", () => go(s));
    shapeGroup.append(b);
    return b;
  });
  // The plain index fills the page under the panel, so going there closes it
  plain.addEventListener("click", () => {
    const entering = !inPlain();
    go(entering ? "plain" : null);
    if (entering) open(false);
  });

  mapBtn.addEventListener("click", () => {
    const entering = !inMap();
    go(entering ? "map" : null);
    if (entering) open(false);
  });

  // Move to look `next` from wherever the page is. null leaves the plain
  // index or the map for the shape it came from (js/boring.js and js/map.js keep that one).
  function go(next) {
    const now = look();
    if (next === now) return;
    if (lines) { lines = null; dispatchEvent(new Event("worldlines-off")); }   // js/grid.js puts the mycelium back
    if (now === "plain") dispatchEvent(new Event("boring-off"));   // unpauses the scene and puts back the shape from before
    if (now === "map") dispatchEvent(new Event("map-off"));        // unpauses the scene and puts back the shape from before
    if (scene.wonder()) {
      scene.setWonder(false);
      dispatchEvent(new Event("wonder-closed"));                    // js/layers.js starts its count over
    }
    if (next === "map") {
      dispatchEvent(new CustomEvent("map-on", { detail: scene.shape() }));
    } else if (next === "plain") {
      const before = scene.shape();
      scene.setShape("boring");
      dispatchEvent(new CustomEvent("boring-on", { detail: before }));
    } else if (next) {
      const wonder = next === "cloud" || !!LINE_LOOKS[next];
      scene.setShape(wonder ? "wire" : next);
      if (wonder) {
        scene.setWonder(true);
        dispatchEvent(new Event("wonder-opened"));
      }
      if (LINE_LOOKS[next]) { lines = LINE_LOOKS[next]; dispatchEvent(new CustomEvent("worldlines-on", { detail: lines })); }
    }
    remember({ look: look() });
    refresh();
  }

  function refresh() {
    const palette = getTheme(), now = look();
    for (const b of paletteButtons) b.setAttribute("aria-pressed", String(b.dataset.palette === palette));
    for (const d of dots.children) d.classList.toggle("on", d.dataset.palette === palette);
    for (const b of shapeButtons) b.setAttribute("aria-pressed", String(b.dataset.look === now));
    plain.setAttribute("aria-pressed", String(now === "plain"));
    mapBtn.setAttribute("aria-pressed", String(now === "map"));
    keyHint.hidden = now === "plain" || now === "map";                               // H has no spheres to peel there
    const name = CHOICES.find((c) => c.id === palette).label;
    toggle.setAttribute("aria-label", `Looks: ${name}, ${now === "plain" ? "plain index" : now}. Press to choose colors and shape.`);
  }

  function open(yes) {
    panel.hidden = !yes;
    toggle.setAttribute("aria-expanded", String(yes));
    if (yes) refresh();
  }
  toggle.addEventListener("click", () => open(panel.hidden));
  // A press anywhere else closes it; Esc closes it before it can reach boring mode's Esc
  addEventListener("pointerdown", (e) => { if (!panel.hidden && !root.contains(e.target)) open(false); });
  root.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || panel.hidden) return;
    e.stopPropagation();
    open(false);
    toggle.focus();
  });
  // Esc in the plain index leaves it without the picker (js/boring.js): keep the
  // marks and the kept look true. A microtask, so boring.js has handled the
  // event first, whichever listener was added first.
  addEventListener("boring-on", () => queueMicrotask(refresh));
  addEventListener("boring-off", () => queueMicrotask(() => { remember({ look: look() }); refresh(); }));

  // ?wonder=1, or a kept cloud, opens on the clouds
  if (openingLook().wonder) scene.setWonder(true);
  refresh();
}
