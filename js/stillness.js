// ================================================================
// STILLNESS: hold still on the home view and the site goes quiet.
//
// After STILL seconds with no mouse, touch, scroll or key, the spheres and
// rings slow to a stop (js/scene.js, setCalm) and a line (LINE) quietly
// fades in. Any movement dissolves the line and the spheres turn again.
// The reward goes to attention, not to clicking.
// Change LINE to change what it says. Styles: css/style.css, ".still-line".
// ================================================================

const STILL = 20;   // seconds
const LINE = "hey! you found me";

export function initStillness(scene) {
  const main = document.querySelector("main");
  const line = document.createElement("p");
  line.className = "still-line";
  line.textContent = LINE;
  line.setAttribute("aria-hidden", "true");
  document.body.append(line);

  let timer = 0, still = false;

  function wake() {
    if (still) {
      still = false;
      line.classList.remove("shown");
      scene?.setCalm(false);
    }
    clearTimeout(timer);
    timer = setTimeout(settle, STILL * 1000);
  }
  function settle() {
    if (!main.hidden || document.hidden || document.body.classList.contains("boring")) { timer = setTimeout(settle, STILL * 1000); return; }   // only on the home view
    still = true;
    line.classList.add("shown");
    scene?.setCalm(true);
  }

  for (const type of ["pointermove", "pointerdown", "keydown", "wheel", "touchstart", "scroll"]) {
    addEventListener(type, wake, { passive: true });
  }
  wake();
}
