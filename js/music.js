// Music button, top-right (index.html #music, #music-pick, #music-list). The note
// plays or pauses a tucked-away YouTube embed; the small arrow beside it opens a
// text list to choose from. The first song always plays first; when a song ends
// a random one from the list follows. To add a song, add a line to SONGS (an
// optional start is in seconds). Titles are YouTube's own.
// The page is one document, so the music keeps playing between sections.
// Separate from the look picker (js/looks.js).
const SONGS = [
  { id: "rHKCWKZA6RI", title: "Những Bản Piano Cover Cảm Xúc Nhất Của An Coong || An Coong 2023" },
  { id: "Bw-5Lka7gPE", start: 79, title: "Mob Psycho 100 Opening | 99" },
  { id: "HegSBovl24I", title: "利比《跳楼机》(官方歌词MV)｜LBI - Jumping Machine (Official Lyric Video)" },
  { id: "6glHD1iMR_w", title: "Frieren: Beyond Journey's End - Soundtrack Medley [Piano] / Evan Call" },
  { id: "WPDpgSBEWaI", title: "Royal & the Serpent - “Wasteland” (from Arcane Season 2) [Official Music Video]" },
  { id: "8sekyV_o2pM", title: "Marcus King - “Sucker” (from Arcane Season 2) [Official Visualizer]" },
  { id: "rmhhlHMsCf4", title: "菲道尔 Firdhaus - 友谊长存 Eternal Friendship (Official Music Video)" },
  { id: "5yb2N3pnztU", title: "TVアニメ『呪術廻戦』第2期「渋谷事変」ノンクレジットOPムービー／OPテーマ：King Gnu「SPECIALZ」｜毎週木曜夜11時56分～MBS/TBS系列全国28局にて放送中!!" },
  { id: "ZRtdQ81jPUQ", title: "YOASOBI「アイドル」 Official Music Video" },
  { id: "NaHUz4-G4x0", title: "livingroom" },
  { id: "Rxc7u9p0VAU", title: "Just the Two of Us" },
  { id: "iYhUtZWsCQg", title: "Chopin: Piano Concerto No. 1 in E minor, Op. 11 (Live) - Hayato Sumino" },
  { id: "dFlDRhvM4L0", title: "『チェンソーマン』ノンクレジットオープニング / CHAINSAW MAN  Opening│米津玄師 「KICK BACK」" },
  { id: "Kn6ZDpLBUi4", title: "memories of summer" },
  { id: "YO-rXgQKlF8", title: "【Ado】風のゆくえ（ウタ from ONE PIECE FILM RED）" },
  { id: "b3GCfyNKeLs", title: "【Ado】世界のつづき（ウタ from ONE PIECE FILM RED）" },
  { id: "dDQaAcu8fio", title: "Cian Ducrot - All For You (Official Video)" },
  { id: "KsGLmrR0BVs", title: "Yunchan Lim 임윤찬 – LISZT 12 Transcendental Etudes – Semifinal Round Recital–2022 Cliburn Competition" },
  { id: "-pHfPJGatgE", title: "Sparkle | Your Name AMV" },
  { id: "Y1gYc1F-BeA", title: "Elton John - Your Song (Lyrics)" },
  { id: "XruowTM5Uyg", title: "Venti Chinese VA (喵☆酱) - Patchwork Staccato (ツギハギスタッカート) (Tsugihagi Staccato) Lyrics KAN/ROM/ENG" },
  { id: "sOiMD45QGLs", title: "【Ado】ギラギラ" },
  { id: "W8Si0g20h_Q", title: "Made in Abyss OST - Tomorrow (メイドインアビス OST)" },
  { id: "V8Xh5ErjIyM", title: "Lady Brown" },
  { id: "N-TKOh0zsvU", title: "The Girl From Ipanema" },
  { id: "Y4HWvsGs0rY", title: "Nujabes - Luv(sic) feat.Shing02 [Official Audio]" },
  { id: "V0XUd8f2pz8", title: "任然 - 飛鳥和蟬【動態歌詞】「你驕傲的飛遠 我棲息的夏天」♪" },
  { id: "YAXTn0E-Zgo", title: "Grand Escape | A Weathering With You AMV" },
  { id: "4A_fzZTpl8Q", title: "Christian Li, Timothy Young - Li Zili: Fisherman's Harvest Song (Pt. 1)" },
  { id: "m-CHbKe88-8", title: "[Melodica × Grand Piano] Kiki's Delivery Service - 海の見える街 (A Town With An Ocean View) - Joe Hisaishi" },
  { id: "XSBVCM4MAn0", title: "[Piano × ??] Stay home sessions #playwithcateen" },
  { id: "w15J-JFjfgg", title: "Richard Wagner : Romance from Albumblatt, wwv 94. Played by Chloe Chua (Age 13)." },
  { id: "ysaQwGM1zqo", title: "Chloe Chua – Vivaldi Concerto No. 10 for Four Violins, RV 580" },
  { id: "GsLsBs4oW30", title: "TK from 凛として時雨 - unravel / THE FIRST TAKE" },
  { id: "NAuZM8hgq_I", title: "Christian Li, Timothy Young - Bazzini: La ronde des Lutins" },
  { id: "z1-6uPSOEf4", title: "[Melodica × Grand Piano]  Howl's Moving Castle - Merry Go Round of Life  (Joe Hisaishi)" },
  { id: "1yFh3e-FZoQ", title: "evisbeats - ライヤーライヤー" },
  { id: "ZFvx32SjAtE", title: "Liebesleid (Love's Sorrow) - Kreisler (arr. Rachmaninoff)" },
  { id: "pRlHKQXjzZY", title: "Chopin - Etude Op. 25 No. 12 (Ocean)" },
  { id: "koPbc8F7u1s", title: "Chopin – Etude Op.25 No.5 “Wrong Note”" },
  { id: "J0w0t4Qn6LY", title: "Sibelius : Concerto pour violon (Hilary Hahn)" },
  { id: "_tJM74eZy04", title: "Honeymoon Avenue" },
  { id: "QNBO7wIU3yI", title: "Chove Chuva" },
  { id: "qKK-GVTxqow", title: "Bauklötze" },
  { id: "z1_6EnZoSro", title: "Chloe Chua and Kevin Loh | Astor Piazzolla | Café 1930 from \"Histoire du Tango\"" },
  { id: "InKk1aowFZ4", title: "Tiffany Poon (2018) - Liszt Liebestraum No.3" },
  { id: "algM0c_u99k", title: "Chopin, Waltz in A minor, B 150, Op. Posth" },
  { id: "SX_ViT4Ra7k", title: "米津玄師  Kenshi Yonezu  - Lemon" },
  { id: "pYEjp_YOhqg", title: "Knight Ali - Honey Love" },
  { id: "X_AWZfj4CFE", title: "Made in Abyss OST - Relaxing Anime Music" },
  { id: "3SDBTVcBUVs", title: "My Hero Academia OST - You Say Run + Jet Set Run (You Say Run v2)" },
  { id: "ybfWYpYhTQQ", title: "盧廣仲 Crowd Lu【魚仔 He-R】Official Music Video （花甲男孩轉大人主題曲）" },
  { id: "3B1PNjE04y0", title: "Welcome to the NHK OST: 05 - Today... the Sunset Guy" },
  { id: "Z85lxckrtzg", title: "Thriller" },
  { id: "6GK1DibRCD0", title: "Yojouhan Shinwa Taikei - \"Watashi\" no Theme (Piano Ver.)" },
  { id: "qVdLInaYaBA", title: "アイネクライネ-Acoustic Arrange-／まふまふ【歌ってみた】" },
  { id: "8nt7L3_eVVs", title: "Valkyrie Ha (Galactic Imperial Army War Song)" },
  { id: "_sQSXwdtxlY", title: "【我的少女時代 Our Times】Movie Theme Song - 田馥甄 Hebe Tien《小幸運 A Little Happiness》Official MV" },
  { id: "7ejA6VDP4Ps", title: "Besame Mucho" },
  { id: "zqKoXPHhmsM", title: "周杰倫 Jay Chou【聽見下雨的聲音 Rhythm of the Rain】Official MV" },
  { id: "c5rgwNvlrmo", title: "Your Lie in April Opening" },
  { id: "Bbp9ZaJD_eA", title: "周杰倫 Jay Chou【七里香 Orange Jasmine】-Official Music Video" },
  { id: "miBGaUagOz8", title: "周杰倫 Jay Chou【愛你沒差 Love you, no matter what】Official MV" },
  { id: "PTgdsI65ZEc", title: "Hunter X hunter (2011) Soundtrack  - Ginpatsu no Shounen (Killua's Theme)" },
  { id: "KqjgLbKZ1h0", title: "胡夏 Xia Hu - Those Bygone Years 那些年" },
  { id: "5yYMicbSf98", title: "Nujabes - Aruarian Dance (Homework Edit)" },
  { id: "kp_8jJx3J9k", title: "Samurai Champloo - Mystline" },
  { id: "M-BWXT3UBns", title: "Nujabes - Feather" },
];

const btn = document.getElementById("music");
const pick = document.getElementById("music-pick");
const menu = document.getElementById("music-list");
if (btn && pick && menu) {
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
    menu.querySelectorAll("button").forEach((b, i) => b.setAttribute("aria-current", String(i === current)));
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
  const randomNext = () => {
    let i = current;
    while (SONGS.length > 1 && i === current) i = Math.floor(Math.random() * SONGS.length);
    load(i);
  };
  window.addEventListener("message", (e) => {
    if (e.origin !== "https://www.youtube.com" || !frame || e.source !== frame.contentWindow) return;
    let d;
    try { d = JSON.parse(e.data); } catch { return; }
    const state = d.event === "onStateChange" ? d.info : d.info && d.info.playerState;
    if (state === 0) randomNext();
  });
  SONGS.forEach((s, i) => {
    const li = document.createElement("li");
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = s.title;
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
    if (!frame) load(0);
    else { playing = !playing; post({ event: "command", func: playing ? "playVideo" : "pauseVideo", args: "" }); paint(); }
  });
  paint();
}
