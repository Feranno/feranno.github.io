// ================================================================
// YEAR SHAPES: the saved links' year rings inside the cloud shape (wire is plain spheres) (js/looks.js).
// The 3D parts are in js/scene.js ("Year arcs") and the positions in js/yearlayout.js; this
// file runs the pressing and shares what concentric arcs already has:
//   link screens     (js/screens.js): the same screens, hung from the link's point by a stem; none start by themselves here
// What a press does, by shape:
//   wire     a strand picks its year and opens it in the list panel; a bead fills a screen
//   cloud    a point opens its link in a new tab; pointing at one names it (the link's own title)
// A press on a picked year's label or list heading puts it back; so does a press on empty space (every shape).
// The year labels and the pointer's name hide behind a reading page, as the screens do.
// Events: "year-press" (js/input.js), "year-pick" (list heading), "year-clear" (empty press), "arc-link" (list row), "arc-link-list" (a Links tab row; taken only on the docked screen);
// "year-chosen" says which year is picked (null for none).
// Styles: css/style.css, "Year shapes".
// ================================================================

import { createScreens } from "./screens.js";
import { records } from "./views.js";
import { goHome } from "./panel.js";
import { state } from "./state.js";
import { isPhone } from "./montage-plan.js";
import { yearRings, ringNameOf, labelOf } from "./yearlayout.js";

const MODES = new Set(["cloud"]);
const rgba = (hex, a) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
};

export function initYearShapes(scene) {
  const all = records();
  const byId = new Map(all.map((r) => [r.id, r]));
  const names = yearRings(all).map((r) => r.name);
  let mode = null, plain = false, picked = null, screens = null, raf = 0, last = 0;

  const layer = document.createElement("div");
  layer.className = "year-labels";
  layer.hidden = true;
  const buttons = new Map(names.map((name) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = labelOf(name);
    b.setAttribute("aria-pressed", "false");
    b.hidden = true;
    b.addEventListener("click", () => toggle(name));
    layer.append(b);
    return [name, b];
  }));
  const stems = document.createElement("canvas");
  stems.className = "environment year-stems";
  stems.setAttribute("aria-hidden", "true");
  stems.hidden = true;
  const g = stems.getContext("2d");
  document.body.append(layer, stems);

  function pick(name) {
    picked = name ?? null;
    scene.pickYear(picked);
    for (const [n, b] of buttons) b.setAttribute("aria-pressed", String(n === picked));
    dispatchEvent(new CustomEvent("year-chosen", { detail: picked }));
  }
  const toggle = (name) => pick(picked === name ? null : name);

  function show(rec) {
    if (!rec || !screens) return;
    const name = ringNameOf(rec);
    if (mode !== "cloud" && picked !== name) pick(name);   // cloud stays as it is: only the line to the box is drawn
    screens.show(rec);
  }

  let tapped = null;                       // the node a phone tap is holding (its text shown, the animation stopped)
  const untap = () => { if (tapped == null) return; tapped = null; scene.setHold(false); tip.hidden = true; };
  addEventListener("year-press", (e) => {
    if (!mode) return;
    const { rec } = e.detail;
    if (!rec) return;   // wire strands take no press
    if (!rec.url) return;
    // phones: the first tap on a node shows its title and stops the animation; a second tap on the same node opens it
    if (isPhone(innerWidth, matchMedia("(pointer: coarse)").matches)) {
      if (tapped !== rec.id) {
        tapped = rec.id;
        scene.setHold(true);
        const at = scene.yearLight(rec.id);
        say(rec.title ?? "", at?.x ?? e.detail.x ?? innerWidth / 2, at?.y ?? e.detail.y ?? innerHeight / 2);
        return;
      }
      untap();
    }
    window.open(rec.url, "_blank", "noopener");
  });
  addEventListener("year-pick", (e) => { if (mode) toggle(e.detail); });
  addEventListener("year-clear", () => { untap(); if (mode && picked) pick(null); });
  addEventListener("arc-link", (e) => { if (mode) show(byId.get(e.detail)); });
  // a Things I like link pressed on the Links tab (js/panel.js): where the left boxes cannot show (the docked screen, a phone) the shapes
  // fill that screen and cancel the event so no tab opens, as js/environment.js does; elsewhere js/panel.js handles the row
  addEventListener("arc-link-list", (e) => { const rec = byId.get(e.detail); if (mode && screens && rec) { screens.show(rec); e.preventDefault(); } });

  // cloud: pointing at a point names the link, in its own words
  const tip = document.createElement("div");
  tip.className = "year-tip";
  tip.hidden = true;
  document.body.append(tip);
  const readingOpen = () => !document.querySelector("main")?.hidden;
  // every node names itself: a link by its title, a year strand or child by its year, a sphere by its section (never under the cursor, inside the window)
  const place = (x, y) => {
    const w = tip.offsetWidth || 120, h = tip.offsetHeight || 20;
    const left = x + 14 + w > innerWidth - 4 ? x - 14 - w : x + 14;
    const top = y + 14 + h > innerHeight - 4 ? y - 14 - h : y + 14;
    tip.style.transform = `translate(${Math.max(4, left)}px, ${Math.max(4, top)}px)`;
  };
  const say = (text, x, y) => { tip.hidden = !text; if (text) { tip.textContent = text; place(x, y); } };
  addEventListener("pointermove", (e) => {
    if (tapped != null) return;   // a held phone tap stays until another tap
    if (plain || e.pointerType !== "mouse" || e.target.closest?.("main, button, a, .looks, .yui-screen")) { scene.setHold(false); return say("", 0, 0); }
    const center = document.body.classList.contains("sphere-navigation") && !document.body.classList.contains("sphere-landing") &&
      state.current?.name === "thoughts" && state.hovered && scene.layers().indexOf(state.hovered) === scene.layers().length - 1;
    const hit = mode && !center ? scene.yearAt(e.clientX, e.clientY) : null;
    scene.setHold(!!hit || (!!state.hovered && !document.body.classList.contains("sphere-navigation")));   // keep shell navigation moving; year nodes still hold in place
    say(hit ? hit.rec?.title ?? labelOf(hit.name) : document.body.classList.contains("sphere-navigation") ? "" : state.hovered?.name ?? "", e.clientX, e.clientY);
  });
  // keyboard focus on a year button names it beside the button
  addEventListener("focusin", (e) => {
    const b = e.target;
    if (!(b instanceof HTMLElement) || !b.matches?.(".year-labels button")) return;
    const r = b.getBoundingClientRect();
    say(b.textContent, r.left, r.bottom - 14);
  });
  addEventListener("focusout", () => { tip.hidden = true; });
  document.addEventListener("pointerout", (e) => { if (e.relatedTarget) return; scene.setHold(false); tip.hidden = true; });   // the cursor left the window
  addEventListener("blur", () => scene.setHold(false));

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    stems.width = innerWidth * dpr; stems.height = innerHeight * dpr;
    stems.style.width = innerWidth + "px"; stems.style.height = innerHeight + "px";
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  addEventListener("resize", () => { if (mode) resize(); });

  function frame(now) {
    raf = 0;
    if (!mode) return;
    const dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    screens?.step(dt);
    g.clearRect(0, 0, innerWidth, innerHeight);
    if (document.body.matches(".boring, .mapmode")) { layer.hidden = true; }   // the tip stays: the reading pane opens on a visit, and the spheres beside it still name themselves
    else {
      screens?.draw(g);
      const at = new Map(scene.yearLabels().map((l) => [l.name, l]));
      layer.hidden = !at.size;
      for (const [name, b] of buttons) {
        const l = at.get(name);
        b.hidden = !l;
        if (l) b.style.transform = `translate(${l.x.toFixed(1)}px, ${l.y.toFixed(1)}px)`;
      }
    }
    raf = requestAnimationFrame(frame);
  }

  // the look the page is on (js/looks.js calls this on every change)
  return function set(look) {
    plain = look === "original cloud";   // the sparks as they were: nothing names itself and the sphere is not held still
    if (plain) { scene.setHold(false); tip.hidden = true; }
    const next = MODES.has(look) ? look : null;
    if (next === mode) return;
    mode = next;
    scene.setYearMode(mode);
    if (picked) pick(null);
    if (mode && !screens) {
      screens = createScreens({
        env: { rgba }, recs: all, auto: false,
        lightOf: (id) => scene.yearLight(id),
        sectionOpen: () => !document.querySelector("main")?.hidden,
      });
    }
    if (!mode) { screens?.destroy(); screens = null; tip.hidden = true; layer.hidden = true; for (const b of buttons.values()) b.hidden = true; }
    stems.hidden = !mode;
    if (mode) { resize(); if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  };
}
