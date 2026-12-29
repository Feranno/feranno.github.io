// Site nav: About, Projects, Books, Fiction, Thoughts, each with its tab's dot (the Home and Inspiration colors of the names row).
// The section in view is lit by aria-current; a press jumps there like the names row does.
import { SECTIONS } from "./content.js";
import { state } from "./state.js";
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
    b.textContent = SECTIONS.find((s) => s.name === name).label;
    b.addEventListener("click", () => openSection(readingSections().find((s) => s.name === name)));
    nav.append(b);
    return [name, b];
  });
  const paint = () => { for (const [name, b] of buttons) b.style.setProperty("--dot", sectionColor(SECTIONS.find((s) => s.name === name), SECTIONS)); };
  paint(); onThemeChange(paint);
  document.querySelector("header").append(nav);        // below the logo and the breadcrumb
  (function tick() {
    requestAnimationFrame(tick);
    for (const [name, b] of buttons) { if (state.current?.name === name) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); }
  })();
}
