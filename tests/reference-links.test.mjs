// Feranno asked that a link under References in a project open in a new tab, the same on every project
// (and the site's citation direction: every reference and citation link opens in a new tab). Project pages
// open inside a frame on the Projects page, so a link without target="_blank" replaced the project with the
// linked site inside the frame. rel="noopener noreferrer" keeps the new tab from reaching back to the site.
//
// Two places hold project references, and both are read here as they ship:
//   - the project pages under projects/ (HTML files): the links under a "References" or "Sources" heading,
//     and any citation link that leaves the page;
//   - the project notes in js/content.js, rendered by js/notes.js as the popup shows them.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));

function htmlFiles(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    if (name === "vendor" || name.startsWith(".")) continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) out.push(...htmlFiles(path));
    else if (name.endsWith(".html")) out.push(path);
  }
  return out;
}

const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
const leaves = (href) => /^https?:\/\//.test(href ?? "");

function problem(tag) {
  const rel = (attr(tag, "rel") ?? "").split(/\s+/);
  if (attr(tag, "target") !== "_blank") return `${tag} has no target="_blank"`;
  if (!rel.includes("noopener") || !rel.includes("noreferrer")) return `${tag} has no rel="noopener noreferrer"`;
  return null;
}

// From a References or Sources heading to the next heading or the end of its article, section or page.
function referenceLinks(html) {
  const links = [];
  const heading = /<h([1-6])\b[^>]*>\s*(References|Sources)\s*<\/h\1>/gi;
  let m;
  while ((m = heading.exec(html))) {
    const rest = html.slice(heading.lastIndex);
    const end = rest.search(/<h[1-3]\b|<\/article>|<\/section>|<\/body>/i);
    const part = end < 0 ? rest : rest.slice(0, end);
    for (const tag of part.match(/<a\b[^>]*>/gi) ?? []) if (leaves(attr(tag, "href"))) links.push(tag);
  }
  return links;
}

test("every reference link on a project page opens in a new tab", () => {
  const pages = htmlFiles(join(root, "projects"));
  let seen = 0;
  for (const page of pages) {
    const html = readFileSync(page, "utf8");
    const name = relative(root, page);
    const refs = referenceLinks(html);
    if (/>\s*(References|Sources)\s*<\/h[1-6]>/i.test(html)) assert.ok(refs.length, `${name}: a References heading with no links under it`);
    const cites = (html.match(/<a\b[^>]*class="[^"]*citation[^"]*"[^>]*>/gi) ?? []).filter((t) => leaves(attr(t, "href")));
    for (const tag of [...refs, ...cites]) {
      const why = problem(tag);
      assert.equal(why, null, `${name}: ${why}`);
      seen++;
    }
  }
  assert.ok(seen > 0, "found no reference links under projects/");
});

// The smallest document noteBlocks needs: elements with children, attributes and querySelector("a").
const fakeDocument = {
  createElement(tagName) {
    return {
      tagName: tagName.toUpperCase(), children: [], style: { setProperty() {} },
      append(...nodes) { this.children.push(...nodes); },
      setAttribute(name, value) { this[name] = value; },
      querySelector(sel) { return all(this).find((el) => el !== this && el.tagName === sel.toUpperCase()) ?? null; },
    };
  },
};
const all = (el) => typeof el === "object" ? [el, ...el.children.flatMap(all)] : [];

test("every reference link in a project's popup note opens in a new tab", async () => {
  globalThis.document = fakeDocument;
  const { SECTIONS } = await import("../js/content.js");
  const { noteBlocks } = await import("../js/notes.js");
  const notes = SECTIONS.find((s) => s.name === "projects").items.filter((item) => item.note);
  assert.ok(notes.length, "no project has a popup note");
  for (const item of notes) {
    const blocks = noteBlocks(item.note, item.citations, item.referenceUrls);
    const refs = blocks.filter((b) => b.className === "note-ref");
    if (/\n## References\n/.test(item.note)) assert.ok(refs.length, `${item.title}: References with no entries`);
    const links = [
      ...refs.flatMap(all).filter((el) => el.tagName === "A" && leaves(el.href)),
      ...blocks.flatMap(all).filter((el) => el.className === "note-cite" && leaves(el.href)),
    ];
    assert.ok(refs.length === 0 || links.length, `${item.title}: no reference links found`);
    for (const a of links) {
      const rel = (a.rel ?? "").split(/\s+/);
      assert.equal(a.target, "_blank", `${item.title}: ${a.href} has no target="_blank"`);
      assert.ok(rel.includes("noopener") && rel.includes("noreferrer"), `${item.title}: ${a.href} has no rel="noopener noreferrer"`);
    }
  }
});
