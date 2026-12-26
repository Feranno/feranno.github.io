// ================================================================
// WALK: going level by level through the plain index (js/looks.js has the views).
//   No key drives it: the site's only key is ⌘K (js/keys.js).
// ================================================================

import { view } from "./state.js";
import { walkOrder, stepFrom } from "./views.js";

// look(): the view the page is on
export function initWalk({ look }) {
  let seen = null;                                                    // the level on screen (js/boring.js tells us)
  addEventListener("walk-seen", (e) => { seen = e.detail; });
}
