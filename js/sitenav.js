// Site nav: About, Projects, Books, Fiction, Thoughts, each with its tab's dot (the Home and Inspiration colors of the names row).
// The section in view is lit by aria-current; a press jumps there like the names row does.
import { SECTIONS } from "./content.js";
import { state, shellSections } from "./state.js";
import { sectionColor, onThemeChange } from "./theme.js";
import { openSection, readingSections } from "./panel.js";

const NAV = ["about", "projects", "books", "anime", "thoughts"];   // each dot takes its sphere layer's color (sectionColor, so it follows the palette)

export function initSiteNav() {
  const nav = document.createElement("div");
  nav.className = "site-nav";
  nav.setAttribute("role", "navigation"); nav.setAttribute("aria-label", "Sections");
  const buttons = NAV.map((name) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = readingSections().find((s) => s.name === name).label;
    b.setAttribute("aria-label", b.textContent);   // phones draw the dot only; the open section's name shows under it
    b.addEventListener("click", () => openSection(readingSections().find((s) => s.name === name)));
    nav.append(b);
    return [name, b];
  });
  // In sphere navigation the sphere shows five layers, SECTIONS[0..4] outermost first, one per shellSections name
  // (js/scene.js: desktopShells). So Books is the third layer (Photos' color), not the Books sphere's color.
  let shells = null;
  const layerOf = (name) => { const i = shellSections.indexOf(name); return shells && i >= 0 ? SECTIONS[i] : SECTIONS.find((s) => s.name === ({ links: "anime" }[name] ?? name)); };
  const paint = () => { shells = document.body.classList.contains("sphere-navigation"); for (const [name, b] of buttons) b.style.setProperty("--dot", sectionColor(layerOf(name), SECTIONS)); };
  paint(); onThemeChange(paint);
  document.querySelector("header").append(nav);        // below the logo and the breadcrumb
  const main = document.querySelector("main");
  const clipReading = () => {
    const phone = matchMedia("(max-width: 640px)").matches && !document.body.classList.contains("boring");
    const cut = phone ? Math.max(0, main.getBoundingClientRect().bottom - nav.getBoundingClientRect().top) : 0;
    main.style.setProperty("--nav-clip", `${cut}px`);
  };
  addEventListener("scroll", clipReading, { passive: true });
  addEventListener("resize", clipReading);
  new ResizeObserver(clipReading).observe(main);
  addEventListener("boring-on", clipReading);
  addEventListener("boring-off", clipReading);
  clipReading();
  (function tick() {
    requestAnimationFrame(tick);
    if (shells !== document.body.classList.contains("sphere-navigation")) paint();
    const landing = document.body.matches(".sphere-landing, .cloud-landing");
    for (const [name, b] of buttons) { if (!landing && state.current?.name === name) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); }
  })();
}
