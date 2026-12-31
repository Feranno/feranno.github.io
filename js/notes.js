// Notes on cards and in the popup (js/panel.js renders them, content.js holds them).
// No imports, so tests/reference-links.test.mjs can render the project notes.

// A note is plain text split into paragraphs by "\n\n" (see content.js).
// A paragraph starting with "## " is a subheading, "**words**" anywhere is
// bold, and a single "\n" breaks the line. Also:
//   "[[toc]]" on its own     a table of contents built from the "## " headings
//   "[text](https://…)"      a link
//   "[3]"                    a citation, linked to the reference paragraph "[3] …"
const noteId = (s) => "note-" + s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function noteInline(el, text, citations = {}) {
  const re = /\*\*(.+?)\*\*|\[([^\]]+)\]\((https?:[^()\s]*(?:\([^()\s]*\)[^()\s]*)*)\)|\[(\d+)\]/gs;
  let last = 0, m;
  while ((m = re.exec(text))) {
    el.append(text.slice(last, m.index));
    last = re.lastIndex;
    if (m[1] !== undefined) {
      const b = document.createElement("strong");
      b.textContent = m[1];
      el.append(b);
    } else if (m[2] !== undefined) {
      const a = document.createElement("a");
      a.href = m[3];
      a.target = "_blank";                 // a new top-level tab, also from inside a frame
      a.rel = "noopener noreferrer";
      a.textContent = m[2];
      el.append(a);
    } else {
      const a = document.createElement("a");
      a.href = "#note-ref-" + m[4];
      a.className = "note-cite";
      a.textContent = citations[m[4]] ?? `[${m[4]}]`;
      el.append(a);
    }
  }
  el.append(text.slice(last));
}

export function noteBlocks(note, citations = {}, referenceUrls = {}) {
  if (!note) return [];
  const paras = note.split("\n\n");
  const headings = paras.filter((p) => p.startsWith("## ")).map((p) => p.slice(3));
  return paras.map((para) => {
    if (para.startsWith("## ")) {
      const h = document.createElement("h4");
      h.className = "note-heading";
      h.id = noteId(para.slice(3));
      h.textContent = para.slice(3);
      return h;
    }
    if (para === "[[toc]]") {
      const nav = document.createElement("div");       // not <nav>: the site menu styles every nav
      nav.className = "note-toc";
      nav.setAttribute("role", "navigation");
      nav.setAttribute("aria-label", "Contents");
      const title = document.createElement("p");
      title.className = "note-toc-title";
      title.textContent = "Contents";
      const ol = document.createElement("ol");
      for (const text of headings) {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = "#" + noteId(text);
        a.textContent = text;
        li.append(a);
        ol.append(li);
      }
      nav.append(title, ol);
      return nav;
    }
    const p = document.createElement("p");
    const ref = para.match(/^\[(\d+)\] /);           // a reference: "[1] Author. Title."
    if (ref) {
      p.id = "note-ref-" + ref[1];
      p.className = "note-ref";
      p.append(ref[0]);
      noteInline(p, para.slice(ref[0].length));
      if (referenceUrls[ref[1]]) {
        const url = document.createElement("small");
        url.className = "note-ref-url";
        url.textContent = referenceUrls[ref[1]];
        p.append(url);
        if (ref[1] === "1") p.querySelector("a")?.style.setProperty("font-style", "italic");
      }
    } else {
      noteInline(p, para, citations);
    }
    return p;
  });
}
