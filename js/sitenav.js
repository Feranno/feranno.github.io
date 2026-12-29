// Site nav: About, Projects, Books, Fiction, Thoughts, each with its tab's dot (the Home and Inspiration colors of the names row).
// The section in view is lit by aria-current; a press jumps there like the names row does.
import { SECTIONS } from "./content.js";
import { state } from "./state.js";
import { openSection, readingSections } from "./panel.js";

const NAV = [["about", 0], ["projects", 0], ["books", 1], ["anime", 1], ["thoughts", 0]];   // [section, tab's dot color]
const DOT = ["oklch(0.72 0.14 350)", "oklch(0.72 0.12 250)"];

export function initSiteNav() {
  const nav = document.createElement("div");
  nav.className = "site-nav";
  nav.setAttribute("role", "navigation"); nav.setAttribute("aria-label", "Sections");
  const buttons = NAV.map(([name, tab]) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = SECTIONS.find((s) => s.name === name).label;
    b.style.setProperty("--dot", DOT[tab]);
    b.addEventListener("click", () => openSection(readingSections().find((s) => s.name === name)));
    nav.append(b);
    return [name, b];
  });
  document.querySelector("header").append(nav);        // below the logo and the breadcrumb
  (function tick() {
    requestAnimationFrame(tick);
    for (const [name, b] of buttons) { if (state.current?.name === name) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); }
  })();
}
