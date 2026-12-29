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
- `js/montage.js` + `js/montage-plan.js` + `js/montage-text.js` + `js/montage-frame.js`: the opening montage. On a desktop first visit to the plain address a pretend cursor drags out a 16:9 panel in the left column (0.5 s wait, 1.4 s drag, 0.3 s settle) and drives an inert iframe copy of the site, in the site's own default look, through six shots ending at 36 s (sections open from the left section list; the year shot is desktop only and a phone replay jumps over it), with the requested YouTube video under it (muted; no sound button on the montage, sound only through the player's own button, `sound-claim`, and M). The copy and the video are two panels in the cloud screens' look (`.yui-screen`, `.ys-bar`, `.ys-grip`): drag by the bar, resize by the corner, close each with its cross (the last one closed ends the montage); the pretend cursor follows the copy wherever it is. The copy writes nothing to storage (`montage-frame.js`). A real press, wheel or key stops it; the replay entry brings it back (bottom left; in the header beside the music button at 800 px and narrower). A press on a panel never reaches the page or stops the montage; at 800 px and narrower a cover behind the panels fills the viewport in the page's colour, and a press, wheel or swipe on it closes the montage. `tests/montage.probe.mjs` still describes the earlier single-panel layout and needs updating before it is run again. The copy adds no history entries and takes no focus. Phones, reduced motion, address parameters and a reload in the same visit get only the replay entry. Timing and layout are pure (`tests/montage.test.mjs`); `tests/montage.probe.mjs` is the browser probe (needs Chrome and the network). All words are in `montage-text.js`: captions are empty until Feranno writes them. The exhaustive tour of FEGI-87 is not built and is not replaced by this.
- `js/logo.js`: clicking the logo switches between Crossing, Trace and Hairline.
- Project pages: `build-a-gpu/` (Keep the ALUs Busy), `inference/`, `projects/`.
- Lists, imagination, classes, thoughts, 2026: content sections.

## Proof scripts
- A proof script (screenshots, recordings, timing) drives Chrome over a pipe, so the browser closes when the script ends. Never leave a Chrome running detached.
- A rerun covers only the checks a change touches. Rerun the proof for the views and files that changed, not the whole set.

## Visitor-facing text
- Feranno writes every word visitors read. Never write, rewrite, summarize or "improve" it, and never invent placeholders that read like real copy.
- Projects page text lives in `projects/text/<name>.txt`, one plain file per project (optional `Link text:` line, then paragraphs). Edit layout and code only; leave those files to Feranno. An empty file shows a marked gap on the page.
