// ================================================================
// AUDIO: the music player, bottom-right.
//
// Kept minimal: a play/pause glyph, the track name, and a hairline that
// fills as the track plays. Clicking the name opens the playlist (titles
// only); pick a track there to jump to it.
// The spacebar plays and pauses.
// Nothing plays on landing (browsers block sound before a click anyway),
// and nothing downloads until then either. The visitor's first click
// anywhere on the site starts it, once; after that only the play button
// (or the spacebar) plays and pauses.
//
// The tracks are in js/chopin.js and stream from archive.org. When one ends,
// the next starts; after the last, it goes back to the first.
// Every visit starts at START (below); nothing is remembered between visits.
// Styles: css/style.css, "Music player".
// ================================================================

import { TRACKS } from "./chopin.js";

const VOLUME = 0.6;              // 0 to 1
// Every visit opens with Ballade no. 1 in G minor, Op. 23 (number 1 in
// js/chopin.js), on the first click. It begins with a slow, quiet Largo
// before the waltz-like theme, so it arrives gently with the fade-in.
const START = 1;

const ICONS = {
  play:  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13M16 5.5v13"/></svg>',
};

// Raise the volume from 0 to VOLUME over `ms`, so the first sound isn't a
// jolt. It starts counting when sound actually begins (after loading), and
// uses a timer rather than animation frames, which pause in hidden tabs.
function fadeIn(audio, ms) {
  audio.volume = 0;
  audio.addEventListener("playing", () => {
    const start = Date.now();
    const timer = setInterval(() => {
      const t = Math.min(1, (Date.now() - start) / ms);
      audio.volume = VOLUME * t;
      if (t === 1) clearInterval(timer);
    }, 40);
  }, { once: true });
}

// ---------- Setup (called once from main.js) ----------

export function initAudio() {
  const root = document.createElement("div");
  root.id = "player";
  root.innerHTML = `
    <ol class="player-list" id="player-list" hidden aria-label="Playlist"></ol>
    <div class="player-bar">
      <button type="button" class="player-btn player-play" data-act="play" aria-label="Play">${ICONS.play}</button>
      <button type="button" class="player-title" aria-expanded="false" aria-controls="player-list">
        <span class="player-name"></span>
      </button>
      <span class="player-progress" aria-hidden="true"><span></span></span>
    </div>`;
  document.body.append(root);

  const list = root.querySelector(".player-list");
  const playBtn = root.querySelector(".player-play");
  const titleBtn = root.querySelector(".player-title");
  const nameEl = root.querySelector(".player-name");
  const bar = root.querySelector(".player-progress span");

  // The playlist, one row per track
  list.innerHTML = TRACKS.map((t, i) =>
    `<li><button type="button" data-i="${i}">${t.title}</button></li>`).join("");

  let index = START;                               // every visit starts here
  let music = null;                                // created on first play

  function show() {
    const t = TRACKS[index];
    nameEl.textContent = t.title;
    titleBtn.title = t.title;
    list.querySelectorAll("button").forEach((b) =>
      b.toggleAttribute("aria-current", Number(b.dataset.i) === index));
  }

  function setPlaying(on) {
    root.classList.toggle("playing", on);
    playBtn.innerHTML = on ? ICONS.pause : ICONS.play;
    playBtn.setAttribute("aria-label", on ? "Pause" : "Play");
  }

  function ensure() {
    if (music) return music;
    music = new Audio();
    music.preload = "none";
    music.volume = VOLUME;
    music.addEventListener("ended", () => go(index + 1));
    music.addEventListener("play", () => setPlaying(true));
    music.addEventListener("pause", () => { setPlaying(false); root.classList.remove("loading"); });
    music.addEventListener("waiting", () => root.classList.add("loading"));
    music.addEventListener("playing", () => root.classList.remove("loading"));
    music.addEventListener("timeupdate", () => {
      const d = music.duration || TRACKS[index].seconds;
      bar.style.transform = `scaleX(${d ? music.currentTime / d : 0})`;
    });
    music.addEventListener("error", () => {      // a track that won't load: skip it
      root.classList.remove("loading");
      if (!music.paused || root.classList.contains("playing")) go(index + 1);
    });
    return music;
  }

  function go(n, play = true) {
    index = (n + TRACKS.length) % TRACKS.length;
    show();
    bar.style.transform = "scaleX(0)";
    const m = ensure();
    m.src = TRACKS[index].src;
    if (play) m.play().catch(() => setPlaying(false));
  }

  function toggle() {
    const m = ensure();
    if (!m.src) { go(index); return; }
    if (m.paused) m.play().catch(() => setPlaying(false));
    else m.pause();
  }

  function openList(open) {
    list.hidden = !open;
    titleBtn.setAttribute("aria-expanded", String(open));
    if (open) list.querySelector("[aria-current]")?.scrollIntoView({ block: "center" });
  }

  root.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    // A mouse click shouldn't leave the button focused, or the spacebar would
    // press it again instead of playing/pausing. (Keyboard users keep focus.)
    if (e.detail > 0) btn.blur();
    if (btn.dataset.i) { go(Number(btn.dataset.i)); openList(false); return; }
    if (btn === titleBtn) { openList(list.hidden); return; }
    if (btn.dataset.act === "play") toggle();
  });

  // Close the playlist on Escape or a click elsewhere
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !list.hidden) { openList(false); titleBtn.focus(); }
  });

  // Spacebar plays and pauses, unless something else on the page wants the
  // key: a focused button or link (Space presses it), a text field, or a
  // video's own controls.
  document.addEventListener("keydown", (e) => {
    if (e.code !== "Space" || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.closest?.("button, a, input, textarea, select, video, audio, [contenteditable]")) return;
    e.preventDefault();                            // don't scroll the page
    toggle();
  });
  document.addEventListener("pointerdown", (e) => {
    if (!list.hidden && !root.contains(e.target)) openList(false);
  });

  // The first click anywhere starts the music, once. A first click on the
  // player itself is left to the player (so play doesn't immediately pause).
  // pointerup, not click: iPhone Safari sends no click for a tap on the canvas.
  let firstClickDone = false;
  addEventListener("pointerup", (e) => {
    if (firstClickDone || !e.isPrimary) return;
    firstClickDone = true;
    if (root.contains(e.target) || music) return;  // the player, or already started
    go(index);
    fadeIn(music, 2000);                             // arrive softly, not at full volume
  });

  show();
}
