// Music button, top-right (index.html #music). The first press adds a tucked-away
// YouTube embed (video rHKCWKZA6RI, mix RDrHKCWKZA6RI) that starts playing; later
// presses pause and resume it through the embed's postMessage commands. The page
// is one document, so the music keeps playing between sections. Separate from the
// look picker (js/looks.js).
const btn = document.getElementById("music");
if (btn) {
  let frame = null;
  let playing = false;
  const send = (func) => frame.contentWindow.postMessage(JSON.stringify({ event: "command", func, args: "" }), "https://www.youtube.com");
  const paint = () => {
    btn.setAttribute("aria-pressed", String(playing));
    btn.setAttribute("aria-label", playing ? "Pause the music" : "Play music in the background");
  };
  btn.addEventListener("click", () => {
    if (!frame) {
      frame = document.createElement("iframe");
      frame.className = "music-embed";
      frame.title = "Background music (YouTube)";
      frame.allow = "autoplay; encrypted-media";
      frame.src = "https://www.youtube.com/embed/rHKCWKZA6RI?list=RDrHKCWKZA6RI&autoplay=1&enablejsapi=1&playsinline=1";
      document.body.appendChild(frame);
      playing = true;
    } else {
      playing = !playing;
      send(playing ? "playVideo" : "pauseVideo");
    }
    paint();
  });
  paint();
}
