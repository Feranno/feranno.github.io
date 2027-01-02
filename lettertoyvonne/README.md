# Letter to Yvonne (2026 site)

A plain HTML and CSS site with no build step. Served at `wruferanno.github.io/lettertoyvonne/`; GitHub Pages serves each page without its `.html` (`/lettertoyvonne/inbox`, `/lettertoyvonne/courses`), and the pages link to each other that way. The old `2026/` folder holds one small page per old address that forwards to the new one.

## Files

```
lettertoyvonne/
├── index.html                    Home
├── about.html                    About
├── inbox.html                    Inbox: links to the two pieces under it
├── letters.html                  Letter to Yvonne
├── article.html                  Essays, grouped by creator. Off the menu since 2026-12-12; add its <li> back to restore
├── rant-on-starting-anime-analysis.html   Rant, linked under Pause and Select in article.html
├── gings-unrivaled-genius.html            Essay on Ging, linked from the top of article.html
├── satoshi-kon-editing-space-and-time.html  Every Frame a Painting essay, linked from article.html
├── leorio-is-truth.html                   Aleczandxr essay, linked from article.html
├── speculative_technology.html   Notes on future technologies (uses MathJax). Off the menu since 2026-12-10; add its <li> back to restore
├── courses.html                  Undergraduate courses
├── 4cs.html                      The 4Cs revision sheets (words in ../js/fourcs-data.js). Off courses.html since 2026-12-12; link it there to restore
└── assets/
    ├── css/
    │   ├── base.css        colors, fonts, links (start here to restyle)
    │   ├── layout.css      menu, text column, tablet and mobile layout
    │   └── components.css  collapsible sections, reading lists, letter paragraphs
    └── js/
        ├── analytics.js       Google Analytics settings
        └── mathjax-config.js  MathJax settings
```

## Common edits

- **Change a color or font:** edit the variables at the top of `assets/css/base.css`.
- **Add a menu item:** the menu is copied into all six pages. Add the link to each
  one, and put `aria-current="page"` on the link to the page itself.
- **Add an essay or creator:** in `article.html`, add an `<li>` to a list, or copy a
  whole `<details class="collapsible">` block.
- **Add a page:** copy `about.html`, change the `<title>` (`page / feranno liu`), the content in `<main>`, and
  which menu link has `aria-current="page"`. Then add it to every page's menu.

## Preview locally

From the repository root (the folder above `lettertoyvonne/`), start a local web server that serves `page.html` at `/page` as GitHub Pages does, for example:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000/lettertoyvonne/`. (`python3 -m http.server` does not drop `.html`, so the menu links need a server that does.)
