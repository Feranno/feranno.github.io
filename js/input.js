// ================================================================
// INPUT: the pointer in the 3D scene. Hover, tap/click, and drag-to-spin.
//
// Uses pointer events, which cover mouse, touch and pen alike. (iPhone
// Safari never sends a "click" for a tap on the plain canvas, so taps are
// detected here from pointerdown + pointerup instead.)
// ================================================================

import { DRAG_SPEED, CLICK_TOLERANCE, UI_ELEMENTS } from "./config.js";
import { state, shellSections } from "./state.js";
import { openSection, goHome, sectionFromMenu, readingSections } from "./panel.js";
import { islandAt } from "./environment.js";
import { isPhone } from "./montage-plan.js";

// `scene` is what createScene() returned. We need its sectionAt() and canvas.
export function initInput(scene) {
  let press = null;                      // the current press: { id, lastX, lastY, moved }

  // Is this event on a page element (menu, cards, popup) rather than the 3D scene?
  const onUI = (e) => e.target.closest(UI_ELEMENTS) !== null;
  const isOpenCenter = (section) => document.body.classList.contains("sphere-navigation") &&
    !document.body.classList.contains("sphere-landing") && state.current?.name === shellSections.at(-1) &&
    scene.layers().indexOf(section) === shellSections.length - 1;

  const emptyBlank = (e) => document.body.classList.contains("peel-empty") && e.target.matches("#reading, main, .column");   // empty step: the bare page beside the text is outside

  // Which sphere (if any) is under this pointer, and light it up
  function updateHover(e) {
    if (document.body.matches(".boring, .mapmode")) return;   // plain index and map: no spheres to point at
    if (document.body.classList.contains("no-shape")) { state.hovered = null; scene.hoverYear(null); document.body.style.cursor = ""; return; }   // no shape: the hidden spheres and year rings give no hover tags
    state.pointerSeen = true;
    state.mouse.x = (e.clientX / innerWidth) * 2 - 1;
    state.mouse.y = -(e.clientY / innerHeight) * 2 + 1;

    // Hovering a menu item lights up its sphere; other UI lights nothing
    const menuSection = sectionFromMenu(e.target);
    if (menuSection) state.hovered = menuSection.thing ? null : menuSection;   // Things I like is a reading block, not a sphere: nothing to light
    else if (onUI(e)) state.hovered = null;
    // a link, strand or child of the year shapes (js/yearshapes.js) comes before the sphere under it, and what is lit is what a press takes
    const outsideVisible = e.clientX < innerWidth / 2 && document.body.classList.contains("sphere-navigation") &&
      !document.body.classList.contains("sphere-landing") && !scene.insideVisibleSphere(e.clientX, e.clientY);
    const sphere = menuSection || onUI(e) || outsideVisible ? null : scene.sectionAt(e.clientX, e.clientY);
    const year = menuSection || onUI(e) || outsideVisible || isOpenCenter(sphere) ? null : scene.yearAt(e.clientX, e.clientY);
    if (!menuSection && !onUI(e)) state.hovered = year ? null : sphere;
    scene.hoverYear(year?.name ?? null);

    document.body.style.cursor = state.hovered || year ? "pointer" : "";
  }

  addEventListener("pointerdown", (e) => {
    if ((onUI(e) && !emptyBlank(e)) || !e.isPrimary) return;
    if (document.body.matches(".boring, .mapmode")) return;   // plain index and map: a drag there must not spin the spheres
    press = { id: e.pointerId, lastX: e.clientX, lastY: e.clientY, moved: 0 };
    if (e.pointerType !== "mouse") updateHover(e);   // a finger has no hover: light the sphere on touch
  });

  addEventListener("pointermove", (e) => {
    if (press && e.pointerId === press.id) {
      // Measure movement ourselves: Safari leaves movementX at 0 for touches
      const dx = e.clientX - press.lastX;
      const dy = e.clientY - press.lastY;
      press.lastX = e.clientX;
      press.lastY = e.clientY;
      press.moved += Math.abs(dx) + Math.abs(dy);
      state.spin.y += dx * DRAG_SPEED;
      state.spin.x += dy * DRAG_SPEED;
    }
    if (e.pointerType === "mouse" || press) updateHover(e);
  });

  addEventListener("pointerup", (e) => {
    if (!press || e.pointerId !== press.id) return;
    const wasTap = press.moved <= CLICK_TOLERANCE * (e.pointerType === "mouse" ? 1 : 2);  // fingers wobble more
    press = null;
    if (e.pointerType !== "mouse") { state.hovered = null; scene.hoverYear(null); }  // no hover left behind after a tap

    if (!wasTap || (onUI(e) && !emptyBlank(e))) return;                    // a drag, or released over the menu/panel
    if (document.body.matches(".boring, .mapmode")) return;   // plain index and map: they handle their own clicks
    // Enclosing shells can fill the viewport; outside the visible disc is background.
    const empty = document.body.classList.contains("peel-empty");   // the empty step: no sphere anywhere, so blank page on either side is outside
    const blank = e.target.matches("#reading, main, .column");
    if ((e.clientX < innerWidth / 2 || empty) && (!e.target.closest("#reading") || (empty && blank)) &&
        document.body.classList.contains("sphere-navigation") &&
        !document.body.classList.contains("sphere-landing") && state.current &&
        (empty || !scene.insideVisibleSphere(e.clientX, e.clientY))) {
      goHome(empty);
      state.hovered = null;
      document.body.style.cursor = "";
      return;
    }
    // the year shapes' links, strands and children come before the spheres they sit on
    const tapped = scene.sectionAt(e.clientX, e.clientY);
    const year = isOpenCenter(tapped) || isPhone(innerWidth, matchMedia("(pointer: coarse)").matches) ? null : scene.yearAt(e.clientX, e.clientY);
    if (year) { dispatchEvent(new CustomEvent("year-press", { detail: year })); return; }
    // not a sphere: maybe a world line or its tip (js/environment.js), which knows where it leads
    const island = tapped ? null : islandAt(e.clientX, e.clientY);
    if (island) { island(); return; }
    if (!tapped) dispatchEvent(new Event("year-clear"));
    if (!tapped) {
      if ((e.clientX < innerWidth / 2 || document.body.classList.contains("peel-empty")) && (!e.target.closest("#reading") || (document.body.classList.contains("peel-empty") && e.target.matches("#reading, main, .column"))) && document.body.classList.contains("sphere-navigation") &&
          !document.body.classList.contains("sphere-landing") && state.current) goHome(document.body.classList.contains("peel-empty"));
      return;
    }
    if (document.body.classList.contains("sphere-navigation")) {
      const index = scene.layers().indexOf(tapped);
      const name = shellSections[index];
      const section = readingSections().find((s) => s.name === name);
      if (index === shellSections.length - 1 && !document.body.classList.contains("sphere-landing") && state.current?.name === name) goHome();
      else if (section) openSection(section);
      state.hovered = null;
      document.body.style.cursor = "";
    } else if (tapped !== state.current) openSection(tapped);
  });

  addEventListener("pointercancel", () => {
    press = null;
    state.hovered = null;
    scene.hoverYear(null);
  });
  document.addEventListener("pointerout", (e) => {
    if (!e.relatedTarget && document.body.classList.contains("sphere-navigation")) state.hovered = null;
  });

  // Let touches on the 3D scene drag the spheres instead of scrolling or zooming the page
  scene.canvas.style.touchAction = "none";
}
