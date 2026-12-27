// Music button, top-right (index.html #music, #music-pick, #music-list). The note
// plays or pauses a tucked-away YouTube embed; the small arrow beside it opens a
// list of songs to choose from. To add a song, add a line to SONGS below.
// Titles come from YouTube (noembed); the id shows until a title arrives.
// The page is one document, so the music keeps playing between sections.
// Separate from the look picker (js/looks.js).
const SONGS = [
  { id: "rHKCWKZA6RI", list: "RDrHKCWKZA6RI" },
  { id: "Bw-5Lka7gPE", start: 79 },
];

const btn = document.getElementById("music");
const pick = document.getElementById("music-pick");
const menu = document.getElementById("music-list");
if (btn && pick && menu) {
  let frame = null;
  let playing = false;
  let current = 0;
  const send = (func) => frame.contentWindow.postMessage(JSON.stringify({ event: "command", func, args: "" }), "https://www.youtube.com");
  const srcOf = (s) => {
    const q = new URLSearchParams({ autoplay: "1", enablejsapi: "1", playsinline: "1" });
    if (s.list) q.set("list", s.list);
    if (s.start) q.set("start", String(s.start));
    return `https://www.youtube.com/embed/${s.id}?${q}`;
  };
  const paint = () => {
    btn.setAttribute("aria-pressed", String(playing));
    btn.setAttribute("aria-label", playing ? "Pause the music" : "Play music in the background");
    menu.querySelectorAll("button").forEach((b, i) => b.setAttribute("aria-current", String(i === current)));
  };
  const load = (i) => {
    current = i;
    if (!frame) {
      frame = document.createElement("iframe");
      frame.className = "music-embed";
      frame.title = "Background music (YouTube)";
      frame.allow = "autoplay; encrypted-media";
      document.body.appendChild(frame);
    }
    frame.src = srcOf(SONGS[i]);
    playing = true;
    paint();
  };
  SONGS.forEach((s, i) => {
    const li = document.createElement("li");
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = s.id;
    fetch("https://noembed.com/embed?url=" + encodeURIComponent("https://www.youtube.com/watch?v=" + s.id))
      .then((r) => r.json()).then((d) => { if (d.title) b.textContent = d.title; }).catch(() => {});
    b.addEventListener("click", () => { load(i); setOpen(false); });
    li.appendChild(b);
    menu.appendChild(li);
  });
  const setOpen = (open) => {
    menu.hidden = !open;
    pick.setAttribute("aria-expanded", String(open));
  };
  pick.addEventListener("click", (e) => { e.stopPropagation(); setOpen(menu.hidden); });
  document.addEventListener("click", (e) => { if (!menu.contains(e.target)) setOpen(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  btn.addEventListener("click", () => {
    if (!frame) load(current);
    else { playing = !playing; send(playing ? "playVideo" : "pauseVideo"); paint(); }
  });
  paint();
}
