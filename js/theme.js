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
// Preview one with ?palette=deference | air | dusk in the address; without it
// the site uses each section's own color (the original "cell biology" look).
//   colors   sphere colors, outermost sphere first
//   bg       the page background behind the spheres
export const EXPERIMENTS = {
  // A · Deference (Apple). The content leads; the spheres recede. True black
  // like Apple's dark mode, Apple's dark-mode system hues, thinner wireframes
  // and gray dots, so the panel and its posters are the brightest thing.
  deference: {
    colors: ["#0a84ff", "#5e5ce6", "#bf5af2", "#ff9f0a", "#30d158", "#ff453a"],
    bg: "#000000",
    wire: [0.16, 0.85],
    glow: [0.04, 0.12],
    dots: { color: "#8e8e93", halo: 0.1, core: 0.7 },
  },
  // B · Air (Michiyo Yasuda). Muted in-between shades taken from nature (sky,
  // dusk, faded rose, ochre, moss, a lantern at the core) on an evening blue
  // instead of black, with a softer, wider glow so the scene has air in it,
  // and warm cream dots like fireflies.
  air: {
    colors: ["#8fb5c4", "#9b93b8", "#c99a96", "#c9a66b", "#8f9e6a", "#d9825b"],
    bg: "#16232b",
    wire: [0.2, 0.8],
    glow: [0.1, 0.22],
    dots: { color: "#f1e6cc", halo: 0.18, core: 0.85 },
  },
  // C · Six colors at dusk (both). The order of Apple's 1977 six-color logo,
  // blue on the outside to green at the core, each hue softened into one of
  // Yasuda's intermediate shades, on her dusk background.
  dusk: {
    colors: ["#5aa9d6", "#9a6fa8", "#d9676a", "#e08f4f", "#e6bf5c", "#7fb069"],
    bg: "#1a1b2e",
    wire: [0.24, 0.9],
    glow: [0.07, 0.18],
    dots: { color: "#f5ead6", halo: 0.14, core: 0.85 },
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
