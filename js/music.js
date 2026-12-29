// Music button, top-right (index.html #music). The note plays or pauses a
// tucked-away YouTube embed of one video, from 0:00. When it ends, it plays
// again. Titles are YouTube's own.
// The page is one document, so the music keeps playing between sections.
// Separate from the look picker (js/looks.js).
const SONGS = [
  { id: "MX7FSAnRPug" },
];

const btn = document.getElementById("music");
if (btn && (innerWidth <= 640 || matchMedia("(pointer: coarse)").matches)) btn.remove();   // phones: no music button
else
if (btn) {
  let frame = null;
  let playing = false;
  let current = 0;
  const post = (msg) => frame.contentWindow.postMessage(JSON.stringify(msg), "https://www.youtube.com");
  const srcOf = (s) => {
    const q = new URLSearchParams({ autoplay: "1", enablejsapi: "1", playsinline: "1", origin: location.origin });
    if (s.start) q.set("start", String(s.start));
    return `https://www.youtube.com/embed/${s.id}?${q}`;
  };
  const paint = () => {
    btn.setAttribute("aria-pressed", String(playing));
    btn.setAttribute("aria-label", playing ? "Pause the music" : "Play music in the background");
  };
  const load = (i) => {
    current = i;
    if (!frame) {
      frame = document.createElement("iframe");
      frame.className = "music-embed";
      frame.title = "Background music (YouTube)";
      frame.allow = "autoplay; encrypted-media";
      // Ask the embed to report its state, so we hear when a song ends.
      frame.addEventListener("load", () => post({ event: "listening", id: 1 }));
      document.body.appendChild(frame);
    }
    frame.src = srcOf(SONGS[i]);
    playing = true;
    paint();
  };
  const replay = () => {
    let i = current;
    while (SONGS.length > 1 && i === current) i = Math.floor(Math.random() * SONGS.length);
    load(i);
  };
  window.addEventListener("message", (e) => {
    if (e.origin !== "https://www.youtube.com" || !frame || e.source !== frame.contentWindow) return;
    let d;
    try { d = JSON.parse(e.data); } catch { return; }
    const state = d.event === "onStateChange" ? d.info : d.info && d.info.playerState;
    if (state === 0) replay();
  });
  // a video took the sound: pause the music
  addEventListener("sound-claim", (e) => { if (e.detail !== "music" && frame && playing) { playing = false; post({ event: "command", func: "pauseVideo", args: "" }); paint(); } });
  // M mutes the video with sound (js/screens.js, js/yearscreens.js)
  addEventListener("keydown", (e) => {
    if (e.key !== "m" && e.key !== "M") return;
    if (e.repeat || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
    if (e.target.closest?.("input, textarea, select, [contenteditable]")) return;
    dispatchEvent(new CustomEvent("sound-mute"));
  });
  btn.addEventListener("click", () => {
    if (!frame || !playing) dispatchEvent(new CustomEvent("sound-claim", { detail: "music" }));   // the videos go quiet
    if (!frame) load(0);
    else { playing = !playing; post({ event: "command", func: playing ? "playVideo" : "pauseVideo", args: "" }); paint(); }
  });
  paint();
}
