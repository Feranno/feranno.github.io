// ================================================================
// KEYS: the one key of the site, ⌘K (Ctrl K on other systems), which opens the lookup table.
//
// The table is one list: first every page (the sections) and every view (concentric arcs,
// plain index), then the items and links. Typing narrows it, ↑ ↓ move, Enter goes, Esc closes.
// Nothing else on the site is bound to a key. Tab, Enter and Esc keep their normal
// browser behavior.
// The module imports nothing, so tests/keys.test.mjs loads it under node; js/main.js
// passes the page's modules to initKeys().
// Styles: css/style.css, "Keys".
// ================================================================

// The view a stop opens, by its name in js/looks.js (the same names the look picker shows)
export const VIEW_NAMES = { "concentric arcs": "concentric arcs" };

// Is this keydown the palette's key: ⌘K or Ctrl K, with no Shift or Alt
export const isPaletteKey = (e) => (e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && String(e.key).toLowerCase() === "k";

// The table's order: pages, then views, then links
export const lookup = ({ pages, views, links }) => [...pages, ...views, ...links];

// Rank of `text` for the typed words: every word must match, in order of letters; null when one does not
export function score(query, text) {
  const t = text.toLowerCase();
  let total = 0;
  for (const w of query.toLowerCase().split(/\s+/).filter(Boolean)) {
    const at = t.indexOf(w);
    if (at >= 0) { total += 1000 - at - (at > 0 && t[at - 1] !== " " ? 50 : 0); continue; }
    let from = 0, gap = 0;
    for (const ch of w) {
      const i = t.indexOf(ch, from);
      if (i < 0) return null;
      gap += i - from; from = i + 1;
    }
    total += 300 - gap;
  }
  return total;
}

const el = (tag, attrs = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  n.append(...kids.filter((k) => k != null));
  return n;
};

// d: { state, SECTIONS, panel, looks, boring, theme, records }
export function initKeys(d) {
  const { state, panel, looks } = d;
  const recs = d.records();
  const sections = () => panel.readingSections();
  function toSection(to) {
    if (!to) return false;
    panel.openSection(to);
  }
  // A video link opens in the cloud's floating screens (js/yearshapes.js answers "arc-link-list" and cancels it, js/screens.js plays it muted
  // and claims the one sound slot only when its sound button is pressed). Other looks go to the cloud first; a link the screens refuse opens in a new tab.
  const isVideoUrl = (u) => /youtube\.com|youtu\.be|vimeo\.com/.test(u);
  function openInCloud(r) {
    if (looks.look() !== "cloud") looks.go("cloud");
    let tries = 0;
    const attempt = () => {
      if (!dispatchEvent(new CustomEvent("arc-link-list", { detail: "lists/" + r.title, cancelable: true }))) return;
      if (++tries < 25) setTimeout(attempt, 200); else window.open(r.url, "_blank", "noopener");
    };
    attempt();
  }
  function openRecord(r) {
    if (r.url) { if (isVideoUrl(r.url)) openInCloud(r); else window.open(r.url, "_blank", "noopener"); return; }
    if (r.item && (r.item.image || r.item.note || r.item.video || r.item.noteHref)) panel.openItem(r.item);   // (a card that only links to a page goes there)
    else if (r.item) { const s = d.SECTIONS.find((x) => x.name === r.section); if (s) panel.openSection(s); }
  }

  const palette = buildPalette();
  document.querySelector("#search-hint")?.addEventListener("click", () => { if (!palette.dialog.open && !document.querySelector("#lightbox[open]")) palette.open(); });   // the visible way to ⌘K
  addEventListener("keydown", (e) => {
    if (e.isComposing || !isPaletteKey(e)) return;
    e.preventDefault();                                              // ⌘K / Ctrl K opens, and closes, from anywhere
    if (palette.dialog.open) palette.close(); else if (!document.querySelector("#lightbox[open]")) palette.open();
  });

  function buildPalette() {
    const dialog = el("dialog", { class: "keys-palette", "aria-label": "Lookup" });
    const input = el("input", { type: "text", role: "combobox", "aria-label": "Search", "aria-controls": "kp-list", "aria-expanded": "true", "aria-autocomplete": "list", autocomplete: "off", spellcheck: "false" });
    const list = el("ul", { id: "kp-list", role: "listbox", "aria-label": "Results" });
    dialog.append(el("div", { class: "kp-bar" }, input), list);
    document.body.append(dialog);
    let rows = [], active = 0;

    const all = () => lookup({
      pages: sections().map((s) => ({ text: s.label ?? s.name, tag: "page", run: () => toSection(s) })),
      views: looks.stops.map((s) => ({ text: VIEW_NAMES[s.look] ?? s.look, tag: "view", run: () => { if (looks.look() !== s.look) looks.go(s.look); } })),
      links: recs.map((r) => ({ text: r.title, tag: r.section === "lists" ? r.kind : r.section, run: () => openRecord(r) })),
    });
    function build() {
      const q = input.value.trim();
      const scored = [];
      all().forEach((r, i) => { const s = q ? score(q, r.text) : 0; if (s !== null) scored.push([s, i, r]); });
      if (q) scored.sort((a, b) => b[0] - a[0] || a[1] - b[1]);
      rows = (q ? scored.slice(0, 80) : scored).map((x) => x[2]);
      active = 0;
      list.replaceChildren(...rows.map((r, i) => {
        const li = el("li", { role: "option", id: `kp-${i}`, "aria-selected": String(i === 0) },
          el("span", { class: "kp-text" }, r.text), el("span", { class: "kp-tag" }, r.tag ?? ""));
        li.addEventListener("click", () => run(i));
        li.addEventListener("pointermove", () => mark(i));
        return li;
      }));
      input.setAttribute("aria-activedescendant", rows.length ? "kp-0" : "");
    }
    function mark(i) {
      if (!rows.length) return;
      active = (i + rows.length) % rows.length;
      [...list.children].forEach((li, j) => li.setAttribute("aria-selected", String(j === active)));
      list.children[active].scrollIntoView({ block: "nearest" });
      input.setAttribute("aria-activedescendant", `kp-${active}`);
    }
    function close() { dialog.close(); }
    function run(i) {
      const r = rows[i];
      if (!r) return;
      close();
      setTimeout(() => r.run(), 0);
    }
    function open() {
      input.value = "";
      if (!dialog.open) dialog.showModal();
      build();
      input.focus();
    }
    input.addEventListener("input", build);
    dialog.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { e.stopPropagation(); return; }      // the dialog closes itself; without this Esc would also go home
      if (e.key === "ArrowDown") { e.preventDefault(); mark(active + 1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); mark(active - 1); }
      else if (e.key === "Enter") { e.preventDefault(); run(active); }
    });
    dialog.addEventListener("click", (e) => { if (e.target === dialog) close(); });
    dialog.addEventListener("close", () => { input.value = ""; });
    return { dialog, close, open };
  }
  return { palette };
}
