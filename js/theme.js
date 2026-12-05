// ================================================================
// THEME: which palette the site wears. Pressing the name in the top-right
// rolls through them: cell (midnight with each section's own color, the
// original), light (white, like anandmaj's), and the palette experiments
// below (titanium, forest, sea glass). The bare address opens on titanium
// (js/config.js, ASKED); any other opens on sea glass unless it says
// ?palette=…; the choice lasts for the visit only.
// (index.html's theme-color, the button's label and <html>'s inline
// background match sea glass, so the first frame doesn't flash.)
//
//   Page colors   css/style.css (:root for midnight, [data-theme="light"])
//   3D colors     PALETTES below, read by scene.js
// ================================================================

import { ASKED } from "./config.js";

// The 3D colors of each theme.
//   shades   light mode's sphere colors, outermost sphere first, from pale
//            gray to near-black (midnight uses each section's own color)
//   hot      a hovered sphere's wireframe
//   wire     wireframe opacity, normally and when hovered
//   glow     the soft shell's opacity, normally and when hovered
//   dots     orbit ring dots: color and the two opacities (halo, core)
//   sparks   additive = glowing light on dark; on white that would be invisible
export const PALETTES = {
  midnight: {
    shades: null,
    hot: "#ffffff",
    wire: [0.25, 0.9],
    glow: [0.06, 0.15],
    dots: { color: "#ffffff", halo: 0.15, core: 0.9 },
    additiveSparks: true,
    pageBackground: "#0b0d17",
  },
  light: {
    shades: ["#b4b4b4", "#9a9a9a", "#7c7c7c", "#5c5c5c", "#3a3a3a", "#171717"],
    hot: "#000000",
    wire: [0.4, 0.95],
    glow: [0.05, 0.12],
    dots: { color: "#6b6b6b", halo: 0.12, core: 0.75 },
    additiveSparks: false,
    pageBackground: "#ffffff",
  },
};

// ---------- Palette experiments (midnight only) ----------
// Preview one with ?palette=cell | light | titanium | forest | seaglass in
// the address; without it the site opens on DEFAULT below.
// Each uses a different color structure, not six hues like the original.
//   colors   sphere colors, outermost sphere first
//   bg       the page background behind the spheres
//   hot      a hovered sphere's wireframe
//   link     text in the section's color (links on hover, highlighted words)
//            when that color is too dark to read on bg; see textColor below
export const EXPERIMENTS = {
  // A · Titanium (Apple). Almost no hue: the neutral metal finishes of Apple's
  // hardware (Starlight, Silver, Natural Titanium, Space Gray, Blue Titanium,
  // Midnight) on apple.com's near-black. Apple's link blue only on hover.
  titanium: {
    colors: ["#f0e5d3", "#e3e4e6", "#c2bcb2", "#86868b", "#5e6d7e", "#394150"],
    bg: "#1d1d1f",
    hot: "#2997ff",
    link: "#2997ff",                   // apple.com's link blue
    wire: [0.22, 0.9],
    glow: [0.05, 0.14],
    dots: { color: "#f5f5f7", halo: 0.1, core: 0.7 },
  },
  // B · Forest (Michiyo Yasuda, after My Neighbor Totoro). Neighboring greens
  // from sunlit leaf to deep camphor shade, evening gold at the core, on a
  // night-forest green; warm gold dots like fireflies.
  forest: {
    colors: ["#cfe0a8", "#9cc27a", "#6f9f58", "#3f7a5e", "#2e5a4c", "#e6c46a"],
    bg: "#121a14",
    hot: "#f6e7a0",
    link: "#e6c46a",                   // the evening gold
    wire: [0.22, 0.85],
    glow: [0.08, 0.2],
    dots: { color: "#f6e7a0", halo: 0.18, core: 0.9 },
  },
  // C · Sea glass (both). One hue in steps, from pale sea glass to deep water,
  // built on Bondi Blue (the iMac G3 color, inspired by beach glass) and
  // Yasuda's soft sea and sky; a stronger glow for the iMac's translucency.
  seaglass: {
    colors: ["#d6efec", "#a8dcd8", "#5fc0c8", "#0095b6", "#00718c", "#0e4a66"],
    bg: "#071a24",
    hot: "#ffffff",
    link: "#5fc0c8",                   // the aqua step, between pale glass and Bondi Blue
    wire: [0.2, 0.85],
    glow: [0.12, 0.26],
    dots: { color: "#d6efec", halo: 0.16, core: 0.85 },
  },
};
// The choices in the drop-down, in order. `base` is the page look (light or
// midnight CSS); experiments are midnight with their own colors.
export const CHOICES = [
  { id: "cell", label: "cell", base: "midnight" },   // was "home"
  { id: "light", label: "light", base: "light" },
  { id: "titanium", label: "titanium", base: "midnight" },
  { id: "forest", label: "forest", base: "midnight" },
  { id: "seaglass", label: "sea glass", base: "midnight" },
];
const paletteOf = (id) => EXPERIMENTS[id]
  ? { ...PALETTES.midnight, ...EXPERIMENTS[id], shades: EXPERIMENTS[id].colors, pageBackground: EXPERIMENTS[id].bg }
  : PALETTES[id === "light" ? "light" : "midnight"];

const DEFAULT = "seaglass";
let asked = ASKED.get("palette");
if (asked === "home") asked = "cell";                  // old links
let current = CHOICES.some((c) => c.id === asked) ? asked : DEFAULT;
const listeners = new Set();

export function getTheme() {
  return current;
}

export function palette() {
  return paletteOf(current);
}

// Call `fn` whenever the theme changes
export function onThemeChange(fn) {
  listeners.add(fn);
}

// The color a section uses in the current theme: its own color at midnight,
// its gray in light mode (bigger spheres paler, smaller ones darker).
// `sections` is the full list, so we can rank this one by size.
export function sectionColor(section, sections) {
  const shades = palette().shades;
  if (!shades) return section.color;
  const rank = [...sections].sort((a, b) => b.radius - a.radius).indexOf(section);
  return shades[Math.min(rank, shades.length - 1)];
}

// The section's color for text (links on hover, highlighted words): its own
// color when it reads clearly on the page, else the palette's `link` color.
// Sea glass's smallest spheres are deep water blues, nearly invisible on its
// background, so Thoughts' links turn aqua instead.
export function textColor(section, sections) {
  const color = sectionColor(section, sections), p = palette();
  return contrast(color, p.pageBackground) >= 4.5 ? color : (p.link ?? p.hot);
}
function contrast(a, b) {
  const lum = (hex) => {
    const n = parseInt(hex.slice(1), 16);
    const [r, g, bl] = [n >> 16, (n >> 8) & 255, n & 255].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [x, y] = [lum(a), lum(b)].sort((m, k) => k - m);
  return (x + 0.05) / (y + 0.05);
}

// Show palette `id` (spheres, page, button marks) without choosing it
function paint(id) {
  current = id;
  const choice = CHOICES.find((c) => c.id === id);
  const root = document.documentElement;
  if (choice.base === "light") root.dataset.theme = "light";
  else delete root.dataset.theme;
  // an experiment repaints the midnight page behind the spheres
  if (EXPERIMENTS[id]) root.style.setProperty("--bg", EXPERIMENTS[id].bg);
  else root.style.removeProperty("--bg");
  root.style.removeProperty("background");        // the inline one in index.html only covers the first paint
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", paletteOf(id).pageBackground);
  for (const fn of listeners) fn(id);
}

// Choose palette `id`: show it and name it
let chosen = current;
function apply(id) {
  chosen = id;
  paint(id);
  const now = document.querySelector("#palette-current");
  if (now) now.textContent = CHOICES.find((c) => c.id === id).label;
}




// ---------- Setup (called once from main.js) ----------
// The name in the top-right turns like a dial: each press rolls it to the next
// palette (shift-press, or the left arrow, goes back), and the page changes with it.
// The old name rolls up and out as the new one rolls in from below.

export function initTheme() {
  const now = document.querySelector("#palette-current");
  const ids = CHOICES.map((c) => c.id);
  const label = (id) => CHOICES.find((c) => c.id === id).label;
  const describe = () => now.setAttribute("aria-label", `Palette: ${label(chosen)}. Press for the next one.`);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let rolling = null;

  function turn(step) {
    const next = ids[(ids.indexOf(chosen) + step + ids.length) % ids.length];
    apply(next);
    describe();
    if (reduced || !now.animate) return;
    // roll: the name now on screen is already the new one; animate it in from
    // below (or above, going back), with a quick fade so a fast run of presses stays legible
    rolling?.cancel();
    const from = step > 0 ? "0.9em" : "-0.9em";
    rolling = now.animate(
      [{ transform: `translateY(${from}) rotateX(${step > 0 ? -70 : 70}deg)`, opacity: 0 }, { transform: "none", opacity: 1 }],
      { duration: 260, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" });
  }
  now.addEventListener("click", (e) => turn(e.shiftKey ? -1 : 1));
  now.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); turn(1); }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); turn(-1); }
  });
  apply(current);
  describe();
}
