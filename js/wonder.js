// ================================================================
// WONDER: the spheres open in the cloud look, every shell throwing off
// sparks (js/scene.js, "Wonder"). ?wonder=0 opens on the plain wire spheres.
// H peels the clouds a layer at a time (js/layers.js).
// The "Thauma (θαῦμα) n. wonder" motto and its two buttons (Thauma for
// boring mode, wonder to cycle cloud → dust → wire) were removed on Dec 10;
// they are in git history before then.
// ================================================================

import { ASKED } from "./config.js";

export function initWonder(scene) {
  if (scene && ASKED.get("wonder") !== "0") scene.setWonder(true);
}
