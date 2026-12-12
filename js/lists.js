// ================================================================
// LISTS: links worth keeping, like anniehu.com/lists.
//
// Add a link by adding one line to LINKS. Order doesn't matter: the list is
// always shown oldest first, by `published` (when its creator published it).
//   title       as the creator wrote it
//   by          channel or author
//   url         the link (keep a &t=… start time if you want one)
//   published   "YYYY-MM-DD", or "YYYY-MM" / "YYYY" when only that is known
//   shared      "YYYY-MM-DD", when I shared it on X: only for links whose
//               publish date isn't known (homepages, PDFs, Reddit). The page
//               sorts by it and marks it as a shared date.
//   seconds     a video's length (optional; shown as "12 min")
//   words       an article's word count (optional; shown as an estimated reading
//               time at 238 words a minute). Leave out references and comments.
//   minutes     the reading time its own site gives, when the words can't be counted
//   image       a preview picture (optional; YouTube links get theirs automatically)
//   margin      true = also show it in the thoughts panel (a few picks only)
//
// The full list always has its own page, lists/index.html (Annie's table).
// Where else it appears is LISTS_DRAFT below (?lists=page|thoughts|sphere previews one):
//   "page"     only on its own page, linked from thoughts
//   "thoughts" also in the thoughts panel: just the `margin: true` picks,
//              under a "Lists" link to the page ("Things I like")
//   "sphere"   its own sphere and menu entry, with video thumbnails
// To preview another without editing: add ?lists=thoughts to the address.
// ================================================================

import { DAILY } from "./daily-notes.js";
export { DAILY };

export const LISTS_DRAFT = "thoughts";          // chosen 2026-11-28 (B · Margin)

export const LINKS = [
  { title: "Resentment is needing others to change so you can stay the same", by: "Carmen, Altered",
    url: "https://altered.substack.com/p/resentment", words: 1360, published: "2026-03-14",
    image: "https://substackcdn.com/image/fetch/$s_!V8GP!,w_1200,h_675,c_fill,f_jpg,q_auto:good,fl_progressive:steep,g_auto/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa965ae01-31eb-4d4e-a813-be050fdfe392_622x375.jpeg" },
  { title: "The Value of a Fraud | Mob Psycho 100", by: "Kyle Robes",
    url: "https://www.youtube.com/watch?v=JkyfiQmGD2s", published: "2021-05-15", seconds: 728 },
  { title: "Peak Dumbass - A Reflection on Cheetu", by: "Mathwiz",
    url: "https://www.youtube.com/watch?v=YZBMSxcPo6A&t=312s", published: "2020-04-22", seconds: 473 },
  { title: "The Ultimate Motivation in Haikyuu", by: "Aleczandxr",
    url: "https://www.youtube.com/watch?v=_P2QtmF9-bI", published: "2019-07-26", seconds: 696 },
  { title: "【Attack on Titan｜Erwin Smith】Atonement", by: "S.Yushan",
    url: "https://www.youtube.com/watch?v=NngTZr1bZGM", published: "2019-07-24", seconds: 243 },
  { title: "Passing the Torch in Naruto", by: "Mathwiz",
    url: "https://www.youtube.com/watch?v=KLYVrzset8k", published: "2019-04-27", seconds: 604 },
  { title: "Where to Draw the Line | Lining in Animation", by: "Any-mation",
    url: "https://www.youtube.com/watch?v=CIVKpaLFc3w", published: "2018-04-12", seconds: 570 },
  { title: "Isao Takahata | Animating Reality", by: "Any-mation",
    url: "https://www.youtube.com/watch?v=5Ef78Lwd_Ok", published: "2017-12-02", seconds: 841 },
  { title: "12 Years A Slave - The Cinema of Time", by: "The House of Tabula",
    url: "https://www.youtube.com/watch?v=TJoUP1DaZHg", published: "2017-08-17", seconds: 867 },
  { title: "Afternoon Class - Animation Short Film (2014)", by: "Osro",
    url: "https://www.youtube.com/watch?v=CAYDRIbXFAc", published: "2017-07-26", seconds: 230 },
  { title: "Understanding Disaster, Part 4: Yokohama Kaidashi Kikou and the Harmonious Apocalypse", by: "Pause and Select",
    url: "https://www.youtube.com/watch?v=npLVlJTH_mk", published: "2016-12-18", seconds: 1192 },
  { title: "Lessons from 2025: Non-Linearity, The Games We Play, Side Questing", by: "Martin Sit",
    url: "https://martinsit.ca/writing/lessons-from-2025", words: 5136, published: "2025-12-31" },
  { title: "Gradient Descent as an Approach to Life", by: "Annie Grace Hu",
    url: "https://anniehu.com/writing/life/gradient-descent-life", words: 828, published: "2026-07" },
  { title: "When does generative AI qualify for fair use?", by: "Suchir Balaji", kind: "learning",
    url: "https://suchir.net/fair_use.html", words: 2685, published: "2024-10-23" },
  { title: "Neural Networks and Deep Learning", by: "Michael Nielsen", kind: "learning",
    url: "https://neuralnetworksanddeeplearning.com/", published: "2015" },
  // From my posts (Google Docs, removed videos and dead sites left out)
  { title: "Triton Flash Attention Kernel Walkthrough: The Forward Pass", by: "Nathan Chen",
    url: "https://nathanchen.me/public/Triton-Flash-Attention-Kernel-Walkthrough.html", words: 2698, published: "2026-09-25" },
  { title: "CS 61A: Structure and Interpretation of Computer Programs", by: "UC Berkeley",
    url: "https://cs61a.org/fa26/", published: "2026-08" },
  { title: "Nat Friedman", by: "nat.org",
    url: "https://nat.org/", published: "2026-11-23" },
  { title: "CS Self-Learning Guide", by: "csdiy.wiki",
    url: "https://csdiy.wiki/en/", published: "2024-06-05" },
  { title: "Proofs from THE BOOK (Fourth Edition)", by: "Martin Aigner and Günter M. Ziegler",
    url: "https://dl.icdst.org/pdfs/files4/0416301a6c3d89a7e392484768bb82e7.pdf", published: "2010" },
  { title: "On the Tradeoffs of SSMs and Transformers | Goomba Lab", by: "Albert Gu, Goomba Lab",
    url: "https://goombalab.github.io/blog/2025/tradeoffs/", words: 4579, published: "2025-07-08" },
  { title: "Competitive Programming Problemset", by: "Quant Memo",
    url: "https://quantmemo.com/sheets/cp-ladder", published: "2026-05-30" },
  { title: "21-295: Putnam Seminar (2026)", by: "Po-Shen Loh, Carnegie Mellon",
    url: "https://www.math.cmu.edu/~ploh/2026-putnam.shtml", published: "2026-09-06" },
  { title: "Writing", by: "Brian Hamilton",
    url: "https://bdhamilton.com/writing/", published: "2022-09-22" },
  { title: "Two new essays on ignorance and moral reasoning (Haidt)", by: "Brian Hamilton",
    url: "https://bdhamilton.com/blog/2025/12/new-essays-on-ignorance/haidt.pdf", words: 10596, published: "2025-12-02" },
  { title: "Interview with Thomas A. Tombrello", by: "Caltech Oral Histories",
    url: "https://digital.archives.caltech.edu/collections/OralHistories/OH_Tombrello_T/OH_Tombrello_T.pdf", words: 102295, published: "2010-12-26" },
  { title: "The 92-Year-Old Mathematician and the Teenage Apprentice", by: "Gregory Barber, The New York Times",
    url: "https://www.nytimes.com/2026/09/06/science/92-year-old-mathematician-apprentice.html", published: "2026-09-06" },
  { title: "introducing an italian poet to kendrick lamar", by: "GUS",
    url: "https://www.youtube.com/watch?v=q5dqCeNEIFU", published: "2026-05-03", seconds: 1447 },
  { title: "Stanford CS25: Transformers United V6 I On the Tradeoffs of State Space Models and Transformers", by: "Stanford Online",
    url: "https://www.youtube.com/watch?v=OyimE74UMF8", published: "2026-04-27", seconds: 4627 },
  { title: "What is inference engineering? Deepdive", by: "Gergely Orosz",
    url: "https://newsletter.pragmaticengineer.com/p/what-is-inference-engineering", words: 7543, published: "2026-03-31" },
  { title: "I Don’t Know How To Talk About Naruto", by: "Aleczandxr",
    url: "https://www.youtube.com/watch?v=I1coPARpOKo", published: "2026-01-30", seconds: 494 },
  { title: "Pastor Jason Min - \"A Beautiful God\" 7/18 Evening Sermon (2025 CCC Family Retreat)", by: "Christ Central Church",
    url: "https://www.youtube.com/watch?v=uRwji4TAiJk", published: "2025-07-20", seconds: 2760 },
  { title: "Dynamic Chunking for End-to-End Hierarchical Sequence Modeling", by: "Hwang, Wang and Gu",
    url: "https://arxiv.org/pdf/2507.07955", words: 11746, published: "2025-07-10" },
  { title: "Akihabara: Death and Rebirth", by: "Pause and Select",
    url: "https://www.youtube.com/watch?v=o4y_j329Y_Y", published: "2025-06-08", seconds: 3242 },
  { title: "浮生一戏-WOLO | Animated Short Film | MV", by: "Sheya Chen",
    url: "https://www.youtube.com/watch?v=8IXrYCNVtEI", published: "2025-05-20", seconds: 180 },
  { title: "Morena Prudo: Hunter x Hunter’s Poisonous Progeny", by: "Aleczandxr",
    url: "https://www.youtube.com/watch?v=jJpkKzcc6wU&t=5s", published: "2025-03-22", seconds: 733 },
  { title: "Adolescence's Owen Cooper and Erin Doherty Break Down The Therapy Episode | (One) Shot By Shot", by: "Still Watching Netflix",
    url: "https://www.youtube.com/watch?v=F7BRIlYFpPY", published: "2025-03-18", seconds: 435 },
  { title: "利比《跳楼机》(官方歌词MV)｜LBI - Jumping Machine (Official Lyric Video)", by: "Sony Music China索尼音樂中國",
    url: "https://www.youtube.com/watch?v=HegSBovl24I", published: "2025-03-03", seconds: 202 },
  { title: "Orb: On the Movements of the Earth Episode 19 Review", by: "Anime Rants",
    url: "https://animerants.net/2025/02/07/orb-on-the-movements-of-the-earth-episode-19-review-jolenta-is-just-too-cool/", words: 1040, published: "2025-02-07" },
  { title: "\"Appearance Don't Matter At All\"-Gabimaru The Hollow  #anime  #thoughts #motivation #gabimaru", by: "isekai ",
    url: "https://www.youtube.com/watch?v=NCGGZ-2j43Q", published: "2025-01-17", seconds: 60 },
  { title: "Eenie Meenie -「AMV」- Anime MV || MEP", by: "Anime MV Sensei",
    url: "https://www.youtube.com/watch?v=1BlwmsfrnnE", published: "2025-01-01", seconds: 208 },
  { title: "Shimono and Matsuoka share hilarious behind the scenes stories (I was there :P)", by: "Yalu Subs",
    url: "https://www.youtube.com/watch?v=gmjd8T957Ek", published: "2025-01-01", seconds: 986 },
  { title: "Frieren: Beyond Journey's End - Soundtrack Medley [Piano] / Evan Call", by: "Animenz Piano Sheets",
    url: "https://www.youtube.com/watch?v=6glHD1iMR_w", published: "2024-12-31", seconds: 756 },
  { title: "Royal & the Serpent - “Wasteland” (from Arcane Season 2) [Official Music Video]", by: "Riot Games Music",
    url: "https://www.youtube.com/watch?v=WPDpgSBEWaI", published: "2024-11-29", seconds: 166 },
  { title: "Sword Art Online Timeline", by: "Sword Art Online Wiki",
    url: "https://swordartonline.fandom.com/wiki/Sword_Art_Online_Timeline", shared: "2024-11-27" },
  { title: "Marcus King - “Sucker” (from Arcane Season 2) [Official Visualizer]", by: "Riot Games Music",
    url: "https://www.youtube.com/watch?v=8sekyV_o2pM", published: "2024-11-07", seconds: 224 },
  { title: "ELI5: FlashAttention", by: "Aleksa Gordić",
    url: "https://gordicaleksa.medium.com/eli5-flash-attention-5c44017022ad", published: "2024-11-01" },
  { title: "드디어 초등학생들 앞에 등판한 TXT | Deja Vu, 내일에서 기다릴게 | 오디지 방송반", by: "odg",
    url: "https://www.youtube.com/watch?v=ja7e3LSFy24", published: "2024-04-19", seconds: 674 },
  { title: "같은 일을 하는 20대와 30대의 고민 (이승윤&한로로)", by: "film94",
    url: "https://www.youtube.com/watch?v=VWAUcTzqV5k", published: "2024-04-19", seconds: 1216 },
  { title: "菲道尔 Firdhaus - 友谊长存 Eternal Friendship (Official Music Video)", by: "菲道尔 Firdhaus",
    url: "https://www.youtube.com/watch?v=rmhhlHMsCf4", published: "2024-04-12", seconds: 370 },
  { title: "The Isekai That Finally Understood The Assignment", by: "karu",
    url: "https://www.youtube.com/watch?v=dksDjP4FnSk", published: "2024-02-24", seconds: 523 },
  { title: "Scaling ChatGPT: Five Real-World Engineering Challenges", by: "Gergely Orosz",
    url: "https://newsletter.pragmaticengineer.com/p/scaling-chatgpt?ref=blog.pragmaticengineer.com", words: 4656, published: "2024-02-20" },
  { title: "Killua's Theme Plays for the First Time | Hunter X Hunter", by: "Crunchyroll",
    url: "https://www.youtube.com/watch?v=RuG4WpKUT7Q", published: "2024-02-13", seconds: 135 },
  { title: "Mahito - The Paradox of Humanity (Jujutsu Kaisen)", by: "Aleczandxr",
    url: "https://www.youtube.com/watch?v=PbFV6hkjwm8", published: "2024-01-26", seconds: 904 },
  { title: "Ping Pong the Animation: Smile vs. Coach (Koizumi)", by: "simplerealistic",
    url: "https://www.youtube.com/watch?v=q-f8fBo_jLs", published: "2024-01-18", seconds: 81 },
  { title: "\"Himmel was a Real Hero\"", by: "DeusExMakina",
    url: "https://www.youtube.com/watch?v=jbz0lfuAPpM", published: "2023-11-26", seconds: 115 },
  { title: "When An Anime Is Made to Be Generic On Purpose", by: "OniMaru",
    url: "https://www.youtube.com/watch?v=u0u8q0siMkk", published: "2023-11-08", seconds: 488 },
  { title: "TVアニメ『呪術廻戦』第2期「渋谷事変」ノンクレジットOPムービー／OPテーマ：King Gnu「SPECIALZ」｜毎週木曜夜11時56分～MBS/TBS系列全国28局にて放送中!!", by: "TOHO animation チャンネル",
    url: "https://www.youtube.com/watch?v=5yb2N3pnztU", published: "2023-08-31", seconds: 90 },
  { title: "Suguru Geto's Reason to Kill (Jujutsu Kaisen)", by: "Aleczandxr",
    url: "https://www.youtube.com/watch?v=C8CJ_WyCS60", published: "2023-08-26", seconds: 852 },
  { title: "[ENG SUB] Kobayashi Yusuke Live Voice-Acts 6 Different Scenarios!", by: "Saikouh Translations",
    url: "https://www.youtube.com/watch?v=hD46crjNCho", published: "2023-07-29", seconds: 533 },
  { title: "Smol Kaguya Emotional and Funny Scenes | Kaguya-sama: Love Is War The First Kiss That Never Ends", by: "AnimeSceneCuts",
    url: "https://www.youtube.com/watch?v=bGDiEiXeNp4", published: "2023-04-26", seconds: 130 },
  { title: "학교 점심방송에 가수가 라이브를 한다면 (feat. 죠지) | 바라봐줘요, Boat, 어쩌면, 좋아해.., let's go picnic, 오래오래, 어깨동무 | 오디지 방송반", by: "odg",
    url: "https://www.youtube.com/watch?v=s8XcBwL_VTw", published: "2023-04-20", seconds: 1034 },
  { title: "YOASOBI「アイドル」 Official Music Video", by: "YOASOBI",
    url: "https://www.youtube.com/watch?v=ZRtdQ81jPUQ", published: "2023-04-12", seconds: 226 },
  { title: "The Agony of Chrollo Lucilfer - A Comprehensive Analysis | Hunter x Hunter", by: "Aleczandxr",
    url: "https://www.youtube.com/watch?v=_Q1GKM6ufH4", published: "2023-04-07", seconds: 2053 },
  { title: "Leonardo's technique", by: "ARTEnet",
    url: "https://www.youtube.com/watch?v=XqnBtquoBbw", published: "2022-12-23", seconds: 886 },
  { title: "livingroom", by: "kensuke ushio - Topic",
    url: "https://www.youtube.com/watch?v=NaHUz4-G4x0", published: "2022-11-22", seconds: 163 },
  { title: "Just the Two of Us", by: "Recipher",
    url: "https://www.youtube.com/watch?v=Rxc7u9p0VAU", published: "2022-11-21", seconds: 237 },
  { title: "Chopin: Piano Concerto No. 1 in E minor, Op. 11 (Live) - Hayato Sumino", by: "Cateen かてぃん",
    url: "https://www.youtube.com/watch?v=iYhUtZWsCQg", published: "2022-10-17", seconds: 2503 },
  { title: "『チェンソーマン』ノンクレジットオープニング / CHAINSAW MAN  Opening│米津玄師 「KICK BACK」", by: "MAPPA CHANNEL",
    url: "https://www.youtube.com/watch?v=dFlDRhvM4L0", published: "2022-10-11", seconds: 90 },
  { title: "[Eng Sub] Sugita Tomokazu about aspiring voice actors and taking pride in your job", by: "Kaiki Subs",
    url: "https://www.youtube.com/watch?v=68Zj1HLGx40", published: "2022-09-17", seconds: 238 },
  { title: "memories of summer", by: "thermosento",
    url: "https://www.youtube.com/watch?v=Kn6ZDpLBUi4", published: "2022-08-25", seconds: 1667 },
  { title: "【Ado】風のゆくえ（ウタ from ONE PIECE FILM RED）", by: "Ado",
    url: "https://www.youtube.com/watch?v=YO-rXgQKlF8", published: "2022-08-24", seconds: 287 },
  { title: "Uchida Maaya brags to Yuuma", by: "Taso Subs",
    url: "https://www.youtube.com/watch?v=QDVQa5Vpgec", published: "2022-08-20", seconds: 91 },
  { title: "[ENG SUB] Tomori Kusunoki talks about getting the role of Makima in Chainsaw Man [8.15.2022]", by: "Xinちゃん",
    url: "https://www.youtube.com/watch?v=POL3oKC_TUw", published: "2022-08-15", seconds: 261 },
  { title: "【Ado】世界のつづき（ウタ from ONE PIECE FILM RED）", by: "Ado",
    url: "https://www.youtube.com/watch?v=b3GCfyNKeLs", published: "2022-08-10", seconds: 295 },
  { title: "a gift for mom's birthday", by: "ice1cube",
    url: "https://www.youtube.com/watch?v=WcWRs1TLwiQ", published: "2022-07-26", seconds: 216 },
  { title: "Cian Ducrot - All For You (Official Video)", by: "CianDucrotVEVO",
    url: "https://www.youtube.com/watch?v=dDQaAcu8fio", published: "2022-07-13", seconds: 223 },
  { title: "Matsuoka Yoshitsugu Attempts Kendama Guinness World Record [Eng Sub]", by: "Aruma Subs",
    url: "https://www.youtube.com/watch?v=GliFcESNSbE", published: "2022-06-30", seconds: 224 },
  { title: "Yunchan Lim 임윤찬 – LISZT 12 Transcendental Etudes – Semifinal Round Recital–2022 Cliburn Competition", by: "The Cliburn",
    url: "https://www.youtube.com/watch?v=KsGLmrR0BVs", published: "2022-06-10", seconds: 4049 },
  { title: "I Don't Understand! | When Supernatural Battles Became Commonplace", by: "Crunchyroll",
    url: "https://www.youtube.com/watch?v=iNPK6DzQCzY", published: "2022-03-21", seconds: 174 },
  { title: "Matsuoka Yoshitsugu Turns Into A Gyaru [Eng Sub]", by: "Aruma Subs",
    url: "https://www.youtube.com/watch?v=X3RCerbETsI", published: "2022-01-30", seconds: 70 },
  { title: "Chitoge X Raku AMV [Surf Mesa - ily]", by: "Tsurreal",
    url: "https://www.youtube.com/watch?v=W5IUS7LZ7iU", published: "2021-11-13", seconds: 34 },
  { title: "Sparkle | Your Name AMV", by: "Tranquility",
    url: "https://www.youtube.com/watch?v=-pHfPJGatgE", published: "2021-11-06", seconds: 410 },
  { title: "The Heart of Chainsaw Man", by: "Kyle Robes",
    url: "https://www.youtube.com/watch?v=gxMB3eS0XDs", published: "2021-09-25", seconds: 2136 },
  { title: "Growing Old with the Web (Philip Gee)", by: "Henry Zhu",
    url: "https://hopeinsource.com/growing-old/", words: 12263, published: "2019-05-31" },
  { title: "Life After Digital Death (Philip Gee)", by: "Henry Zhu",
    url: "https://hopeinsource.com/digital-death/", words: 7383, published: "2020-09-23" },
  { title: "Unlisting Yourself (Philip Gee)", by: "Henry Zhu",
    url: "https://hopeinsource.com/unlisting/", words: 10687, published: "2020-09-16" },
  { title: "Python Tutor: Visualize Code Execution", by: "Python Tutor",
    url: "https://pythontutor.com/", published: "2026-01-10" },
  { title: "Explaining Objectivity & Subjectivity", by: "Hiding in Private",
    url: "https://www.youtube.com/watch?v=uQtyE9AGFM8", published: "2021-08-28", seconds: 1770 },
  { title: "Elton John - Your Song (Lyrics)", by: "Young Pilgrim Music",
    url: "https://www.youtube.com/watch?v=Y1gYc1F-BeA", published: "2021-08-23", seconds: 244 },
  { title: "Strangers Never Again | Chapter 3", by: "Wong Fu Productions",
    url: "https://www.youtube.com/watch?v=GKdBjqc5d2E", published: "2021-08-22", seconds: 1357 },
  { title: "3Blue1Brown (4.11M subscribers on YouTube) Grant Sanderson", by: "Grace Gong",
    url: "https://www.youtube.com/watch?v=b7R23gsaIYQ&t=1453s", published: "2021-07-28", seconds: 3871 },
  { title: "it's mom's birthday and i'm so happy", by: "ice1cube",
    url: "https://www.youtube.com/watch?v=3Ugdq68vAME", published: "2021-07-25", seconds: 363 },
  { title: "Origami Design Secrets", by: "Robert J. Lang",
    url: "https://www.goodreads.com/book/show/136219.Origami_Design_Secrets", published: "2003" },
  { title: "Origami Design Class", by: "The Plant Psychologist",
    url: "https://www.youtube.com/playlist?list=PL6CCJHQcukwXKpuGuBkVaVx4WgItD4WO9", published: "2020-12-10" },
  { title: "Brian Chan, Maker of Anything", by: "Brian Chan",
    url: "https://web.mit.edu/chosetec/www/", published: "2013-10-15" },
  { title: "Brian Chan, Origami Master (EG4)", by: "EG",
    url: "https://vimeo.com/86752455", published: "2014-02-14" },
  { title: "Judea Pearl", by: "UCLA",
    url: "https://bayes.cs.ucla.edu/jp_home.html", published: "2023-04-12" },
  { title: "Tia Gong", by: "tianweigong.github.io",
    url: "https://tianweigong.github.io/personal.html", published: "2020" },
  { title: "Causality in Cognition Lab", by: "Causality in Cognition Lab",
    url: "https://cicl.stanford.edu/", published: "2026-11-15" },
  { title: "James Somers", by: "jsomers.net",
    url: "https://jsomers.net/", published: "2026-06-22" },
  { title: "Explorable Explanations", by: "explorabl.es",
    url: "https://explorabl.es/all/", published: "2026-05-16" },
  { title: "Zoetic (Short Film)", by: "Wong Fu Productions",
    url: "https://www.youtube.com/watch?v=xzAkwPT-JU0", published: "2021-07-01", seconds: 1260 },
  { title: "Zoetic | Extended Interview", by: "More Wong Fu",
    url: "https://www.youtube.com/watch?v=_FuIAYIe4Uk", published: "2021-07-01", seconds: 1068 },
  { title: "Matsuoka Yoshitsugu voicing thugs~", by: "AniFraze",
    url: "https://www.youtube.com/watch?v=Pc_fOSR1jxs", published: "2021-06-26", seconds: 157 },
  { title: "Classical Pianist Analyzes TIFFANY POON'S LOVE'S SORROW (LIEBESLEID)", by: "WattKeys",
    url: "https://www.youtube.com/watch?v=wSHmtRKph-E", published: "2021-06-01", seconds: 954 },
  { title: "The Sad Truth of Being A Manga Artist", by: "Anime Culture Corner",
    url: "https://www.youtube.com/watch?v=cC6zxh4MFBI", published: "2021-05-27", seconds: 628 },
  { title: "Fire Force Sound Design", by: "Drew Malou",
    url: "https://www.youtube.com/watch?v=AlqamsHJQd4", published: "2021-05-19", seconds: 278 },
  { title: "[ENG] Matsuoka Yoshitsugu pissed off as hell and the SAO cast trying to calm him down", by: "Poyo's Subs",
    url: "https://www.youtube.com/watch?v=57ztmpJoRwk&t=275s", published: "2021-05-03", seconds: 500 },
  { title: "Blue Period - The Dichotomy between Talent and Hard Work", by: "lines in motion",
    url: "https://www.youtube.com/watch?v=afGn-JPmimE", published: "2021-04-30", seconds: 1003 },
  { title: "Shimono, Okamoto, Kaji and Terashima lose a game and have to say confession lines | Storm Lover 2015", by: "Yalu Subs",
    url: "https://www.youtube.com/watch?v=4BkmkDjz3iE", published: "2021-04-25", seconds: 1764 },
  { title: "I think pestering people with \"WHEN IS **** COMING?\" is not cool (unedited ramble) (serious tone)", by: "Humany",
    url: "https://www.youtube.com/watch?v=yHvv7R0o6CQ", published: "2021-03-16", seconds: 1725 },
  { title: "i watched my little brother get beat up and did nothing", by: "ice1cube",
    url: "https://www.youtube.com/watch?v=n9mix1U-k9o", published: "2021-03-14", seconds: 597 },
  { title: "The Isekai That Was Too Realistic", by: "Scamboli Reviews",
    url: "https://www.youtube.com/watch?v=V6YIWtLBMBE", published: "2021-03-10", seconds: 377 },
  { title: "Minari | The Beautiful Tragedy", by: "Spikima Movies",
    url: "https://www.youtube.com/watch?v=TwHVtrOeBxE", published: "2021-03-03", seconds: 677 },
  { title: "4 Things I WISH I Knew Before COLLEGE! (Brutal Honesty From A Weeb  😉)", by: "Josh Chen",
    url: "https://www.youtube.com/watch?v=SMyEphrhzIs", published: "2021-03-03", seconds: 549 },
  { title: "Ariana Grande - positions / Tina Boo Choreography", by: "1MILLION Dance Studio",
    url: "https://www.youtube.com/watch?v=Bo4eonPfmC0", published: "2021-03-02", seconds: 187 },
  { title: "Venti Chinese VA (喵☆酱) - Patchwork Staccato (ツギハギスタッカート) (Tsugihagi Staccato) Lyrics KAN/ROM/ENG", by: "hitorae",
    url: "https://www.youtube.com/watch?v=XruowTM5Uyg", published: "2021-02-24", seconds: 250 },
  { title: "Nostalgic Footage | Japan 80s HD | Part. II", by: "TRNGL",
    url: "https://www.youtube.com/watch?v=ZZXpzQNrmjA", published: "2021-02-23", seconds: 306 },
  { title: "Commenting vs. making", by: "Karl Yang",
    url: "https://writing.karlyang.net/p/commenting-vs-making", words: 679, published: "2021-02-20" },
  { title: "【Ado】ギラギラ", by: "Ado",
    url: "https://www.youtube.com/watch?v=sOiMD45QGLs", published: "2021-02-14", seconds: 277 },
  { title: "Shawn Mendes, Justin Bieber - Monster / Yoojung Lee Choreography", by: "1MILLION Dance Studio",
    url: "https://www.youtube.com/watch?v=YqNDQq5Ix3E", published: "2021-02-12", seconds: 190 },
  { title: "The Sky Crawlers - Bowling scene", by: "filip cok umek",
    url: "https://www.youtube.com/watch?v=IRQIyvVISe4", published: "2021-02-11", seconds: 147 },
  { title: "Kamiya Hiroshi doting on Kaji Yuki | Noragami Event", by: "Raku Fansubs 2.0",
    url: "https://www.youtube.com/watch?v=AQqiZDSgH3o", published: "2021-01-31", seconds: 381 },
  { title: "Shingo Tamagawa - Three Minutes, Three Years: Making Puparia", by: "Archipel",
    url: "https://www.youtube.com/watch?v=VKsG3E7TLl4&t=1s", published: "2021-01-29", seconds: 1166 },
  { title: "Explaining Evangelion—The Lore of Japan's Most Brilliant Sci-Fi", by: "zachargkna",
    url: "https://www.youtube.com/watch?v=E5gVDDpviKo", published: "2021-01-06", seconds: 1223 },
  { title: "The Doubt of Re:Zero", by: "Kyle Robes",
    url: "https://www.youtube.com/watch?v=UPllPcSd8dE", published: "2021-01-02", seconds: 806 },
  { title: "winter vlog 🪴☕️ : new room decor, playing genshin impact, & shopping !", by: "iwazumin",
    url: "https://www.youtube.com/watch?v=H3iCzhS-X9Q", published: "2021-01-01", seconds: 1219 },
  { title: "2020. how it started, how it's going", by: "Wong Fu Productions",
    url: "https://www.youtube.com/watch?v=rPlQ9u4rr3k", published: "2020-12-31", seconds: 496 },
  { title: "Made in Abyss OST - Tomorrow (メイドインアビス OST)", by: "My Anime Music",
    url: "https://www.youtube.com/watch?v=W8Si0g20h_Q", published: "2020-12-20", seconds: 273 },
  { title: "Lady Brown", by: "Nujabes - Topic",
    url: "https://www.youtube.com/watch?v=V8Xh5ErjIyM", published: "2020-12-16", seconds: 199 },
  { title: "Matsuoka Yoshitsugu Starburst Stream~", by: "AniFraze",
    url: "https://www.youtube.com/watch?v=LgLnFKIo51U", published: "2020-12-03", seconds: 151 },
  { title: "The Girl From Ipanema", by: "Stan Getz - Topic",
    url: "https://www.youtube.com/watch?v=N-TKOh0zsvU", published: "2020-11-12", seconds: 325 },
  { title: "[SUB] 아이패드 에어4🍏+ 애플펜슬 언박싱 | 아이패드 악세사리 | 아이패드 활용법 | 아이패드일상 | iPad Air4 unboxing🎁(feat.Penna keyboard)", by: "달빛주스 Dalbitjuice",
    url: "https://www.youtube.com/watch?v=Fxqy3zYSlgU", published: "2020-11-07", seconds: 613 },
  { title: "한국에서 가장 충격적이었던 사건은? | ODG", by: "odg",
    url: "https://www.youtube.com/watch?v=OJi5Lu2cT2I", published: "2020-11-05", seconds: 371 },
  { title: "Migos - Need It / Yoojung Lee Choreography", by: "1MILLION Dance Studio",
    url: "https://www.youtube.com/watch?v=1RR4emlyG3Q", published: "2020-11-04", seconds: 173 },
  { title: "APARTMENT MAKEOVER + TOUR // moving into my first apartment at 18", by: "linh truong",
    url: "https://www.youtube.com/watch?v=fwZ0ElnMn44", published: "2020-10-31", seconds: 1623 },
  { title: "[VLOG] EP1: A day in the life of foreigner Software Engineer in Tokyo", by: "PURIJIT",
    url: "https://www.youtube.com/watch?v=EXCagTkMNy4", published: "2020-10-29", seconds: 963 },
  { title: "Nujabes - Luv(sic) feat.Shing02 [Official Audio]", by: "Nujabes",
    url: "https://www.youtube.com/watch?v=Y4HWvsGs0rY", published: "2020-10-14", seconds: 280 },
  { title: "The Dance That Changed Animation Forever", by: "Drew Malou",
    url: "https://www.youtube.com/watch?v=sIct5Yzl7gQ", published: "2020-10-04", seconds: 914 },
  { title: "Life After Graduating From UC Berkeley", by: "Christopher J",
    url: "https://www.youtube.com/watch?v=XDVGNoFmxI8", published: "2020-10-03", seconds: 505 },
  { title: "my biggest financial regret.", by: "ice1cube",
    url: "https://www.youtube.com/watch?v=qhRZev7gyXc", published: "2020-09-20", seconds: 904 },
  { title: "Matsuoka Yoshitsugu Compilation ~ Happy Birthday Tsugutsugu", by: "AniFraze",
    url: "https://www.youtube.com/watch?v=TsL6Cx8ozzU", published: "2020-09-16", seconds: 876 },
  { title: "THEY. - Play Fight(with Tinashe) / Yoojung Lee Choreography", by: "1MILLION Dance Studio",
    url: "https://www.youtube.com/watch?v=kX7z9Sj9Am8", published: "2020-09-10", seconds: 159 },
  { title: "CMU Putnam Seminar 9/4 Introduction", by: "LIVE by Po-Shen Loh",
    url: "https://www.youtube.com/watch?v=vGQZjITDft4", published: "2020-09-04", seconds: 4473 },
  { title: "Death in Music | Re:Zero", by: "Kyle Robes",
    url: "https://www.youtube.com/watch?v=-NcJJrvUUBQ", published: "2020-08-15", seconds: 715 },
  { title: "What Kayano Ai looks for in her marriage partner", by: "Aoi Subs",
    url: "https://www.youtube.com/watch?v=fZ1KviKSlvI", published: "2020-08-06", seconds: 181 },
  { title: "Hayao Miyazaki | The Mind of a Master", by: "Any-mation",
    url: "https://www.youtube.com/watch?v=1zi7jIZkS68", published: "2020-07-16", seconds: 1730 },
  { title: "任然 - 飛鳥和蟬【動態歌詞】「你驕傲的飛遠 我棲息的夏天」♪", by: "Angelic Music World",
    url: "https://www.youtube.com/watch?v=V0XUd8f2pz8", published: "2020-07-03", seconds: 297 },
  { title: "Ryoji Kaji and the Struggles of Honesty (Neon Genesis Evangelion)", by: "Aleczandxr",
    url: "https://www.youtube.com/watch?v=rHGAM55ibto", published: "2020-07-03", seconds: 837 },
  { title: "The Loneliness of Re:Zero", by: "Kyle Robes",
    url: "https://www.youtube.com/watch?v=5L1sJ99jklc", published: "2020-06-20", seconds: 622 },
  { title: "Hard Worldbuilding vs. Soft Worldbuilding | A Study of Studio Ghibli", by: "Hello Future Me",
    url: "https://www.youtube.com/watch?v=gcyrrTud3x4", published: "2020-06-13", seconds: 1076 },
  { title: "Grand Escape | A Weathering With You AMV", by: "Tranquility",
    url: "https://www.youtube.com/watch?v=YAXTn0E-Zgo", published: "2020-06-07", seconds: 333 },
  { title: "Matsuoka Yoshitsugu & Kayano Ai blindfold game (NGNL)", by: "BanSubs",
    url: "https://www.youtube.com/watch?v=J-FqzmwN7WM", published: "2020-06-06", seconds: 1200 },
  { title: "Christian Li, Timothy Young - Li Zili: Fisherman's Harvest Song (Pt. 1)", by: "ChristianLiVEVO",
    url: "https://www.youtube.com/watch?v=4A_fzZTpl8Q", published: "2020-05-21", seconds: 225 },
  { title: "[Melodica × Grand Piano] Kiki's Delivery Service - 海の見える街 (A Town With An Ocean View) - Joe Hisaishi", by: "Cateen かてぃん",
    url: "https://www.youtube.com/watch?v=m-CHbKe88-8", published: "2020-05-14", seconds: 178 },
  { title: "Những Bản Piano Cover Cảm Xúc Nhất Của An Coong || An Coong 2023", by: "An Coong Piano",
    url: "https://www.youtube.com/watch?v=rHKCWKZA6RI", published: "2020-05-12", seconds: 5271 },
  { title: "[Piano × ??] Stay home sessions #playwithcateen", by: "Cateen かてぃん",
    url: "https://www.youtube.com/watch?v=XSBVCM4MAn0", published: "2020-04-30", seconds: 655 },
  { title: "Shorts to remind you of your BFF", by: "Wong Fu Productions",
    url: "https://www.youtube.com/watch?v=4JWzuLvsXhI", published: "2020-04-29", seconds: 1785 },
  { title: "Richard Wagner : Romance from Albumblatt, wwv 94. Played by Chloe Chua (Age 13).", by: "Chloe Chua - Classical Violinist",
    url: "https://www.youtube.com/watch?v=w15J-JFjfgg", published: "2020-04-29", seconds: 283 },
  { title: "Chloe Chua – Vivaldi Concerto No. 10 for Four Violins, RV 580", by: "Amadeus TV",
    url: "https://www.youtube.com/watch?v=ysaQwGM1zqo", published: "2020-04-16", seconds: 681 },
  { title: "Chihayafuru | Komano x Kana moment", by: "Impassionate",
    url: "https://www.youtube.com/watch?v=q05O73fWdWU", published: "2020-04-15", seconds: 105 },
  { title: "TK from 凛として時雨 - unravel / THE FIRST TAKE", by: "THE FIRST TAKE",
    url: "https://www.youtube.com/watch?v=GsLsBs4oW30", published: "2020-04-10", seconds: 308 },
  { title: "Professional Musicians Explaining the Concept of Musicality in 5 Levels (Ft. Hilary Hahn)", by: "TwoSetViolin",
    url: "https://www.youtube.com/watch?v=c3zPDL6ZghA", published: "2020-04-04", seconds: 1516 },
  { title: "MADE IN ABYSS: Discovering What It Means to be Human", by: "1C2",
    url: "https://www.youtube.com/watch?v=pF94Zd_I8hk", published: "2020-03-26", seconds: 481 },
  { title: "HunterXHunter: Palace Invasion Real Time Everything At Once V2 ハンター×ハンター キメラアント編 名シーン 宮殿侵入 リアルタイムにした", by: "Dougurasufilm",
    url: "https://www.youtube.com/watch?v=MjiHClo2rmc", published: "2020-03-26", seconds: 233 },
  { title: "Christian Li, Timothy Young - Bazzini: La ronde des Lutins", by: "ChristianLiVEVO",
    url: "https://www.youtube.com/watch?v=NAuZM8hgq_I", published: "2020-03-19", seconds: 311 },
  { title: "[Melodica × Grand Piano]  Howl's Moving Castle - Merry Go Round of Life  (Joe Hisaishi)", by: "Cateen かてぃん",
    url: "https://www.youtube.com/watch?v=z1-6uPSOEf4", published: "2020-03-14", seconds: 209 },
  { title: "How I Wrote Whiplash (Writing Advice from Damien Chazelle)", by: "Behind the Curtain",
    url: "https://www.youtube.com/watch?v=Xa_deyk8yMQ&t=554s", published: "2020-03-06", seconds: 738 },
  { title: "Conan's Full Q&A At The Oxford Union | Conan Without Borders", by: "Team Coco",
    url: "https://www.youtube.com/watch?v=nMouIB-L8Nc", published: "2020-03-05", seconds: 3595 },
  { title: "Wes takes his Mom to a Chinese New Year Parade!", by: "More Wong Fu",
    url: "https://www.youtube.com/watch?v=sx5GNwl_7O0", published: "2020-03-04", seconds: 749 },
  { title: "[New Life New Start] Kobayashi Yusuuke's road to becoming a voice actor", by: "koemonogatari",
    url: "https://www.youtube.com/watch?v=KMHyaGKOSWs", published: "2020-02-29", seconds: 505 },
  { title: "[ENG SUB] Sakurai Takahiro's controversial chance card", by: "momo subs",
    url: "https://www.youtube.com/watch?v=UMcb16KHPs0", published: "2020-02-24", seconds: 250 },
  { title: "[4k, 60 fps] A Trip Through New York City in 1911", by: "Denis Shiryaev",
    url: "https://www.youtube.com/watch?v=hZ1OgQL9_Cw", published: "2020-02-23", seconds: 515 },
  { title: "Taking over Everyone’s IG story  - Lunch Break!", by: "More Wong Fu",
    url: "https://www.youtube.com/watch?v=KqWeJ_YZV7g", published: "2020-01-30", seconds: 926 },
  { title: "SHANGHAI | Speedpaint + Video Journal", by: "lemoncholy",
    url: "https://www.youtube.com/watch?v=2OyeuOnz0sI", published: "2020-01-07", seconds: 700 },
  { title: "Golden scene in marriage story script to screen comparison", by: "HaPe Channel",
    url: "https://www.youtube.com/watch?v=N8Sc-7ioGQs", published: "2019-12-31", seconds: 181 },
  { title: "The Secret Colors of Studio Ghibli", by: "Pause Between Panels",
    url: "https://www.youtube.com/watch?v=hKuMyeMOxCw", published: "2019-12-14", seconds: 471 },
  { title: "evisbeats - ライヤーライヤー", by: "1171dominoV2",
    url: "https://www.youtube.com/watch?v=1yFh3e-FZoQ", published: "2019-11-19", seconds: 205 },
  { title: "Liebesleid (Love's Sorrow) - Kreisler (arr. Rachmaninoff)", by: "Rousseau",
    url: "https://www.youtube.com/watch?v=ZFvx32SjAtE", published: "2019-11-11", seconds: 296 },
  { title: "[Eng Sub] Nakamura Yuichi voice sampler", by: "JuJu Subs",
    url: "https://www.youtube.com/watch?v=6PuJljtfluE", published: "2019-10-31", seconds: 363 },
  { title: "Samurai Champloo is Insanely Good.", by: "Scamboli Reviews",
    url: "https://www.youtube.com/watch?v=pRpGUm_1rn0", published: "2019-10-26", seconds: 515 },
  { title: "Neon Genesis Evangelion - Hope & Despair", by: "Beyond Ghibli",
    url: "https://www.youtube.com/watch?v=SXoofxk_1ew", published: "2019-09-29", seconds: 1326 },
  { title: "A Story That Repeats: Evangelion's Visual Poetry", by: "Dougurasufilm",
    url: "https://www.youtube.com/watch?v=xjHSs90J9Ts", published: "2019-08-25", seconds: 237 },
  { title: "The Manga That Taught Me How to Live", by: "OniMaru",
    url: "https://www.youtube.com/watch?v=EzWy4I5g7po", published: "2019-08-18", seconds: 600 },
  { title: "[Eng Sub] Eguchi Takuya struggling to say his line", by: "JuJu Subs",
    url: "https://www.youtube.com/watch?v=Po6WyfLPVoo", published: "2019-08-17", seconds: 115 },
  { title: "Anime to Watch When Life Has Got You Down | Glass Reflection", by: "Glass Reflection",
    url: "https://www.youtube.com/watch?v=7qZmSeZsEnI", published: "2019-08-14", seconds: 799 },
  { title: "Chopin - Etude Op. 25 No. 12 (Ocean)", by: "Rousseau",
    url: "https://www.youtube.com/watch?v=pRlHKQXjzZY", published: "2019-08-12", seconds: 178 },
  { title: "Chopin – Etude Op.25 No.5 “Wrong Note”", by: "Kassia",
    url: "https://www.youtube.com/watch?v=koPbc8F7u1s", published: "2019-08-06", seconds: 213 },
  { title: "Samurai Champloo: What Is Purpose?", by: "Bonsai Pop",
    url: "https://www.youtube.com/watch?v=fIaDQ3uWVlg", published: "2019-08-03", seconds: 842 },
  { title: "Wolf Children - Married Life", by: "thefanvideoer2",
    url: "https://www.youtube.com/watch?v=4w0F8_D6Gh4", published: "2019-07-14", seconds: 250 },
  { title: "Inside A Rehab Center For Japanese Hermits [Hikikomori] | ASIAN BOSS", by: "Asian Boss",
    url: "https://www.youtube.com/watch?v=j4A110KqLdY", published: "2019-06-29", seconds: 673 },
  { title: "The Beauty Of Your Name (Kimi no na wa)", by: "The Beauty Of",
    url: "https://www.youtube.com/watch?v=OJAvgHSeIhI", published: "2019-06-23", seconds: 196 },
  { title: "The Tatami Galaxy - Master Higuchi's Advice", by: "xxpauloxx31",
    url: "https://www.youtube.com/watch?v=fwIDMk2MaII", published: "2019-06-15", seconds: 117 },
  { title: "What if (VA of) Subaru takes (VA of) Kirito home? [SAO Radio] (Eng Sub)", by: "An7me",
    url: "https://www.youtube.com/watch?v=8Jf4cHCxgUU", published: "2019-06-11", seconds: 354 },
  { title: "[Eng Sub] Sugita, Minase Inori and Kanemoto Hisako about what job they would do other than Seiyuu", by: "Kaiki Subs",
    url: "https://www.youtube.com/watch?v=19hDlt0JePY", published: "2019-06-04", seconds: 277 },
  { title: "Sibelius : Concerto pour violon (Hilary Hahn)", by: "France Musique concerts",
    url: "https://www.youtube.com/watch?v=J0w0t4Qn6LY", published: "2019-05-15", seconds: 2190 },
  { title: "The sky is blue.  Why isn't everything blue?", by: "This Place",
    url: "https://www.youtube.com/watch?v=F_9Qip7mBC4", published: "2019-05-10", seconds: 598 },
  { title: "Leorio is Truth (Hunter x Hunter)", by: "Aleczandxr",
    url: "https://www.youtube.com/watch?v=VFNSUVC1V6I", published: "2019-05-03", seconds: 1171 },
  { title: "[ENG SUB] SAO GGO Event Guessing Seiyuu", by: "Pochi Subs",
    url: "https://www.youtube.com/watch?v=YsH7-SoKWmg", published: "2019-05-03", seconds: 436 },
  { title: "Food 食物 Sakuga MAD", by: "Hobbes Sakuga",
    url: "https://www.youtube.com/watch?v=0DPcwGLI4iU", published: "2019-04-29", seconds: 860 },
  { title: "[Eng Sub] Nakamura Yuuichi´s star aura and his advice for Kohara Konomi in her first livestream", by: "Kaiki Subs",
    url: "https://www.youtube.com/watch?v=m7J92dZog-M", published: "2019-04-05", seconds: 310 },
  { title: "Day in the Life of a Typical Japanese Office Worker in Tokyo", by: "Paolo fromTOKYO",
    url: "https://www.youtube.com/watch?v=YdiWTYkY1uY", published: "2019-04-05", seconds: 824 },
  { title: "Mob Psycho 100 Opening | 99", by: "Crunchyroll",
    url: "https://www.youtube.com/watch?v=Bw-5Lka7gPE", published: "2019-01-29", seconds: 100 },
  { title: "Pariston Hill: The Art of the Troll (Hunter x Hunter)", by: "Aleczandxr",
    url: "https://www.youtube.com/watch?v=inza_y5ioR0", published: "2018-12-14", seconds: 1036 },
  { title: "Honeymoon Avenue", by: "Ariana Grande - Topic",
    url: "https://www.youtube.com/watch?v=_tJM74eZy04", published: "2018-10-30", seconds: 340 },
  { title: "Chove Chuva", by: "JORGE BEN - Topic",
    url: "https://www.youtube.com/watch?v=QNBO7wIU3yI", published: "2018-10-29", seconds: 184 },
  { title: "[Matsuoka Hamburg #11] Matsuoka gets a surprise birthday message from...???", by: "koemonogatari",
    url: "https://www.youtube.com/watch?v=iD_uP5Ph_FA", published: "2018-09-17", seconds: 310 },
  { title: "Kyushoku: The Making of a Japanese School Lunch", by: "Life Where I'm From",
    url: "https://www.youtube.com/watch?v=fze5s1SlqB8", published: "2018-09-07", seconds: 1359 },
  { title: "open world games", by: "ProZD",
    url: "https://www.youtube.com/watch?v=kDOZGqsTCgw", published: "2018-09-03", seconds: 47 },
  { title: "Cowboy Bebop: The Movie - Official Clip - The Robbery", by: "Crunchyroll Dubs",
    url: "https://www.youtube.com/watch?v=in2JbodXg9k", published: "2018-08-15", seconds: 253 },
  { title: "Killua's Journey to Self-Worth", by: "Alec's Scattered Thoughts",
    url: "https://www.youtube.com/watch?v=xyBg9zn8Be4", published: "2018-08-14", seconds: 1677 },
  { title: "Aardman Animations | Studio Style & Identity", by: "Any-mation",
    url: "https://www.youtube.com/watch?v=o2KRMs0w4Qs", published: "2018-07-28", seconds: 1195 },
  { title: "Bauklötze", by: "Hiroyuki SAWANO - Topic",
    url: "https://www.youtube.com/watch?v=qKK-GVTxqow", published: "2018-07-23", seconds: 236 },
  { title: "[Eng Sub] Matsuoka & Kayano in their early days \"Do you have a nickname?\"", by: "Kaiki Subs",
    url: "https://www.youtube.com/watch?v=yOmc6MeAWtA", published: "2018-07-09", seconds: 77 },
  { title: "[Eng Sub] (Re:Zero) Kobayashi Yuusukue has to clear cruel missions from Rieri", by: "Kaiki Subs",
    url: "https://www.youtube.com/watch?v=WNzXU9GPwA4", published: "2018-06-21", seconds: 956 },
  { title: "Melissa Benoist | Whiplash All Scenes [4K]", by: "John",
    url: "https://www.youtube.com/watch?v=mGnX6Ikydq8", published: "2018-06-21", seconds: 401 },
  { title: "Chloe Chua and Kevin Loh | Astor Piazzolla | Café 1930 from \"Histoire du Tango\"", by: "Kevin Loh",
    url: "https://www.youtube.com/watch?v=z1_6EnZoSro", published: "2018-06-09", seconds: 434 },
  { title: "One of Anime's Greatest Antagonists: Shaiapouf (Hunter x Hunter)", by: "Aleczandxr",
    url: "https://www.youtube.com/watch?v=UzAkIuGlpsQ", published: "2018-05-11", seconds: 1684 },
  { title: "Tiffany Poon (2018) - Liszt Liebestraum No.3", by: "Tiffany Poon",
    url: "https://www.youtube.com/watch?v=InKk1aowFZ4", published: "2018-03-27", seconds: 319 },
  { title: "GR Anime Review: Made in Abyss", by: "Glass Reflection",
    url: "https://www.youtube.com/watch?v=4pm81HWnA0Q", published: "2018-03-04", seconds: 616 },
  { title: "Chopin, Waltz in A minor, B 150, Op. Posth", by: "The Great Repertoire",
    url: "https://www.youtube.com/watch?v=algM0c_u99k", published: "2018-02-28", seconds: 158 },
  { title: "米津玄師  Kenshi Yonezu  - Lemon", by: "Kenshi Yonezu  米津玄師",
    url: "https://www.youtube.com/watch?v=SX_ViT4Ra7k", published: "2018-02-26", seconds: 274 },
  { title: "You Need To Be The Captain Of Your Own Ship", by: "Nybles News",
    url: "https://medium.com/nybles/you-need-to-be-the-captain-of-your-own-ship-2be1519c085f", published: "2018-02-20" },
  { title: "【MAD】松岡禎丞と茅野愛衣のバレンタインデー", by: "BTmonster",
    url: "https://www.youtube.com/watch?v=jS5i6DPE_Ho", published: "2018-02-13", seconds: 305 },
  { title: "Matsuoka and Kayano play cards!　No Game No Life Stage MF Bunko J  [Eng Sub]", by: "RF Subs",
    url: "https://www.youtube.com/watch?v=OS0OXlgvVBs", published: "2018-02-13", seconds: 432 },
  { title: "Power and Dominance in Death Note", by: "Aleczandxr",
    url: "https://www.youtube.com/watch?v=zD3swcH0mI4", published: "2018-01-22", seconds: 628 },
  { title: "Postmortem: Every Frame a Painting", by: "Tony Zhou",
    url: "https://medium.com/@tonyszhou/postmortem-1b338537fabc", minutes: 16, published: "2017-12-03" },
  { title: "Walking 歩く Sakuga MAD", by: "Hobbes Sakuga",
    url: "https://www.youtube.com/watch?v=dLWy8ZgRPKE", published: "2017-11-28", seconds: 400 },
  { title: "Knight Ali - Honey Love", by: "yotsu",
    url: "https://www.youtube.com/watch?v=pYEjp_YOhqg", published: "2017-11-25", seconds: 135 },
  { title: "Running 走り Sakuga MAD", by: "Hobbes Sakuga",
    url: "https://www.youtube.com/watch?v=xe226V-2wkI", published: "2017-10-19", seconds: 493 },
  { title: "Made in Abyss OST - Relaxing Anime Music", by: "takanuva456",
    url: "https://www.youtube.com/watch?v=X_AWZfj4CFE", published: "2017-09-30", seconds: 2330 },
  { title: "Five years after MasterChef: Q&A with season 3 winner Christine Ha", by: "Christine Ha",
    url: "https://www.youtube.com/watch?v=CArLhV_DrFc", published: "2017-09-20", seconds: 994 },
  { title: "The reason why Iguchi Yuka likes Sugita Tomokazu", by: "Lost Subs",
    url: "https://www.youtube.com/watch?v=DNaqlFvLVKg", published: "2017-09-11", seconds: 443 },
  { title: "My Hero Academia OST - You Say Run + Jet Set Run (You Say Run v2)", by: "Kiranime",
    url: "https://www.youtube.com/watch?v=3SDBTVcBUVs", published: "2017-09-06", seconds: 455 },
  { title: "A short animation about what love is [ Love is in small things: Collection ]", by: "Puuung 퍼엉",
    url: "https://www.youtube.com/watch?v=xdHx1YEsWwk", published: "2017-08-20", seconds: 985 },
  { title: "In Defense of the Elevator Scene from Evangelion", by: "Super Eyepatch Wolf",
    url: "https://www.youtube.com/watch?v=jNLA_TxBvi8", published: "2017-07-29", seconds: 815 },
  { title: "盧廣仲 Crowd Lu【魚仔 He-R】Official Music Video （花甲男孩轉大人主題曲）", by: "添翼音樂 TEAM EAR MUSIC",
    url: "https://www.youtube.com/watch?v=ybfWYpYhTQQ", published: "2017-06-09", seconds: 281 },
  { title: "[ENG SUB][HD] Reiner and Bertholdt's betrayal and reveal | Attack on Titan season 2", by: "I'm lovin' it ALL",
    url: "https://www.youtube.com/watch?v=49wp0H-x4Ec", published: "2017-05-06", seconds: 277 },
  { title: "The Before Trilogy - Love Over Time", by: "ELLIOTT",
    url: "https://www.youtube.com/watch?v=QV1tiEDvkkw", published: "2017-04-17", seconds: 819 },
  { title: "Welcome to the NHK OST: 05 - Today... the Sunset Guy", by: "Mantis: Mega Outlaw Star Fan",
    url: "https://www.youtube.com/watch?v=3B1PNjE04y0", published: "2017-04-10", seconds: 108 },
  { title: "Ging & Pariston VS Muherr's Henchmen | AWESOME FIGHT..!!", by: "OfficialVatih",
    url: "https://www.youtube.com/watch?v=AMGfwFer0fw", published: "2017-03-22", seconds: 205 },
  { title: "Hayao Miyazaki's Cosmologics", by: "Noisy Cricket",
    url: "https://www.youtube.com/watch?v=JecQgONaMtU", published: "2017-03-20", seconds: 1418 },
  { title: "Beyond Ghibli - A look at Japan's best anime directors", by: "Beyond Ghibli",
    url: "https://www.youtube.com/watch?v=GKyXMKISgC8", published: "2017-03-13", seconds: 852 },
  { title: "Thriller", by: "Michael Jackson - Topic",
    url: "https://www.youtube.com/watch?v=Z85lxckrtzg", published: "2017-01-18", seconds: 358 },
  { title: "Arlong sees Zoro's scar #1", by: "Sami Abdulrahman Almufti",
    url: "https://www.youtube.com/watch?v=01hKatVomF4", published: "2017-01-15", seconds: 135 },
  { title: "Yojouhan Shinwa Taikei - \"Watashi\" no Theme (Piano Ver.)", by: "BlackBird",
    url: "https://www.youtube.com/watch?v=6GK1DibRCD0", published: "2017-01-01", seconds: 128 },
  { title: "An Examination of Detective Lunge & Eva Heinemann (Monster)", by: "Aleczandxr",
    url: "https://www.youtube.com/watch?v=R_QCc_w1iGU", published: "2016-12-17", seconds: 1127 },
  { title: "The Immersive Realism of Studio Ghibli", by: "Asher Kaye",
    url: "https://www.youtube.com/watch?v=v6Q6y4-qKac", published: "2016-11-23", seconds: 601 },
  { title: "What's in an OP? - Mob Psycho 100's Hidden Secrets (Finally)", by: "Mother's Basement",
    url: "https://www.youtube.com/watch?v=QDXo56WeZbA", published: "2016-11-10", seconds: 977 },
  { title: "The Brilliance of Naoki Urasawa's \"Monster\"", by: "Aleczandxr",
    url: "https://www.youtube.com/watch?v=5L6bHNYyh6I", published: "2016-10-17", seconds: 1321 },
  { title: "Koe no Katachi's Sympathetic Panels", by: "Pause and Select",
    url: "https://www.youtube.com/watch?v=2-6Xz4tWigM", published: "2016-09-02", seconds: 563 },
  { title: "My Favorite Manga", by: "ProZD",
    url: "https://www.youtube.com/watch?v=JtVclGKpIrU", published: "2016-07-05", seconds: 646 },
  { title: "アイネクライネ-Acoustic Arrange-／まふまふ【歌ってみた】", by: "まふまふちゃんねる",
    url: "https://www.youtube.com/watch?v=qVdLInaYaBA", published: "2016-07-02", seconds: 295 },
  { title: "What No One Told Ethan Hawke About Being Famous", by: "theoffcamerashow",
    url: "https://www.youtube.com/watch?v=F9FDmDVy6yg", published: "2016-06-28", seconds: 180 },
  { title: "Whiplash Script vs Screen", by: "John August",
    url: "https://www.youtube.com/watch?v=kunUvYIJtHM", published: "2015-11-17", seconds: 326 },
  { title: "Whiplash - Family Dinner", by: "John August",
    url: "https://www.youtube.com/watch?v=RSDmo-gJ8XY", published: "2015-11-17", seconds: 186 },
  { title: "Valkyrie Ha (Galactic Imperial Army War Song)", by: "RandomnessMaster",
    url: "https://www.youtube.com/watch?v=8nt7L3_eVVs", published: "2015-09-28", seconds: 135 },
  { title: "【我的少女時代 Our Times】Movie Theme Song - 田馥甄 Hebe Tien《小幸運 A Little Happiness》Official MV", by: "玉春雷娛樂文創",
    url: "https://www.youtube.com/watch?v=_sQSXwdtxlY", published: "2015-07-20", seconds: 289 },
  { title: "【Eng Sub】【Triple Public Recording Festival】【Matsuoka x Kayano】", by: "Benc",
    url: "https://www.youtube.com/watch?v=zUrKyExhRAM", published: "2015-06-09", seconds: 472 },
  { title: "What's in an OP? - The Truth Behind Your Lie in April", by: "Mother's Basement",
    url: "https://www.youtube.com/watch?v=fsVU6GP4OEk", published: "2015-06-07", seconds: 478 },
  { title: "Shinichirō Watanabe: Anime Industry Spotlight", by: "Anime Everyday",
    url: "https://www.youtube.com/watch?v=WQdhZNIUTvQ", published: "2015-05-01", seconds: 350 },
  { title: "Besame Mucho", by: "Lisa Ono - Topic",
    url: "https://www.youtube.com/watch?v=7ejA6VDP4Ps", published: "2015-04-30", seconds: 200 },
  { title: "【Eng Sub】【松岡と茅野の物々交換】【Matsuoka & Kayano's Gift Exchange Story】", by: "Benc",
    url: "https://www.youtube.com/watch?v=R1oI1pXWbnM", published: "2015-04-15", seconds: 1015 },
  { title: "周杰倫 Jay Chou【聽見下雨的聲音 Rhythm of the Rain】Official MV", by: "周杰倫 Jay Chou",
    url: "https://www.youtube.com/watch?v=zqKoXPHhmsM", published: "2015-04-10", seconds: 283 },
  { title: "F for Fake (1973) - How to Structure a Video Essay", by: "Every Frame a Painting",
    url: "https://www.youtube.com/watch?v=1GXv2C7vwX0", published: "2015-03-31", seconds: 271 },
  { title: "Under the Radar - Haibane Renmei", by: "Anime Everyday",
    url: "https://www.youtube.com/watch?v=EZTaDgeKgPg", published: "2015-03-20", seconds: 375 },
  { title: "Akira Kurosawa - Composing Movement", by: "Every Frame a Painting",
    url: "https://www.youtube.com/watch?v=doaQC-S8de8", published: "2015-03-19", seconds: 504 },
  { title: "Good Will Hunting | 'Perfect for Each Other' (HD) - Matt Damon, Robin Williams | MIRAMAX", by: "Miramax",
    url: "https://www.youtube.com/watch?v=ltNhwj-F7c8", published: "2015-02-26", seconds: 220 },
  { title: "I See Fire - Ed Sheeran / Anthony Lee ft Vinh Nguyen Choreography, Kinjaz Crew / URBAN DANCE CAMP", by: "URBAN DANCE CAMP",
    url: "https://www.youtube.com/watch?v=cRCsCfGFmQ0", published: "2015-01-18", seconds: 203 },
  { title: "8 Artists Give Advice to the Young | Louisiana Channel", by: "Louisiana Channel",
    url: "https://www.youtube.com/watch?v=qyKXw24JX5g", published: "2015-01-05", seconds: 516 },
  { title: "The Making of Boyhood | Featurette | IFC Films", by: "Independent Film Company",
    url: "https://www.youtube.com/watch?v=HjmUJQg2eUw", published: "2014-12-09", seconds: 646 },
  { title: "Your Lie in April Opening", by: "AnimeNInja9381",
    url: "https://www.youtube.com/watch?v=c5rgwNvlrmo", published: "2014-10-11", seconds: 93 },
  { title: "Magi Seiyuu Cast parody their own scene at seiyuu event: Part 1 [ENG]", by: "satsumaimo",
    url: "https://www.youtube.com/watch?v=gRTPpzORfB8", published: "2014-06-03", seconds: 315 },
  { title: "Ses 1: Introduction and Course Overview", by: "MIT OpenCourseWare",
    url: "https://www.youtube.com/watch?v=HdHlfiOAJyE", published: "2013-05-10", seconds: 4032 },
  { title: "David Foster Wallace on Ambition | Blank on Blank", by: "Blank on Blank",
    url: "https://www.youtube.com/watch?v=w5R8gduPZw4", published: "2013-04-17", seconds: 263 },
  { title: "周杰倫 Jay Chou【七里香 Orange Jasmine】-Official Music Video", by: "周杰倫 Jay Chou",
    url: "https://www.youtube.com/watch?v=Bbp9ZaJD_eA", published: "2013-04-01", seconds: 304 },
  { title: "周杰倫 Jay Chou【愛你沒差 Love you, no matter what】Official MV", by: "周杰倫 Jay Chou",
    url: "https://www.youtube.com/watch?v=miBGaUagOz8", published: "2013-01-23", seconds: 286 },
  { title: "Cowboy Bebop fight scene", by: "Cameron Parker",
    url: "https://www.youtube.com/watch?v=utLWiscq8d4", published: "2012-11-10", seconds: 158 },
  { title: "Our Summer Flop", by: "Wong Fu Productions",
    url: "https://www.youtube.com/watch?v=NF8Gz5Cbn8k", published: "2012-09-21", seconds: 99 },
  { title: "Hunter X hunter (2011) Soundtrack  - Ginpatsu no Shounen (Killua's Theme)", by: "GonDonOOO",
    url: "https://www.youtube.com/watch?v=PTgdsI65ZEc", published: "2012-02-10", seconds: 126 },
  { title: "Monsters (English dub) - Death Note Relight 2", by: "StarAD",
    url: "https://www.youtube.com/watch?v=mFgI_6JPvHo", published: "2012-01-19", seconds: 116 },
  { title: "The End of Wong Fu: A Christmas Story", by: "Wong Fu Productions",
    url: "https://www.youtube.com/watch?v=TC6VwJx9odo", published: "2011-12-18", seconds: 651 },
  { title: "胡夏 Xia Hu - Those Bygone Years 那些年", by: "HuXiaVEVO",
    url: "https://www.youtube.com/watch?v=KqjgLbKZ1h0", published: "2011-11-21", seconds: 369 },
  { title: "L - I'll give you this strawberry if you keep it a secret [English Dub]", by: "DeathNoteClips",
    url: "https://www.youtube.com/watch?v=8RL3sDg0238", published: "2011-10-28", seconds: 32 },
  { title: "SHELL", by: "Wong Fu Productions",
    url: "https://www.youtube.com/watch?v=VSkYbgxl93Y", published: "2011-08-31", seconds: 375 },
  { title: "Nujabes - Aruarian Dance (Homework Edit)", by: "kreepster05",
    url: "https://www.youtube.com/watch?v=5yYMicbSf98", published: "2011-06-17", seconds: 3599 },
  { title: "Strangers, again", by: "Wong Fu Productions",
    url: "https://www.youtube.com/watch?v=tSdELZxEnHY", published: "2011-04-21", seconds: 980 },
  { title: "Samurai Champloo - Mystline", by: "chakabantou",
    url: "https://www.youtube.com/watch?v=kp_8jJx3J9k", published: "2011-02-27", seconds: 290 },
  { title: "Nujabes - Feather", by: "ChilledHipHop",
    url: "https://www.youtube.com/watch?v=M-BWXT3UBns", published: "2010-07-18", seconds: 176 },
  { title: "When Five Fell", by: "Wong Fu Productions",
    url: "https://www.youtube.com/watch?v=pSrXMFcQ4dY", published: "2010-05-04", seconds: 599 },
  { title: "Technology Ruins Romance: Destiny", by: "Wong Fu Productions",
    url: "https://www.youtube.com/watch?v=nIiW0Trk3T0", published: "2010-02-09", seconds: 140 },
  { title: "Spirited Away Sound & Music 1of3.mov", by: "fartfx4",
    url: "https://www.youtube.com/watch?v=CRd8QqQ2QiA", published: "2009-11-26", seconds: 488 },
  { title: "one piece one of my favourite scenes", by: "DuckChimera",
    url: "https://www.youtube.com/watch?v=LujWqoW6BWI", published: "2009-11-09", seconds: 45 },
  { title: "Hayao Miyazaki Makes Ramen at Studio Ghibli", by: "Anthony Salter",
    url: "https://www.youtube.com/watch?v=0BPTNdmdJSc", published: "2009-01-26", seconds: 237 },
  { title: "Robert Deniro fights Leonardo Dicaprio (Leo VS Niro)", by: "yankeesfan22vt",
    url: "https://www.youtube.com/watch?v=BuLM_C64Xhg", published: "2008-01-02", seconds: 242 },
  { title: "Randy Pausch's Last Lecture: Achieving Your Childhood Dreams", by: "Carnegie Mellon University",
    url: "https://www.youtube.com/watch?v=ji5_MqicxSo", published: "2007-12-20", seconds: 4587 },
  { title: "self protection (good will hunting ) (1997)", by: "fckuen",
    url: "https://www.youtube.com/watch?v=5Boh9IOZO7E", published: "2006-07-02", seconds: 160 },
  { title: "'An Actor Prepares' by Constantin Stanislavski", by: "Phil Gyford",
    url: "https://www.gyford.com/phil/writing/2005/05/27/an-actor-prepare/", words: 2571, published: "2005-05-27" },
];


// ---------- Kinds: the tabs on the lists page ----------
// Every link gets one kind, worked out from who made it, its title and its
// site (no need to tag links by hand). To move one, give it `kind: "…"`.
export const KINDS = [
  { id: "essays", label: "Anime essays" },
  { id: "craft", label: "Film & craft" },
  { id: "scenes", label: "Scenes" },
  { id: "music", label: "Music" },
  { id: "voices", label: "Voice actors" },
  { id: "learning", label: "Learning" },
  { id: "life", label: "Life" },
];

const BY = {
  scenes: ["isekai", "DeusExMakina", "Crunchyroll", "Crunchyroll Dubs", "thefanvideoer2", "xxpauloxx31",
    "Sami Abdulrahman Almufti", "Miramax", "StarAD", "DeathNoteClips", "fckuen", "AnimeSceneCuts", "Impassionate",
    "filip cok umek", "simplerealistic", "OfficialVatih", "Cameron Parker", "DuckChimera", "yankeesfan22vt",
    "I'm lovin' it ALL", "John"],
  life: ["Karl Yang"],
  essays: ["Sword Art Online Wiki", "Aleczandxr", "Kyle Robes", "Mathwiz", "Pause and Select", "OniMaru", "Scamboli Reviews", "Glass Reflection",
    "Mother's Basement", "Anime Everyday", "lines in motion", "zachargkna", "1C2", "Super Eyepatch Wolf", "Bonsai Pop",
    "The Beauty Of", "Anime Culture Corner", "Alec's Scattered Thoughts", "Hiding in Private", "karu", "Anime Rants",
    "S.Yushan", "Spikima Movies", "ELLIOTT", "Beyond Ghibli", "Pause Between Panels", "Asher Kaye", "Noisy Cricket",
    "Hello Future Me", "Dougurasufilm"],
  craft: ["Still Watching Netflix", "Any-mation", "Every Frame a Painting", "The House of Tabula", "Tony Zhou", "John August", "Behind the Curtain",
    "HaPe Channel", "Drew Malou", "Archipel", "Hobbes Sakuga", "Louisiana Channel", "Independent Film Company",
    "theoffcamerashow", "ARTEnet", "fartfx4", "Anthony Salter", "Osro", "Sheya Chen", "Puuung 퍼엉", "Phil Gyford",
    "lemoncholy", "WattKeys", "TwoSetViolin"],
  voices: ["AniFraze", "koemonogatari", "BTmonster", "Benc", "satsumaimo", "An7me", "Saikouh Translations", "Xinちゃん",
    "Raku Fansubs 2.0", "momo subs", "Aoi Subs", "Lost Subs", "BanSubs", "Poyo's Subs", "Pochi Subs", "RF Subs",
    "Taso Subs", "Yalu Subs", "Kaiki Subs", "JuJu Subs"],
  learning: ["Nathan Chen", "UC Berkeley", "csdiy.wiki", "Martin Aigner and Günter M. Ziegler", "Albert Gu, Goomba Lab",
    "Quant Memo", "Po-Shen Loh, Carnegie Mellon", "Stanford Online", "Gergely Orosz", "Hwang, Wang and Gu", "Aleksa Gordić",
    "Python Tutor", "Robert J. Lang", "The Plant Psychologist", "Brian Chan", "EG", "UCLA", "tianweigong.github.io",
    "Causality in Cognition Lab", "explorabl.es", "MIT OpenCourseWare", "LIVE by Po-Shen Loh", "This Place", "Grace Gong",
    "Caltech Oral Histories", "Gregory Barber, The New York Times"],
  music: ["TOHO animation チャンネル", "Nujabes", "AnimeNInja9381", "MAPPA CHANNEL", "Cateen かてぃん", "Ado", "Riot Games Music", "ChristianLiVEVO", "Rousseau", "Tranquility", "周杰倫 Jay Chou",
    "1MILLION Dance Studio", "URBAN DANCE CAMP", "Animenz Piano Sheets", "YOASOBI", "The Cliburn", "Tiffany Poon",
    "Chloe Chua - Classical Violinist", "Amadeus TV", "Kassia", "The Great Repertoire", "France Musique concerts",
    "THE FIRST TAKE", "Kevin Loh", "An Coong Piano", "Kenshi Yonezu  米津玄師", "まふまふちゃんねる", "HuXiaVEVO",
    "CianDucrotVEVO", "Young Pilgrim Music", "Angelic Music World", "添翼音樂 TEAM EAR MUSIC", "玉春雷娛樂文創",
    "菲道尔 Firdhaus", "Sony Music China索尼音樂中國", "Recipher", "thermosento", "1171dominoV2", "yotsu", "BlackBird",
    "kreepster05", "ChilledHipHop", "chakabantou", "GonDonOOO", "My Anime Music", "takanuva456", "Kiranime",
    "Mantis: Mega Outlaw Studios", "RandomnessMaster", "hitorae", "Anime MV Sensei", "Tsurreal"],
};
// Videos: anything on YouTube or Vimeo. Everything else is reading.
export const isVideo = (link) => /youtube\.com|youtu\.be|vimeo\.com/.test(link.url);

const ANY = (s, re) => re.test(s || "");
export function kindOf(link) {
  if (link.kind) return link.kind;
  for (const [kind, names] of Object.entries(BY)) if (names.includes(link.by)) return kind;
  const t = link.title, by = link.by;
  if (ANY(by, / - Topic$|VEVO$|Music$/) || ANY(t, /Official (Music )?Video|Official MV|\bMV\b|\bOST\b|Soundtrack|Piano|Opening\b|Choreography|\bAMV\b|Lyric/i)) return "music";
  if (ANY(t, /Subs?\]|\[Eng Sub\]|ENG SUB|Seiyuu|Matsuoka|Kayano|Sugita/i) || ANY(by, /Subs$/)) return "voices";
  if (ANY(t, /scene|clip|fight|moment|Sakuga|vs\.?|\| (Hunter X Hunter|Attack on Titan)/i)) return "scenes";
  return "life";
}

// ---------- Today's link: one a day, like Wikipedia's featured article ----------
// Only things a person made to teach or argue something (essays, craft,
// learning, life), not music, clips, homepages or tools. Every day gets the
// next one in a fixed shuffled order, the same for everyone, so nothing
// repeats until the whole pool has had its day.
const NOT_DAILY = new Set([
  "https://nat.org/", "https://jsomers.net/", "https://cicl.stanford.edu/", "https://pythontutor.com/",
  "https://cs61a.org/fa26/", "https://csdiy.wiki/en/", "https://explorabl.es/all/", "https://quantmemo.com/sheets/cp-ladder",
  "https://bayes.cs.ucla.edu/jp_home.html", "https://tianweigong.github.io/personal.html", "https://bdhamilton.com/writing/",
  "https://web.mit.edu/chosetec/www/", "https://www.goodreads.com/book/show/136219.Origami_Design_Secrets",
  "https://www.math.cmu.edu/~ploh/2026-putnam.shtml", "https://swordartonline.fandom.com/wiki/Sword_Art_Online_Timeline",
]);
// From Life, only writing and these talks (vlogs and shorts are lovely but
// aren't something to learn from on a given morning)
const LIFE_TALKS = ["Randy Pausch", "David Foster Wallace", "Conan's Full Q&A", "Hikikomori", "Life After Graduating", "4 Things I WISH"];
const teaches = (l) => ["essays", "craft", "learning"].includes(kindOf(l)) ||
  (kindOf(l) === "life" && (!isVideo(l) || LIFE_TALKS.some((t) => l.title.includes(t))));
// …and only picks with a picture and the creator's own words (js/daily-notes.js)
export const dailyPool = () => LINKS
  .filter((l) => teaches(l) && !NOT_DAILY.has(l.url) && !/Sakuga MAD/.test(l.title) && DAILY[l.url])
  .map((l, i) => ({ l, k: hash(l.url) }))
  .sort((a, b) => a.k - b.k)
  .map(({ l }) => l);

// A small stable hash, so the shuffle is the same on every visit
function hash(text) {
  let h = 2166136261;
  for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
}

// Days since 1 Jan 2026 in your own time zone (a new link at local midnight)
export function dayNumber(date = new Date()) {
  const local = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.floor((local - Date.UTC(2026, 0, 1)) / 86400000);
}

// Today's pick: the pool's entry for today. With `skip`, the first one at or
// after today that `skip(link)` doesn't rule out (e.g. already read).
export function dailyLink({ date = new Date(), offset = 0, skip = () => false } = {}) {
  const pool = dailyPool();
  const start = (((dayNumber(date) + offset) % pool.length) + pool.length) % pool.length;
  for (let i = 0; i < pool.length; i++) {
    const link = pool[(start + i) % pool.length];
    if (!skip(link)) return { link, index: (start + i) % pool.length, size: pool.length, isToday: i === 0 && offset === 0 };
  }
  return { link: pool[start], index: start, size: pool.length, isToday: offset === 0 };
}

// ---------- Helpers, shared by every way of showing the list ----------

// The date a link sorts by: when it was published, else when I shared it
export const dateOf = (link) => link.published ?? link.shared;

export function newestFirst() {
  return [...LINKS].sort((a, b) => dateOf(b).localeCompare(dateOf(a)));
}
// the lists page's order: oldest first
export function oldestFirst() {
  return [...LINKS].sort((a, b) => dateOf(a).localeCompare(dateOf(b)));
}

// "2026-03-14" → "Mar 14, 2026" (or "Mar 14" with { year: false })
export function formatDate(iso, { year = true } = {}) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!m) return String(y);                        // "2010": only the year is known
  const month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m - 1];
  if (!d) return year ? `${month} ${y}` : month;  // "2026-08": only the month
  return year ? `${month} ${d}, ${y}` : `${month} ${d}`;
}

// "2026-03-14" → "Mar 2026"
export function formatMonth(iso) {
  return formatDate(iso).replace(/ \d+,/, "");
}

// How long a link takes, in seconds: a video's length, or an estimate for
// reading. 238 words a minute is the average for adults reading English
// nonfiction silently (Brysbaert 2019, a review of 190 studies).
export const WORDS_PER_MINUTE = 238;
export const isEstimate = (link) => !link.seconds && Boolean(link.words || link.minutes);
export const lengthOf = (link) => link.seconds ?? (link.minutes ? link.minutes * 60 : link.words ? (link.words / WORDS_PER_MINUTE) * 60 : 0);

// 728 → "12 min" (how long it takes to watch, rounded)
export function formatMinutes(seconds) {
  return seconds ? `${Math.max(1, Math.round(seconds / 60))} min` : "";
}

// 728 → "12:08"
export function formatLength(seconds) {
  if (!seconds) return "";
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

// The link's preview picture: its own `image`, else YouTube's thumbnail
export function previewImage(link) {
  if (link.image) return link.image;
  const id = new URL(link.url).searchParams.get("v");
  return id ? `https://i.ytimg.com/vi/${id}/mqdefault.jpg` : null;
}

// Which draft to show: ?lists=… in the address wins, for previewing
export function listsDraft() {
  const asked = new URLSearchParams(location.search).get("lists");
  return ["page", "thoughts", "sphere"].includes(asked) ? asked : LISTS_DRAFT;
}

// Put the list where the chosen draft says, before the site builds itself
// (main.js calls this first). `sections` is SECTIONS from content.js.
export function placeLists(sections) {
  const draft = listsDraft();
  const thoughts = sections.find((s) => s.name === "thoughts");
  if (draft === "page" && thoughts) {
    thoughts.body = [...(thoughts.body ?? []),
      { text: ["Things I keep coming back to: ", { text: "lists", href: "lists/" }, "."] }];
  }
  // Thoughts already links to lists itself (its Collections), so skip it
  if (draft === "thoughts" && thoughts && !(thoughts.body ?? []).some((block) => block.collections)) {
    // Right under the text, above any picture, so it's seen first
    const body = [...(thoughts.body ?? [])];
    const firstImage = body.findIndex((block) => block.image);
    body.splice(firstImage === -1 ? body.length : firstImage, 0, { links: true });
    thoughts.body = body;
  }
  if (draft === "sphere") {
    sections.push({ name: "lists", radius: 0.16, color: "#f0abfc", layout: "links", items: [],
      blurb: "Things I keep coming back to." });
  }
}
