// ================================================================
// KEYS: every key of the site and the Cmd-K palette, from one table.
//
// keymap() is the table: { keys, label, group, run }. The listener, the palette
// rows and the ? list all read it, so they cannot drift apart. Keys are Neovim's:
//   ⌘K / Ctrl K   palette        /  items only     :  commands only     ?  the key list
//   [ ]   previous / next stop   g w  g a  g i   sections, arcs, plain index
//   h l   previous / next section (1–9 jump, g h home)    j k  item    g g  G  first / last    { }  group
//   o  open    g x  open in a new tab    y  copy the link    u  U  back / forward
//   Shift ↑ ↓  the level before / after in the plain index (js/walk.js)
//   g p  next palette    g s  next skin    H  peel the clouds    Esc  leave the plain index
// A key never fires in a field, over a dialog (a card takes only h l j k), with
// ⌘/Ctrl/Alt held (except ⌘K) or while composing text. Space, Tab and Backspace are
// never bound. "single keys off" (palette command) turns off every letter and symbol
// key; ⌘K, arrows, digits and Esc stay.
// The module imports nothing, so tests/keys.test.mjs loads it under node; js/main.js
// passes the page's modules to initKeys().
// Styles: css/style.css, "Keys".
// ================================================================

const SEQ_MS = 3000;      // how long g waits for its second key; the hint (HINT_MS) stays up for the rest of it
const HINT_MS = 1000;     // after this long a waiting g lists its follow-ups (like which-key)
const OFF_STORE = "keys-off";

// A key as the table writes it: "g g" is two presses, "ArrowLeft" one
const seqs = (strings) => strings.map((s) => s.split(" "));
// Letters and symbols; arrows, digits and Escape are not "single keys"
export const isPlain = (token) => token.length === 1 && !/[0-9]/.test(token);

// A key per view, by the look's own name in js/looks.js, so a renamed level never moves a key.
// g p and g s are the palette and the skin, so no view may take p or s.
export const STOP_KEYS = { sections: "w", "concentric arcs": "a", list: "i" };

// c: what a key does. Every value is a function, so the table builds without a page.
export function keymap(c) {
  const e = (group, label, keys, run, more = {}) => ({ group, label, keys: seqs(keys), run, ...more });
  return [
    e("Palette", "palette", ["k"], () => c.palette(""), { mod: true, display: ["⌘K", "Ctrl K"] }),
    e("Palette", "items", ["/"], () => c.palette("items")),
    e("Palette", "commands", [":"], () => c.palette("commands")),
    e("Palette", "keys", ["?"], () => c.palette("keys")),

    e("Stops", "previous stop", ["["], () => c.stop(-1)),
    e("Stops", "next stop", ["]"], () => c.stop(1)),
    ...c.stops().map((s) => {
      if (!STOP_KEYS[s.look]) throw new Error(`keys.js: no key for the view "${s.look}"; add it to STOP_KEYS`);
      return e("Stops", `stop ${s.level}`, [`g ${STOP_KEYS[s.look]}`], () => c.goStop(s.look));
    }),

    e("Sections", "left", ["h", "ArrowLeft"], () => c.side(-1), { inPalette: false }),
    e("Sections", "right", ["l", "ArrowRight"], () => c.side(1), { inPalette: false }),
    e("Sections", "section 1–9", ["1", "2", "3", "4", "5", "6", "7", "8", "9"], (tok) => c.digit(+tok), { inPalette: false }),
    e("Sections", "home", ["g h"], () => c.home()),

    e("Items", "next item", ["j"], () => c.item(1)),
    e("Items", "previous item", ["k"], () => c.item(-1)),
    e("Items", "first item", ["g g"], () => c.itemAt("first")),
    e("Items", "last item", ["G"], () => c.itemAt("last")),
    e("Items", "previous group", ["{"], () => c.group(-1)),
    e("Items", "next group", ["}"], () => c.group(1)),

    e("Open", "open", ["o"], () => c.open()),
    e("Open", "open in a new tab", ["g x"], () => c.openTab()),
    e("Open", "copy link", ["y"], () => c.copy()),

    e("Walk", "previous level", ["Shift+ArrowUp"], () => c.walk(-1), { inPalette: false }),
    e("Walk", "next level", ["Shift+ArrowDown"], () => c.walk(1), { inPalette: false }),

    e("Back", "back", ["u"], () => c.history(-1)),
    e("Back", "forward", ["U"], () => c.history(1)),
    e("Back", "leave the plain index", ["Escape"], () => c.escape(), { inPalette: false }),

    e("Looks", "next palette", ["g p"], () => c.nextPalette()),
    e("Looks", "next skin", ["g s"], () => c.nextSkin()),
    e("Looks", "peel the clouds", ["H"], () => c.peel()),
    e("Looks", "single keys", [], () => c.toggleSingle()),
  ];
}

// The press so far plus `token`: the entry it completes, "wait" when some entry
// starts with it, or null. `off` leaves out the single keys.
export function resolve(entries, pending, token, off = false) {
  const now = [...pending, token];
  let waits = false;
  for (const en of entries) for (const s of en.keys) {
    if (off && isPlain(s[0])) continue;
    if (s.length < now.length || !now.every((t, i) => s[i] === t)) continue;
    if (s.length === now.length) return { entry: en, token };
    waits = true;
  }
  return waits ? "wait" : null;
}

// Keys as the list shows them: "g g", "Esc", "←"
const SHOWN = { ArrowLeft: "←", ArrowRight: "→", Escape: "Esc", "Shift+ArrowUp": "Shift ↑", "Shift+ArrowDown": "Shift ↓" };
export const shown = (en) => en.display ?? en.keys.map((s) => s.map((t) => SHOWN[t] ?? t).join(" "));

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
const inField = (t) => Boolean(t?.closest?.("input, textarea, select, [contenteditable]"));

// d: { state, SECTIONS, panel, looks, boring, layers, theme, records }
export function initKeys(d) {
  const { state, panel, looks, boring, theme } = d;
  const recs = d.records();
  let off = false;
  try { off = localStorage.getItem(OFF_STORE) === "1"; } catch { /* storage blocked: keys stay on */ }

  // ---------- Where you are, and the back stack ----------
  const hist = [];
  let at = 0, replaying = false;
  const popupEl = document.querySelector("#popup");
  const snap = () => ({ look: looks.look(), section: state.current?.name ?? null, card: popupEl.open ? document.querySelector("#popup-title").textContent : null });
  const same = (a, b) => a.look === b.look && a.section === b.section && a.card === b.card;
  hist.push(snap());
  function note() {
    if (replaying) return;
    const s = snap();
    if (same(s, hist[at])) return;
    hist.length = at + 1;
    hist.push(s); at++;
  }
  const noteSoon = () => setTimeout(note, 60);
  function history(by) {
    const to = at + by;
    if (to < 0 || to >= hist.length) return false;
    at = to; replaying = true;
    const s = hist[to];
    if (looks.look() !== s.look) { if (looks.skins.includes(s.look)) looks.setSkin(s.look); else looks.go(s.look); }
    const section = s.section && d.SECTIONS.find((x) => x.name === s.section);
    if (section) { if (state.current !== section) panel.openSection(section); } else if (state.current) panel.goHome();
    if (s.card) { const r = recs.find((x) => x.item && x.title === s.card); if (r && snap().card !== s.card) panel.openItem(r.item); }
    else if (popupEl.open) panel.cardView.close();
    setTimeout(() => { replaying = false; }, 400);
  }

  // ---------- The status line: the g hint and short answers ----------
  const hint = el("div", { class: "keys-hint", role: "status", "aria-live": "polite", hidden: "" });
  document.body.append(hint);
  let hintTimer = 0;
  function say(text, ms = 1800) {
    hint.textContent = text; hint.hidden = false;
    clearTimeout(hintTimer); hintTimer = setTimeout(() => { hint.hidden = true; }, ms);
  }

  // ---------- Stops, sections, items ----------
  const stopList = looks.stops;
  const stopAt = () => stopList.findIndex((s) => s.look === looks.look());
  const sections = () => [...document.querySelectorAll("nav button")].map(panel.sectionFromMenu).filter(Boolean);
  function toSection(to) {
    if (!to || to === state.current) return false;
    if (to === "home") panel.goHome(); else panel.openSection(to);
    scrollTo({ top: 0, behavior: "instant" });
  }
  // Each group is a list of elements; the cursor is the focused one
  const vis = (n) => n.offsetParent !== null || n === document.activeElement;
  const sectionCards = () => { const m = document.querySelector("main"); return m.hidden ? [] : [...m.querySelectorAll("#cards > button, #cards .card, #cards .photo")].filter(vis); };
  function groups() {
    if (boring.on()) return [...document.querySelectorAll("#boring .b-section")].map((s) => [...s.querySelectorAll(".b-row")]);
    const main = document.querySelector("main");
    const cards = sectionCards();
    if (cards.length) return [cards];                      // (a section with no cards, like about, falls through to the list)
    const list = document.querySelector(".vl-list");
    if (list?.classList.contains("on")) return [...list.querySelectorAll(":scope > ul > li")].map((li) => [...li.querySelectorAll("button")].filter(vis));
    return [];
  }
  let cursor = null;
  function place(node) {
    cursor?.classList.remove("key-cursor");
    cursor = node;
    node.classList.add("key-cursor");
    if (!node.matches("a, button")) node.tabIndex = -1;
    node.focus();
    node.scrollIntoView({ block: "nearest" });
  }
  function current(gs) {
    const flat = gs.flat();
    const i = flat.indexOf(document.activeElement) >= 0 ? flat.indexOf(document.activeElement) : flat.indexOf(cursor);
    return { flat, i };
  }
  function openListPanel() {
    const btn = document.querySelector(".vl-bar button");
    if (!btn || btn.closest("[hidden]") || document.querySelector(".vl-list")?.classList.contains("on")) return false;
    btn.click();
    return true;
  }
  function item(by) {
    if (!groups().flat().length) openListPanel();
    const { flat, i } = current(groups());
    if (!flat.length) return false;
    place(flat[Math.max(0, Math.min(flat.length - 1, i < 0 ? (by > 0 ? 0 : flat.length - 1) : i + by))]);
  }
  function itemAt(where) {
    const { flat } = current(groups());
    if (flat.length) place(where === "first" ? flat[0] : flat[flat.length - 1]); else return false;
  }
  function group(by) {
    if (!boring.on() && sectionCards().length) {            // a section's cards are one group: { } step to the section before / after
      const list = sections(), to = list[list.indexOf(state.current) + by];
      if (!to) return false;
      toSection(to);
      requestAnimationFrame(() => { const first = sectionCards()[0]; if (first) place(first); });
      return;
    }
    const gs = groups().filter((g) => g.length);
    if (!gs.length) return false;
    const { flat, i } = current(gs);
    const now = i < 0 ? -1 : gs.findIndex((g) => g.includes(flat[i]));
    place(gs[Math.max(0, Math.min(gs.length - 1, now + by))][0]);
  }
  const focused = () => { const f = current(groups()); return f.i >= 0 ? f.flat[f.i] : null; };
  // An item's record, found by its title (the cards, rows and list entries all print it)
  function recordOf(node) {
    const title = (node.querySelector(".b-title, span") ?? node).textContent.trim();
    const all = recs.filter((r) => r.title === title);
    return all.find((r) => r.section === state.current?.name) ?? all[0] ?? null;
  }
  const page = (section) => `${location.origin}${location.pathname}?open=${encodeURIComponent(section)}`;
  const absolute = (href) => new URL(href, location.href).href;
  function linkOf(node) {
    const a = node.closest("a")?.href;
    if (a) return a;
    const r = recordOf(node);
    if (!r) return null;
    if (r.url) return r.url;
    if (r.item?.noteHref) return absolute(r.item.noteHref);
    return page(r.section);
  }
  function openRecord(r, tab) {
    const href = r.url ?? (r.item?.noteHref && absolute(r.item.noteHref));
    if (r.url || tab) { window.open(href ?? page(r.section), "_blank", "noopener"); return; }
    if (r.item && (r.item.image || r.item.note || r.item.video || r.item.noteHref)) panel.openItem(r.item);   // (a card that only links to a page goes there)
    else if (r.item) { const s = d.SECTIONS.find((x) => x.name === r.section); if (s) panel.openSection(s); }
  }

  // ---------- What the keys do ----------
  const c = {
    palette: (mode) => openPalette(mode),
    stops: () => stopList,
    stop(by) {
      const i = stopAt();
      const to = Math.max(0, Math.min(stopList.length - 1, (i < 0 ? (by > 0 ? -1 : stopList.length) : i) + by));
      if (to === i) return false;
      looks.go(stopList[to].look);
    },
    goStop: (look) => { if (looks.look() === look) return false; looks.go(look); },
    // concentric arcs run right to left (the first section is outermost), so left and right swap there
    side(by) {
      if (panel.cardView.isOpen()) return panel.cardView.slide(by);
      if (boring.on()) return boring.step(by);
      const list = sections(), i = list.indexOf(state.current);
      const k = looks.look() === "concentric arcs" ? -by : by;
      return toSection(k > 0 ? list[i + 1] : i < 0 ? undefined : i === 0 ? "home" : list[i - 1]);
    },
    digit(n) {
      if (boring.on()) return boring.jump(n - 1);
      return toSection(sections()[n - 1]);
    },
    home: () => { if (!state.current) return false; panel.goHome(); },
    item: (by) => panel.cardView.isOpen() ? panel.cardView.scroll(by * 90) : item(by),
    itemAt, group,
    open() { const f = focused(); if (!f) return false; f.click(); },
    openTab() {
      const f = focused(), href = f && linkOf(f);
      if (!href) return false;
      window.open(href, "_blank", "noopener");
    },
    async copy() {
      const f = focused(), href = f && linkOf(f);
      if (!href) return false;
      try { await navigator.clipboard.writeText(href); say(href, 3000); } catch { say(href, 4000); }
    },
    walk(by) { if (looks.look() !== "list") return false; dispatchEvent(new CustomEvent("walk-step", { detail: by })); },
    history,
    escape() { if (!boring.on()) return false; dispatchEvent(new Event("boring-off")); },
    nextPalette() {
      const ids = theme.CHOICES.map((p) => p.id), now = ids.indexOf(theme.getTheme());
      theme.choose(ids[(now + 1) % ids.length]);
      say(theme.CHOICES.find((p) => p.id === theme.getTheme()).label);
    },
    nextSkin() {
      const now = looks.skins.indexOf(looks.skin());
      const next = looks.skins[(now + 1) % looks.skins.length];
      looks.setSkin(next);
      say(next);
    },
    peel() { if (d.layers && !panel.cardView.isOpen()) d.layers.peel(); else return false; },
    toggleSingle() {
      off = !off;
      try { localStorage.setItem(OFF_STORE, off ? "1" : "0"); } catch { /* not kept */ }
      say(off ? "single keys off" : "single keys on");
    },
  };
  const table = keymap(c);

  // ---------- The keyboard ----------
  let pending = [], pendTimer = 0;
  const clearPending = () => { pending = []; clearTimeout(pendTimer); hint.hidden = true; clearTimeout(hintTimer); };
  const palette = buildPalette();

  // Capture phase: panel.js's own Esc listener (goHome) is registered first and would otherwise run on the Esc that
  // cancels a waiting g. Any other Esc may go home there, so the move is recorded for u after it has happened.
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || palette.dialog.open) return;
    if (pending.length) { clearPending(); e.preventDefault(); e.stopPropagation(); return; }
    noteSoon();
  }, true);

  addEventListener("keydown", (e) => {
    if (e.isComposing || e.defaultPrevented) return;
    const mod = (e.metaKey || e.ctrlKey) && !e.altKey;
    // A held key repeats only for moving (h j k l and the arrows); a held H would peel and restore the shells in a loop
    if (e.repeat && !/^[hjkl]$/.test(e.key) && !e.key.startsWith("Arrow")) return;
    if (mod && !e.shiftKey && e.key.toLowerCase() === "k") {        // ⌘K / Ctrl K opens, and closes, from anywhere
      e.preventDefault();
      if (palette.dialog.open) palette.close(); else if (!document.querySelector("#lightbox[open]")) c.palette("");
      return;
    }
    if (e.metaKey || e.ctrlKey || e.altKey || palette.dialog.open) return;
    if (e.shiftKey && e.key.length > 1 && !e.key.startsWith("Arrow")) return;   // Shift with Esc is not a key of ours
    if (inField(e.target)) return;
    const dialog = document.querySelector("dialog[open]");
    // A card takes h l j k (slides and scrolling) and nothing else
    if (dialog && !(dialog.id === "popup" && ["h", "l", "j", "k"].includes(e.key))) return;
    const token = e.shiftKey && e.key.startsWith("Arrow") ? `Shift+${e.key}` : e.key;
    const hit = resolve(table.filter((en) => !en.mod), pending, token, off);
    if (hit === "wait") { startPending(e.key); e.preventDefault(); return; }
    if (!hit && pending.length) { clearPending(); return; }
    if (!hit) return;
    clearPending();
    if (hit.entry.run(hit.token) !== false) { e.preventDefault(); noteSoon(); }
  });
  function startPending(token) {
    pending.push(token);
    clearTimeout(pendTimer); clearTimeout(hintTimer);
    pendTimer = setTimeout(clearPending, SEQ_MS);
    hintTimer = setTimeout(() => {
      const next = table.flatMap((en) => en.keys.filter((s) => !(off && isPlain(s[0])) && s.length > pending.length && pending.every((t, i) => s[i] === t))
        .map((s) => `${s.slice(pending.length).join(" ")} ${en.label.replace(/^stop /, "")}`));
      hint.textContent = `${pending.join(" ")} · ${next.join(" · ")}`; hint.hidden = false;
    }, HINT_MS);
  }
  addEventListener("click", noteSoon, true);
  popupEl.addEventListener("close", noteSoon);                    // Esc closes a card without a key of ours
  addEventListener("boring-on", noteSoon);
  addEventListener("boring-off", noteSoon);

  // ---------- The palette ----------
  function buildPalette() {
    const dialog = el("dialog", { class: "keys-palette", "aria-label": "Palette" });
    const mode = el("span", { class: "kp-mode" });
    const input = el("input", { type: "text", role: "combobox", "aria-label": "Search", "aria-controls": "kp-list", "aria-expanded": "true", "aria-autocomplete": "list", autocomplete: "off", spellcheck: "false" });
    const list = el("ul", { id: "kp-list", role: "listbox", "aria-label": "Results" });
    dialog.append(el("div", { class: "kp-bar" }, mode, input), list);
    document.body.append(dialog);
    let kind = "all", rows = [], active = 0;

    const commandRows = () => {
      const rows = table.filter((en) => en.run && en.inPalette !== false && !en.mod).map((en) => ({
        text: en.label, tag: en.group, keys: shown(en).join(" · "), plain: en.keys.length > 0,
        run: () => en.run(),
        state: en.label === "single keys" ? (off ? "off" : "on") : null,
      }));
      for (const p of theme.CHOICES) rows.push({ text: `palette ${p.label}`, tag: "Looks", run: () => theme.choose(p.id) });
      for (const s of looks.skins) rows.push({ text: `skin ${s}`, tag: "Looks", run: () => looks.setSkin(s) });
      for (const s of sections()) rows.push({ text: `section ${s.label ?? s.name}`, tag: "Sections", run: () => toSection(s) });
      return rows;
    };
    // The ? list: every entry that has keys, shown from the same table. Rows that need the page's own context (arrows, digits, Esc, ⌘K) only show.
    const keyRows = () => table.filter((en) => en.keys.length || en.label === "single keys").map((en) => ({
      text: en.label, tag: en.group, keys: shown(en).join(" · "),
      state: en.label === "single keys" ? (off ? "off" : "on") : null,
      run: en.inPalette === false || en.mod ? () => {} : () => en.run(),
    }));
    const itemRows = () => recs.map((r) => ({
      text: r.title, tag: r.section === "lists" ? r.kind : r.section, run: () => openRecord(r), tab: () => openRecord(r, true),
    }));
    function build() {
      const q = input.value.trim();
      let pool = kind === "items" ? itemRows() : kind === "commands" ? commandRows() : kind === "keys" ? keyRows() : [...commandRows(), ...itemRows()];
      const scored = [];
      pool.forEach((r, i) => { const s = q ? score(q, r.text) : 0; if (s !== null) scored.push([s, i, r]); });
      if (q) scored.sort((a, b) => b[0] - a[0] || a[1] - b[1]);
      rows = scored.slice(0, 80).map((x) => x[2]);
      active = 0;
      list.replaceChildren(...rows.map((r, i) => {
        const li = el("li", { role: "option", id: `kp-${i}`, "aria-selected": String(i === 0) },
          el("span", { class: "kp-text" }, r.text), r.state ? el("span", { class: "kp-tag" }, r.state) : null,
          el("span", { class: "kp-tag" }, r.tag ?? ""), r.keys ? el("kbd", {}, r.keys) : null);
        li.addEventListener("click", () => run(i));
        li.addEventListener("pointermove", () => mark(i));
        return li;
      }));
      input.setAttribute("aria-activedescendant", rows.length ? "kp-0" : "");
      mode.textContent = { all: "", items: "/", commands: ":", keys: "?" }[kind];
    }
    function mark(i) {
      if (!rows.length) return;
      active = (i + rows.length) % rows.length;
      [...list.children].forEach((li, j) => li.setAttribute("aria-selected", String(j === active)));
      list.children[active].scrollIntoView({ block: "nearest" });
      input.setAttribute("aria-activedescendant", `kp-${active}`);
    }
    function close() { dialog.close(); }
    function run(i, newTab) {
      const r = rows[i];
      if (!r) return;
      close();
      setTimeout(() => { (newTab && r.tab ? r.tab : r.run)(); noteSoon(); }, 0);
    }
    function open(next) {
      kind = next || "all";
      input.value = "";
      if (!dialog.open) dialog.showModal();
      build();
      input.focus();
    }
    input.addEventListener("input", () => {
      const first = input.value[0];
      const to = { "/": "items", ":": "commands", "?": "keys" }[first];
      if (kind === "all" && to && input.value.length === 1) { kind = to; input.value = ""; }
      build();
    });
    dialog.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { e.stopPropagation(); return; }      // the dialog closes itself; without this Esc would also go home
      const ctrl = e.ctrlKey && !e.metaKey && !e.altKey;
      if (e.key === "ArrowDown" || (ctrl && (e.key === "n" || e.key === "j"))) { e.preventDefault(); mark(active + 1); }
      else if (e.key === "ArrowUp" || (ctrl && e.key === "p")) { e.preventDefault(); mark(active - 1); }
      else if (e.key === "Enter") { e.preventDefault(); run(active, e.metaKey || e.ctrlKey); }
      else if (e.key === "Backspace" && !input.value && kind !== "all") { kind = "all"; build(); }
    });
    dialog.addEventListener("click", (e) => { if (e.target === dialog) close(); });
    dialog.addEventListener("close", () => { input.value = ""; });
    return { dialog, close, open };
  }
  function openPalette(mode) { palette.open(mode); }

  return { table, palette };
}
