// ================================================================
// LOOKS: the picker in the top-right. Three dots and the palette's name;
// pressing them opens one panel with every palette, the skins and the four
// stops of the spine, so a visitor sees all the looks at once and picks any
// of them with one press.
//   colors        light, midnight (js/theme.js), and cell, forest, sea glass under more,
//                 then skins that keep the palette: wire (the sphere's old shape)
//   view          the tree, bottom up (levelOf, js/views.js); a load with no address opens on the wire sphere with the light palette and grid, scrolling page; phones open on the plain index in light, mycelium off.
//                 list             the plain index of the whole tree (leaves, branches, trunk, roots), no 3D scene (js/boring.js)
// The plain index has a walk (js/walk.js): Shift ↑ ↓ go level to level.
// The three shapes hold the year rings (js/yearshapes.js).
// Nothing picked here is kept: every load with no address opens on the cloud with the
// light palette and grid (scrolling page), and only an address (?shape=, ?palette=, ?overlays=) opens on another.
// Styles: css/style.css, "Look picker".
// ================================================================

import { isPhone } from "./montage-plan.js";
import { CHOICES, getTheme, choose, swatch } from "./theme.js";
import { shellShape } from "./config.js";
import { SECTIONS } from "./content.js";
import { view } from "./state.js";
import { initYearShapes } from "./yearshapes.js";
import { initWalk } from "./walk.js";

const FIRST = "cloud";                                 // where an unknown name opens (a saved arcs or no shape look included)
// the spheres' old shapes, now skins beside the colors: the scene shape each one draws
const SKINS = { wire: "wire", cloud: "wire", "original cloud": "wire" };   // fractal and dust were removed: a saved or asked fractal or dust opens on the original cloud (nameOf)
const CLOUD = new Set(["cloud", "original cloud"]);                                // wonder's clouds of sparks, with no lines behind them ("original cloud" is the sparks as they were before the year rings: no rings, no hover names)
// Overlays, apart from the shape: the grid of squares, mycelium growing on it, and a field of dots (css/style.css).
const OVERLAYS = ["grid", "mycelium", "dots"];
// The look kept for this visit (this tab), so /about's back link and the Back button return to it
const KEY = "feranno-look";
const PHONE = isPhone(innerWidth, matchMedia("(pointer: coarse)").matches);   // desktop opens on wire with the dots and no grid; phones open on the cloud with the grid
const saved = (() => { try { return JSON.parse(sessionStorage.getItem(KEY)); } catch { return null; } })();
const overlaysAsked = () => new Set(saved ? OVERLAYS.filter((o) => saved[o]) : PHONE ? ["grid"] : ["dots"]);
export const openingOverlays = () => Object.fromEntries(OVERLAYS.map((o) => [o, overlaysAsked().has(o)]));   // dots start on on desktop, off on phones

const nameOf = (look) => SKINS[look] || look === "list" || look === "none" ? look : FIRST;   // arcs, no shape and every earlier name open on the cloud
// Every load opens on the default: a view picked earlier is not kept, only an address asks for another
const wanted = () => saved?.look ?? (PHONE ? "cloud" : "wire");   // the look kept this visit, else wire on desktop (with midnight) and the cloud on phones (with light, js/theme.js)

// The look a visit opens on, as js/scene.js shapes: what the address asks,
// else wire
export function openingLook() {
  const name = nameOf(wanted());
  if (saved?.plain && !(name === "none")) return { shape: "boring", wonder: false, name };   // the plain index, with the skin behind it kept as its tab
  if (name === "none") return { shape: "wire", wonder: false, name: "wire", none: true };
  if (SKINS[name]) return { shape: SKINS[name], wonder: CLOUD.has(name), name };
  return { shape: "wire", wonder: true, name };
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
  if (!root) return null;
  const toggle = root.querySelector("#looks-toggle");
  const panel = root.querySelector("#looks-panel");
  const dots = root.querySelector(".looks-dots");
  const colorGroup = root.querySelector(".looks-colors");
  // Three slot-named groups (color, shape, layout) and six rarely used choices under "more"
  const group = (name) => el("div", { class: "looks-skins", role: "group", "aria-label": name });
  const shapeGroup = group("shape");
  const more = el("details", { class: "looks-more" }, el("summary", {}, "more"));
  const moreGroup = group("more");
  more.append(moreGroup);
  const moreColors = el("div", { class: "looks-colors", role: "group", "aria-label": "more colors" });   // cell, forest, sea glass
  const MORE_COLORS = new Set(["cell", "forest", "seaglass"]);
  more.firstChild.after(moreColors);
  colorGroup.after(el("p", { class: "looks-label" }, "shape"), shapeGroup, more);
  const overlays = openingOverlays();
  const overlayButtons = OVERLAYS.map((o) => {
    const b = el("button", { type: "button", "aria-pressed": String(overlays[o]) }, o);
    b.dataset.overlay = o;
    b.addEventListener("click", () => {
      overlays[o] = !overlays[o]; b.setAttribute("aria-pressed", String(overlays[o])); dispatchEvent(new CustomEvent("overlays", { detail: { ...overlays } })); refresh(); });
    moreGroup.append(b);
    return b;
  });

  const inPlain = () => document.body.classList.contains("boring");
  // (the shape is "boring" before js/boring.js has opened the plain index on a visit that starts there)
  let tab = openingLook().name ?? FIRST;                     // the skin a visit is on, apart from the list
  view.key = "section";
  const yearShapes = initYearShapes(scene);                       // the year rings inside wire and cloud
  const look = () => inPlain() || scene.shape() === "boring" ? "list" : tab;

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
    b.addEventListener("click", () => { choose(c.id); refresh(); });
    (MORE_COLORS.has(c.id) ? moreColors : colorGroup).append(b);
    return b;
  });

  const LABELS = { list: "plain index" };   // plain index: js/boring.js
  const COMMON = new Set(["cloud", "wire", "list"]);   // the rest sit under "more"
  const skinButtons = [...Object.keys(SKINS), "list"].map((s) => {
    const b = el("button", { type: "button", "aria-pressed": "false" }, LABELS[s] ?? s);
    b.dataset.look = s;
    b.addEventListener("click", () => open_(look() === s ? "none" : s));
    (COMMON.has(s) ? shapeGroup : moreGroup).append(b);
    return b;
  });
  initWalk({ look });
  // The plain index fills the page under the panel, so going to it closes the picker
  const open_ = (name) => { go(name); if (name === "list") open(false); };

  // Move to look `next` from wherever the page is.
  function go(next) {
    const now = look();
    if (next === now) return;
    if (!next) next = FIRST;
    if (now === "none") { document.body.classList.remove("no-shape"); scene.setPaused?.(false); }
    if (now === "list") dispatchEvent(new Event("boring-off"));   // unpauses the scene and puts back the shape from before
    if (scene.wonder()) {
      scene.setWonder(false);
      dispatchEvent(new Event("wonder-closed"));                    // js/layers.js starts its count over
    }
    if (next === "none") {
      tab = next;
      view.key = "section";
      scene.setShape("wire");
      document.body.classList.add("no-shape");
      scene.setPaused?.(true);
    } else if (next === "list") {
      const before = scene.shape();
      scene.setShape("boring");
      dispatchEvent(new CustomEvent("boring-on", { detail: before }));
    } else if (SKINS[next]) {
      tab = next;
      view.key = "section";
      scene.setShape(SKINS[next]);
      if (CLOUD.has(next)) { scene.setWonder(true, true); dispatchEvent(new Event("wonder-opened")); }
    }
    refresh();
  }

  function refresh() {
    const palette = getTheme(), now = look();
    for (const b of paletteButtons) b.setAttribute("aria-pressed", String(b.dataset.palette === palette));
    for (const d of dots.children) d.classList.toggle("on", d.dataset.palette === palette);
    for (const b of skinButtons) b.setAttribute("aria-pressed", String(b.dataset.look === now));
    for (const b of overlayButtons) b.setAttribute("aria-pressed", String(overlays[b.dataset.overlay]));
    const sphereNavigation = shellShape(now) && !inPlain();
    const wasSphereNavigation = document.body.classList.contains("sphere-navigation");
    document.body.classList.toggle("sphere-navigation", sphereNavigation);
    document.body.classList.toggle("cloud-navigation", CLOUD.has(now) && !inPlain());
    document.body.dataset.look = now;   // css/style.css: wire hides the side list and the montage entry
    if (sphereNavigation && !wasSphereNavigation) document.body.classList.add("sphere-landing");
    if (!sphereNavigation) document.body.classList.remove("sphere-landing");
    yearShapes(now);
    try { sessionStorage.setItem(KEY, JSON.stringify({ look: now === "list" ? tab : now, plain: now === "list", ...overlays })); } catch {}
    const name = CHOICES.find((c) => c.id === palette).label;
    toggle.setAttribute("aria-label", `Looks: ${name}${now === "none" ? "" : `, ${now}`}. Press to choose colors and view.`);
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
  // Esc in the plain index leaves it without the picker (js/keys.js): keep the
  // marks true. A microtask, so boring.js has handled the
  // event first, whichever listener was added first.
  addEventListener("boring-on", () => queueMicrotask(refresh));
  // Esc leaves to the shape from before, which is the wire sphere on a visit that opened here, and
  // the lines are off either way: put the picker's stop back (the one before, else the first)
  addEventListener("boring-off", () => queueMicrotask(() => {
    if (!inPlain() && tab !== "none" && !SKINS[tab]) { tab = ""; go(FIRST); }
    refresh();
  }));

  // ?wonder=1 opens on the clouds
  if (openingLook().wonder) scene.setWonder(true, true);   // snap: no wire shells closing at load

  if (openingLook().none) go("none");
  refresh();

  // What js/keys.js drives
  return { look, go: open_ };
}
