// The Conan video on About: a quiet card under the photos. Nothing loads until a press; then the player
// replaces the button and plays muted (a press is the visitor's own, so autoplay is allowed).
// The video's own title on YouTube, and where it lives
const TEXT = { playerTitle: "Conan’s Full Q&A At The Oxford Union" };
const VIDEO = { id: "nMouIB-L8Nc", url: "https://www.youtube.com/watch?v=nMouIB-L8Nc" };

export function buildAboutVideo() {
  const box = document.createElement("div");
  box.className = "about-video";
  const b = document.createElement("button");
  b.type = "button";
  b.className = "about-video-play";
  b.setAttribute("aria-label", TEXT.playerTitle);
  b.title = TEXT.playerTitle;
  b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg>';
  b.addEventListener("click", () => {
    const f = document.createElement("iframe");
    f.title = TEXT.playerTitle;
    f.allow = "autoplay; encrypted-media; fullscreen";
    f.allowFullscreen = true;
    f.src = `https://www.youtube.com/embed/${VIDEO.id}?autoplay=1&mute=1&playsinline=1`;
    b.replaceWith(f);
  });
  box.append(b);
  return box;
}
