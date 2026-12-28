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

// `scene` is what createScene() returned. We need its sectionAt() and canvas.
export function initInput(scene) {
  let press = null;                      // the current press: { id, lastX, lastY, moved }

  // The nested shells can be too close together for a finger. Reuse their
  // section names as direct, borderless targets on the phone landing view.
  const phoneLayers = document.createElement("div");
  phoneLayers.className = "phone-layers";
  phoneLayers.setAttribute("role", "navigation");
  for (const name of shellSections) {
    const section = readingSections().find((s) => s.name === name);
    if (!section) continue;
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = section.label ?? section.name;
    button.addEventListener("click", () => openSection(section));
    phoneLayers.append(button);
  }
  document.body.append(phoneLayers);

  // Is this event on a page element (menu, cards, popup) rather than the 3D scene?
  const onUI = (e) => {
    const ui = e.target.closest(UI_ELEMENTS);
    // On a phone, the empty space above the reading content belongs to the sphere.
    return ui !== null && !(e.pointerType === "touch" && e.target === ui && ui.matches("main"));
  };
  const isOpenCenter = (section) => document.body.classList.contains("sphere-navigation") &&
    !document.body.classList.contains("sphere-landing") && state.current?.name === shellSections.at(-1) &&
    scene.layers().indexOf(section) === shellSections.length - 1;

  // Which sphere (if any) is under this pointer, and light it up
  function updateHover(e) {
    if (document.body.matches(".boring, .mapmode")) return;   // plain index and map: no spheres to point at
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
    if (onUI(e) || !e.isPrimary) return;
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

    if (!wasTap || onUI(e)) return;                    // a drag, or released over the menu/panel
    if (document.body.matches(".boring, .mapmode")) return;   // plain index and map: they handle their own clicks
    // Enclosing shells can fill the viewport; outside the visible disc is background.
    if ((e.pointerType === "touch" || e.clientX < innerWidth / 2) && !e.target.closest("#reading") &&
        document.body.classList.contains("sphere-navigation") &&
        !document.body.classList.contains("sphere-landing") && state.current &&
        !scene.insideVisibleSphere(e.clientX, e.clientY)) {
      goHome();
      state.hovered = null;
      document.body.style.cursor = "";
      return;
    }
    // the year shapes' links, strands and children come before the spheres they sit on
    const tapped = scene.sectionAt(e.clientX, e.clientY);
    const year = isOpenCenter(tapped) ? null : scene.yearAt(e.clientX, e.clientY);
    if (year) { dispatchEvent(new CustomEvent("year-press", { detail: year })); return; }
    // not a sphere: maybe a world line or its tip (js/environment.js), which knows where it leads
    const island = tapped ? null : islandAt(e.clientX, e.clientY);
    if (island) { island(); return; }
    if (!tapped) dispatchEvent(new Event("year-clear"));
    if (!tapped) {
      if (e.clientX < innerWidth / 2 && !e.target.closest("#reading") && document.body.classList.contains("sphere-navigation") &&
          !document.body.classList.contains("sphere-landing") && state.current) goHome();
      return;
    }
    if (document.body.classList.contains("sphere-navigation")) {
      const index = scene.layers().indexOf(tapped);
      const name = shellSections[index];
      const section = readingSections().find((s) => s.name === name);
      if ((e.pointerType === "touch" || index === shellSections.length - 1) && !document.body.classList.contains("sphere-landing") && state.current?.name === name) goHome();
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
