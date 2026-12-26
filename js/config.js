// ================================================================
// CONFIG: tuning knobs. Change a number here, reload, see the effect.
// ================================================================

// Camera
export const HOME_DISTANCE = 10;     // how far back the camera sits on the home view
export const CAMERA_EASE = 3;        // higher = the camera arrives faster

// Orbit rings
export const RING_RADIUS = 4;        // just outside the biggest sphere
export const DOTS_PER_RING = 100;
export const RING_TILTS = [0, 30, 60, 120, 150];   // degrees (90 skipped: it'd look like a flat line)

// Sparks (shown around the hovered sphere)
export const SPARK_COUNT = 150;
export const SPARK_TRAVEL = 0.6;     // how far a spark flies before restarting

// Mouse
export const DRAG_SPEED = 0.005;     // radians of spin per pixel dragged
export const CLICK_TOLERANCE = 5;    // pixels of movement before a press counts as a drag

// Page elements the 3D scene should ignore clicks and hovers on
// (links included, so clicking one opens its page instead of going home;
// the whole look picker, so a press between its buttons doesn't reach the spheres)
export const UI_ELEMENTS = "button, dialog, a, .looks, main:has(.profile)";

// True if the visitor asked their OS to reduce motion. We then skip
// decorative animation (auto-spin, panel slides, card cascades).
export const REDUCED_MOTION = matchMedia("(prefers-reduced-motion: reduce)").matches;

// What the address asks for. With nothing asked, the page opens on the
// visitor's last pick in the look picker (REMEMBERED below), or else on sea
// glass and the still grid with the dust orb and its rings (js/main.js,
// js/theme.js, js/looks.js). ?clear=1 opens with the clouds already peeled and
// the 3D scene not loaded (js/main.js, lazyScene: "cleared"); H brings it in.
// ?palette=, ?grid=, ?shape= and ?wonder= open exactly as asked, over any pick.
export const ASKED = new URLSearchParams(location.search);

// The visitor's last pick in the look picker (js/looks.js): { palette, look, mapThreads },
// kept in this browser. index.html's first <script> reads the same key to
// paint the palette's background before the page loads.
const KEPT = "spheres-look";
export const REMEMBERED = (() => { try { const kept = JSON.parse(localStorage.getItem(KEPT)); return kept && typeof kept === "object" ? kept : {}; } catch { return {}; } })();
export function remember(pick) {
  Object.assign(REMEMBERED, pick);
  try { localStorage.setItem(KEPT, JSON.stringify(REMEMBERED)); } catch {}   // storage off (private windows): the pick lasts for the visit
}
