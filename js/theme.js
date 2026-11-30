// ================================================================
// THEME: midnight (dark, the original) or light (white, like anandmaj's).
//
// The site always opens in midnight. The button in the top-right switches
// to light for the rest of the visit; the choice isn't remembered.
//
//   Page colors   css/style.css (:root for midnight, [data-theme="light"])
//   3D colors     PALETTES below, read by scene.js
// ================================================================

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
// Preview one with ?palette=titanium | forest | seaglass in the address;
// without it the site uses each section's own color (the original look).
// Each uses a different color structure, not six hues like the original.
//   colors   sphere colors, outermost sphere first
//   bg       the page background behind the spheres
//   hot      a hovered sphere's wireframe
export const EXPERIMENTS = {
  // A · Titanium (Apple). Almost no hue: the neutral metal finishes of Apple's
  // hardware (Starlight, Silver, Natural Titanium, Space Gray, Blue Titanium,
  // Midnight) on apple.com's near-black. Apple's link blue only on hover.
  titanium: {
    colors: ["#f0e5d3", "#e3e4e6", "#c2bcb2", "#86868b", "#5e6d7e", "#394150"],
    bg: "#1d1d1f",
    hot: "#2997ff",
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
    wire: [0.2, 0.85],
    glow: [0.12, 0.26],
    dots: { color: "#d6efec", halo: 0.16, core: 0.85 },
  },
};
const EXPERIMENT = EXPERIMENTS[new URLSearchParams(location.search).get("palette")] ?? null;
if (EXPERIMENT) {
  PALETTES.midnight = { ...PALETTES.midnight, ...EXPERIMENT, shades: EXPERIMENT.colors, pageBackground: EXPERIMENT.bg };
}

let current = "midnight";
const listeners = new Set();

export function getTheme() {
  return current;
}

export function palette() {
  return PALETTES[current];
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

function apply(theme) {
  current = theme;
  const root = document.documentElement;
  if (theme === "light") root.dataset.theme = "light";
  else delete root.dataset.theme;
  // a palette experiment repaints the midnight page behind the spheres
  root.style.setProperty("--bg", theme === "midnight" && EXPERIMENT ? EXPERIMENT.bg : "");
  if (!(theme === "midnight" && EXPERIMENT)) root.style.removeProperty("--bg");
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", PALETTES[theme].pageBackground);

  const button = document.querySelector("#theme-toggle");
  if (button) {
    // The label names the mode you'd switch TO
    button.textContent = theme === "light" ? "☾ midnight" : "☀ light";
    button.setAttribute("aria-label", theme === "light" ? "Switch to midnight mode" : "Switch to light mode");
  }
  for (const fn of listeners) fn(theme);
}


// ---------- Setup (called once from main.js) ----------

export function initTheme() {
  apply(current);                                  // start in midnight, and sync the button label
  document.querySelector("#theme-toggle").addEventListener("click", () => {
    const next = current === "light" ? "midnight" : "light";
    apply(next);
  });
}
