# wruferanno.github.io

Static site on GitHub Pages; no build step. The general rules are in ../CLAUDE.md.

## Shipping
- Ship with `/ship-site` (it runs `tools/ship.sh`). It bumps the cache tag in `cache-tag.js`, commits with the no-reply email, pushes, waits for Pages and checks that the live files match.
- Untracked files (drafts, `*-drafts.md`, `poster-originals/`, `practice/`) are never added unless named.

## Cache tags
- The cache tag (`YYYY-MM-DD<letter>`) lives on the first line of `cache-tag.js` at the site root and nowhere else. Every page loads that file first, with no `?v=` of its own, then writes its own scripts and styles through it: `cacheTag.css(href)`, `cacheTag.script(src, attrs)` and `cacheTag.importMap({...})`; inline code reads `CACHE_TAG`. Static `import` lines in a page name the plain file, and the page's `cacheTag.importMap` adds the tag. A new page copies that pattern; never type a `?v=` into HTML.
- Any change under `js/` or `css/` needs a new tag. `tools/ship.sh` sets it: the next letter after the current tag (or `<today>a` when today is later), so a tag is never reused. For a pull request or web edit, the Bump cache tag workflow does the same after merge when `cache-tag.js` was not part of the push. A build that opens beside another changes only that one line.
- `index.html` (the sphere home, at the site root; the Letter to Yvonne home is `lettertoyvonne/index.html`, and `spheres.html` only forwards to the root) lists every module in its import map; add a new module to that list.

## Addresses and tab titles
- Every tab title reads `<page> / feranno liu` (the home landing is just `feranno liu`), and every page links `images/fl-favicon.svg` and `.png` as its tab icon. Menu and section names are lowercase in the title (`blog / feranno liu`); a piece's or project's own title keeps its case.
- GitHub Pages serves `x.html` at `/x` with no redirect, so short addresses are root-level files. The home sections live at `/blog`, `/books`, `/fiction`, `/thoughts` (`js/routes.js`; About keeps the bare `/`): `blog.html` etc. hand the home page `?open=…`, and the home page writes the short path back. The about page is `about.html` at `/about`; Letter to Yvonne is `lettertoyvonne/` (`/lettertoyvonne/inbox`, `/lettertoyvonne/courses`). Link to the short forms.
- Old addresses keep working: `about/index.html` and every file in `2026/` is a small page that forwards to the new address. Keep them.

## Previewing
- Use the `site` server from `.claude/launch.json` (port 8787) to try things out, especially defaults like palette, grid or open section. Use URL params (`?open=…&palette=…&grid=…`) to compare options without pushing.
- Push once Feranno has picked one, not after each experiment.

## Structure
- `index.html` + `js/`: the 3D sphere home (the look picker, grid modes, the Shift-H easter egg).
- `js/timefilter.js`: H (and its control on the sphere) peels the wire sphere shell by shell and filters the saved links by length; there is no key table (js/keys.js is gone), so a key is bound beside its control. Pure bands are in `js/timebands.js` (`tests/timebands.test.mjs`).
- `js/looks.js`: the look picker. Colors, with wire and dust as skins beside them (fractal was removed; `body[data-look]` names the look, and wire hides the side list and the ▷ montage entry, dust only the ▷), and four stops bottom up by `levelOf` in `js/views.js`: leaves (plain index of the leaf cards), branches (sections), trunk (concentric arcs of the curated books, anime, films and series), roots (plain index of the 299 saved links, by kind). Every load with no address opens on the original cloud (`wanted()`), the sea glass palette, no overlay and one tab at a time; only an address (`?shape=`, `?palette=`, `?overlays=`) opens another.
- `js/walk.js`: the walk buttons between the plain index's levels (leaves, trunk, roots; the keymap in `js/keys.js` binds Shift ↑ ↓ and sends the `walk-step` event it takes), the bottom up / top down flip (it reorders the index: top down lists the trunk first), and the tone toggle on sections; the order helpers (`walkOrder`) are in `js/views.js`.
- `js/yearshapes.js` + `js/yearlayout.js`: the saved links' 13 year rings (earlier, 2015 to 2026) inside wire and cloud. Layout is pure (`tests/yearlayout.test.mjs`); the 3D parts are "Year arcs" in `js/scene.js`; `yearshapes.js` shares the list panel (`js/viewlist.js`) and link screens (`js/screens.js`) with concentric arcs. Wire: strands, press one to pick its year. Cloud: a press on a point slides its year into an arc.
- `js/montage.js` + `js/montage-plan.js` + `js/montage-text.js` + `js/montage-frame.js`: the opening montage, 21.4 s (`TOTAL_S` in `montage-plan.js`). Only a press on the visible Play entry starts it (desktop only: phones show no montage); a pretend cursor then drags out a 16:9 panel in the left column (0.2 s wait, 1.0 s drag, 0.2 s settle) and drives an inert iframe copy of the site through real pages, forward only: Projects, the project's Document page and its "← Projects" link, the "building a computer, carefully" popup (scroll to the SAP-1 diagram, press ▶, drag the speed number left to slow it, then the cursor moves onto the popup's back button and presses it), Fiction's 2026 tab, the Imagination card (its page loads in the copy), Imagination's "lists" link, Lists' "← home" link. There is no Thoughts beat. As it ends, the real page opens Conan's Oxford Union Q&A in its own video screen (switching to the cloud look first if needed), and the montage panel closes once that video has loaded. Every press is aimed at the control's live position (the cursor follows it until it arrives), rests 0.4 s, and is a whole pointer press on whatever is under the cursor (a bare click was lost while the page's first landing was still holding About); a press that lands off its control is counted in `.montage`'s `data-misses`. A step waits (at most 5 s) for its control instead of being skipped. Links in the copy that would open a new tab load in the copy when they are this site's pages. The copy's pages that open in a dialog (a project's Document page) are searched too. The sound slot still bridges across the frame (`montage-copy`). Layout and timing are pure (`tests/montage.test.mjs`); `tests/montage.probe.mjs` logs each press (browser needed). The earlier plan's forest pick and the Conan lookup beat are not in this 21.4 s route; they were dropped to stay under 30 s. All words are in `montage-text.js`: captions are empty until Feranno writes them.
- `js/logo.js`: clicking the logo switches between Crossing, Trace and Hairline.
- Project pages: `build-a-gpu/` (Keep the ALUs Busy), `inference/`, `projects/`.
- Lists, imagination, classes, thoughts, 2026: content sections.

## Proof scripts
- A proof script (screenshots, recordings, timing) drives Chrome over a pipe, so the browser closes when the script ends. Never leave a Chrome running detached.
- A rerun covers only the checks a change touches. Rerun the proof for the views and files that changed, not the whole set.

## Visitor-facing text
- Feranno writes every word visitors read. Never write, rewrite, summarize or "improve" it, and never invent placeholders that read like real copy.
- When Feranno gives exact words (a caption, heading, title, label or essay line), copy them character for character: same case, punctuation and spelling, even when the words around them are capitalized differently or look like a typo. Never retype them from memory, recapitalize them to match nearby headings, trim a trailing period, or derive one string from another. Feranno asked for "conclusion"; a builder wrote "Conclusion" to match the other headings, which is the mistake this rule stops.
- Feranno's captions and headings live in `js/captain-words.js` (the peel captions in `PEEL`, headings inside longer texts in `HEADINGS`); pages read them from there. `tests/captain-words.test.mjs` keeps a typed copy and fails when either side changes. Change both only when Feranno gives new words, quote those words in the commit message, and add each new caption or heading Feranno gives to both files. Run `node --test tests/captain-words.test.mjs` before shipping; the Feranno's words check runs it on every pull request.
- A change that touches text Feranno wrote lists each changed string as was / now in the pull request.
- Projects page text lives in `projects/text/<name>.txt`, one plain file per project (optional `Link text:` line, then paragraphs). Edit layout and code only; leave those files to Feranno. An empty file shows a marked gap on the page.
