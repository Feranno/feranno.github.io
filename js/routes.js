// The home page's addresses: each reading section has a short path of its own
// (wruferanno.github.io/blog, /books, /fiction, /thoughts). About is the page's
// landing, so it keeps the bare address. GitHub Pages serves blog.html at /blog;
// that page hands the home page ?open=projects, and the home page writes /blog
// back into the address bar (js/panel.js urlFor). Old ?open=… and #… links still land.

export const PATHS = { about: "", photos: "", projects: "blog", books: "books", anime: "fiction", thoughts: "thoughts" };

// The section a path names, or null for the bare address and anything else: "/blog", "/blog/" and "/blog.html" all name projects
export function sectionOfPath(pathname) {
  const last = pathname.replace(/\/+$/, "").split("/").pop().replace(/\.html$/, "");
  return Object.keys(PATHS).find((name) => PATHS[name] && PATHS[name] === last) ?? null;
}

// The address of a section: its path under the site's root, with the page's other ?… settings kept and ?open= and the # dropped
export function addressOf(name, here, root) {
  const u = new URL(PATHS[name] ?? "", root);
  const q = new URL(here).searchParams;
  q.delete("open");
  u.search = String(q);
  return u;
}
