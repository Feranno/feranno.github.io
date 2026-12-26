// ================================================================
// WALK: going level by level through the plain index (js/looks.js has the views).
//   Shift ↑ ↓ go to the level before / after: leaves, trunk, roots, in the order the
//   page lists them (the keymap, js/keys.js, sends the walk-step event), since the bare
//   arrows scroll the page. Concentric arcs has no walk.
// ================================================================

import { view } from "./state.js";
import { walkOrder, stepFrom } from "./views.js";

// look(): the view the page is on
export function initWalk({ look }) {
  let seen = null;                                                    // the level on screen (js/boring.js tells us)
  addEventListener("walk-seen", (e) => { seen = e.detail; });
  addEventListener("walk-step", (e) => {
    if (look() !== "list") return;
    const to = stepFrom(walkOrder(view.topDown), seen, e.detail);
    if (to) dispatchEvent(new CustomEvent("walk-to", { detail: to }));
  });
}
