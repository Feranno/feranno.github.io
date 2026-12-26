// ================================================================
// STILLNESS: hold still on the home view and the site goes quiet.
//
// After STILL seconds with no mouse, touch, scroll or key, the spheres and
// rings slow to a stop (js/scene.js, setCalm). Any movement and the spheres turn again.
// "stillness-on" and "stillness-off" tell the rest of the page (the figures
// on the sections view's forks, js/characters.js).
// The reward goes to attention, not to clicking.
// ================================================================

const STILL = 20;   // seconds

export function initStillness(scene) {
  const main = document.querySelector("main");

  let timer = 0, still = false;

  function wake() {
    if (still) {
      still = false;
      scene?.setCalm(false);
      dispatchEvent(new Event("stillness-off"));
    }
    clearTimeout(timer);
    timer = setTimeout(settle, STILL * 1000);
  }
  function settle() {
    if (!main.hidden || document.hidden || document.body.matches(".boring, .mapmode")) { timer = setTimeout(settle, STILL * 1000); return; }   // only on the home view
    still = true;
    scene?.setCalm(true);
    dispatchEvent(new Event("stillness-on"));
  }

  for (const type of ["pointermove", "pointerdown", "keydown", "wheel", "touchstart", "scroll"]) {
    addEventListener(type, wake, { passive: true });
  }
  wake();
}
