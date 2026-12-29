# feranno.github.io

Static site on GitHub Pages; no build step. The general rules are in ../CLAUDE.md.

## Shipping
- Ship with `/ship-site` (it runs `tools/ship.sh`). It bumps the cache tags, commits with the no-reply email, pushes, waits for Pages and checks that the live files match.
- Untracked files (drafts, `*-drafts.md`, `poster-originals/`, `practice/`) are never added unless named.

## Cache tags
- `index.html` (the sphere home, at the site root; the Letter to Yvonne home is `2026/index.html`, and `spheres.html` only forwards to the root) loads every script through an import map with one shared `?v=YYYY-MM-DD<letter>` tag. Any change under `js/` or `css/` needs a new tag on every occurrence, or visitors keep the old copy. `tools/ship.sh` handles this.

## Previewing
- Use the `site` server from `.claude/launch.json` (port 8787) to try things out, especially defaults like palette, grid or open section. Use URL params (`?open=…&palette=…&grid=…`) to compare options without pushing.
- Push once Feranno has picked one, not after each experiment.

## Structure
- `index.html` + `js/`: the 3D sphere home (the look picker, grid modes, the Shift-H easter egg).
- `js/timefilter.js`: H (and its control on the sphere) peels the wire sphere shell by shell and filters the saved links by length; there is no key table (js/keys.js is gone), so a key is bound beside its control. Pure bands are in `js/timebands.js` (`tests/timebands.test.mjs`).
- `js/looks.js`: the look picker. Colors, with wire and fractal as skins beside them, and four stops bottom up by `levelOf` in `js/views.js`: leaves (plain index of the leaf cards), branches (sections), trunk (concentric arcs of the curated books, anime, films and series), roots (plain index of the 299 saved links, by kind). Every load with no address opens on the original cloud (`wanted()`), the sea glass palette, no overlay and one tab at a time; only an address (`?shape=`, `?palette=`, `?overlays=`) opens another.
- `js/walk.js`: the walk buttons between the plain index's levels (leaves, trunk, roots; the keymap in `js/keys.js` binds Shift ↑ ↓ and sends the `walk-step` event it takes), the bottom up / top down flip (it reorders the index: top down lists the trunk first), and the tone toggle on sections; the order helpers (`walkOrder`) are in `js/views.js`.
- `js/yearshapes.js` + `js/yearlayout.js`: the saved links' 13 year rings (earlier, 2015 to 2026) inside wire, fractal and cloud. Layout is pure (`tests/yearlayout.test.mjs`); the 3D parts are "Year arcs" in `js/scene.js`; `yearshapes.js` shares the list panel (`js/viewlist.js`) and link screens (`js/screens.js`) with concentric arcs. Wire: strands, press one to pick its year. Fractal: the 12 children are 2015 to 2026, the outer shell is earlier. Cloud: a press on a point slides its year into an arc.
- `js/tour.js` + `js/tour-plan.js` + `js/tour-text.js`: the opening guided tour, on the live page. A ring on the real control each beat names, a caption slot and a key-hint slot, Back / Next / Skip (borderless 44 px glyphs). Route (`tour-plan.js`, pure, `tests/tour.test.mjs`): Projects, Links (2017 tab, page 2, open a link, close with the X), the ⌘K lookup (types a word, Enter goes there), Thoughts, Fiction's Imagination card, home. A phone has no Links section and no ⌘K, so its route drops the Links beats and its lookup beat is a tap on the search icon. The Lists collection is hidden on the live site (content.js, 2026-12-10), so it has no beat. The tour presses controls with the full pointer sequence (a bare `click()` leaves the section unmarked). While the lookup dialog is open its layer moves inside the dialog (the page behind is inert). Opens by itself on a desktop first visit to the plain address; the replay entry (bottom left, header on narrow screens) brings it back; any real press, wheel or key outside the tour ends it. All words are in `tour-text.js` and stay empty until Feranno writes them.
- `js/logo.js`: clicking the logo switches between Crossing, Trace and Hairline.
- Project pages: `build-a-gpu/` (Keep the ALUs Busy), `inference/`, `projects/`.
- Lists, imagination, classes, thoughts, 2026: content sections.

## Proof scripts
- A proof script (screenshots, recordings, timing) drives Chrome over a pipe, so the browser closes when the script ends. Never leave a Chrome running detached.
- A rerun covers only the checks a change touches. Rerun the proof for the views and files that changed, not the whole set.

## Visitor-facing text
- Feranno writes every word visitors read. Never write, rewrite, summarize or "improve" it, and never invent placeholders that read like real copy.
- Projects page text lives in `projects/text/<name>.txt`, one plain file per project (optional `Link text:` line, then paragraphs). Edit layout and code only; leave those files to Feranno. An empty file shows a marked gap on the page.
