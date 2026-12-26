// Hover or focus on a YouTube link shows a muted preview beside it.
// Nothing loads from YouTube until then; the iframe is removed on leave.
if (matchMedia("(hover: hover)").matches) {
  const ID = /(?:youtube\.com\/watch\?(?:[^#]*&)?v=|youtu\.be\/)([\w-]{11})/;
  let box = null, cur = null;
  const hide = () => { if (box) box.remove(); box = cur = null; };
  const show = (a) => {
    const m = ID.exec(a.href);
    if (!m || a === cur) return;
    hide();
    cur = a;
    const t = (/[?&]t=(\d+)/.exec(a.href) || [])[1] || 0;
    const f = document.createElement("iframe");
    f.src = `https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&mute=1&controls=0&start=${t}&playsinline=1`;
    f.allow = "autoplay; encrypted-media";
    f.tabIndex = -1;
    f.setAttribute("aria-hidden", "true");
    f.style.cssText = "position:fixed;z-index:99999;width:320px;height:180px;border:0;border-radius:6px;box-shadow:0 4px 20px #0006;background:#000;pointer-events:none";
    const r = a.getBoundingClientRect();
    const top = r.bottom + 190 < innerHeight ? r.bottom + 8 : Math.max(8, r.top - 188);
    f.style.top = top + "px";
    f.style.left = Math.max(8, Math.min(r.left, innerWidth - 328)) + "px";
    document.body.appendChild(f);
    box = f;
  };
  const link = (e) => e.target.closest && e.target.closest("a[href]");
  document.addEventListener("mouseover", (e) => { const a = link(e); if (a) show(a); });
  document.addEventListener("mouseout", (e) => { const a = link(e); if (a && a === cur && !a.contains(e.relatedTarget)) hide(); });
  document.addEventListener("focusin", (e) => { const a = link(e); if (a) show(a); });
  document.addEventListener("focusout", hide);
  addEventListener("scroll", hide, true);
}
