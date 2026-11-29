// ================================================================
// CONTENT: edit this file to change what the site says and shows.
// ================================================================
//
// Each section becomes a menu button AND a sphere.
//   name    menu label and panel title
//   radius  sphere size. Keep them nested: each smaller than the one before.
//   color   any CSS color
//   blurb   one line under the title, or { lines, label, list }:
//           several lines, then a lead-in and a short bulleted list.
//           A line can also be a list of strings and { mark } words to
//           highlight, { text, href } links and "\n" line breaks,
//           e.g. ["Welcome to ", { mark: "Aincrad" }, "."]
//   items   the cards. Each is either plain text, or
//           { title, image, note } for a poster that opens a popup.
//           image paths are relative to index.html, e.g. "images/x.jpg"
//           Optional extras for projects (see "computer" below):
//             video + poster   shown instead of the image in the detail view
//             subtitle         one line under the title
//             facts            [label, value] pairs
//             gallery          [{ src, caption }], click to enlarge
//             diagram: "sap1"  boxes over the video and the clock stepper
//                              under it (js/sap1.js)
//           In a note, "\n\n" starts a new paragraph, "## " a subheading,
//           and "**Label.**" a paragraph that opens with a bold label.
//   columns how many columns the cards stack in (3 on small screens)
//   tabs    optional filters above the cards; each item picks one with `tab`
//   layout  optional. "photos" shows items as { image, caption } photos
//           in a wall, each opening full size on click.

export const SECTIONS = [
  {
    name: "about",
    label: "About",                  // the menu and the page title
    radius: 3.2,
    color: "#7dd3fc",
    items: [],
    // Text laid out in the panel instead of cards. One block per group:
    //   { lead, text }       a short first line, then a paragraph
    //                        text can also mix in links:
    //                        ["see ", { text: "this page", href: "2026/article.html" }]
    //   { label, list }      a lead-in line, then one bullet per item
    //   { label, inline }    a lead-in line, then one bullet with the items separated by commas
    //   { label, numbered }  a lead-in line, then a numbered list
    //   { image, alt }       a picture, the full width of the text
    body: [
      {
        lead: "hi! i'm feranno",
        text: "i study at the university of southern california, currently taking what i enjoy and doing research." },
      /*
        { label: "here are some things i believe in:",
        list: ["agency is a superpower", "taste is learnable", "construct beliefs actively"] },
      { label: "here are some things i like:",
        inline: ["paddling", "serendipitous blogs", "character analysis", "dandelion tea",
                 "little detours"] },
      */
      { label: "this semester i'm taking:",
        numbered: ["discrete mathematics", "object oriented programming", "probability theory"] },
    ],
  },
  {
    name: "projects",
    label: "Virtual-builds",         // the menu and the page title; links still use ?open=projects
    columns: 6,
    radius: 2.2,
    color: "#a78bfa",
    blurb: "beepboop",
    tabs: ["1D", "2D", "3D", "4D"],                 // each project names one with `tab`
    items: [
      {
        title: "SAP-1",
        tab: "3D",
        image: "projects/computer/cover.jpg",                // card cover
        video: "projects/computer/conditional-jump-4k.mp4", // replaces the poster in the detail view
        poster: "projects/computer/video-poster-4k.jpg", // still frame shown before the video loads
        subtitle: "There Is No Magic: Building an 8-Bit Computer from TTL Logic",
        diagram: "sap1",
        // One paragraph per array entry; they're joined with a blank line between them.
        // "## " starts a subheading, "**Label.**" opens a paragraph with a bold
        // label, and "\n" inside an entry breaks the line (the bullet lists).
        note: [
          "In the beginning, all I wanted were results. I wanted to understand how " +
          "computers work. How do computational primitives come together to form the " +
          "von Neumann architecture? What does it mean for a machine to be Turing " +
          "complete? How can one general-purpose computer run vastly different programs? " +
          "Intro programming classes never answered this. Whenever the discussion turned " +
          "to how a high-level language becomes binary, the instructor waved it away: " +
          "treat the compiler as a black box for now. I wanted to open the box.",

          "So I built a computer: a fully functional 8-bit machine on breadboards, made " +
          "from 7400-series TTL chips, hundreds of jumper wires, and EEPROMs that hold the " +
          "control logic. A 555 timer drives the clock at roughly 0.1–200 Hz, with a " +
          "button for single-stepping. It has 16 bytes of RAM behind a 4-bit memory " +
          "address register and 11 instructions: NOP, LDA, ADD, SUB, STA, LDI, JMP, JC, " +
          "JZ, OUT, HLT. Each instruction is one byte: a 4-bit opcode and a 4-bit operand " +
          "(an address or an immediate value). I enter programs by hand on DIP switches. " +
          "The test program counts up until the carry flag sets, then counts back down " +
          "until the zero flag sets, so it exercises the ALU, both flags and both " +
          "conditional jumps.",

          "## How it executes an instruction",

          "Program and data share one memory; that is the von Neumann design. I load a " +
          "program in program mode, then switch to run mode. A microstep counter steps " +
          "each instruction through five clock cycles:",

          "• T1: the program counter puts its address on the bus; the memory address " +
          "register latches it.\n" +
          "• T2: RAM puts the instruction on the bus; the instruction register latches " +
          "it; the program counter increments.\n" +
          "• T3–T5: execute. Two AT28C16 EEPROMs take the 4-bit opcode, the 3-bit step " +
          "count, the carry and zero flags, and one bit selecting which half of the " +
          "control word to read, and output 16 control lines (HLT, MI, RI, RO, IO, II, " +
          "AI, AO, ΣO, SU, BI, OI, CE, CO, J, FI). Those lines decide which module drives " +
          "the bus and which one latches on the next clock edge.",

          "Then the counter resets and the next fetch begins.",

          "Because the control logic lives in the EEPROMs as a lookup table, I could add " +
          "or change an instruction by reprogramming two chips instead of rewiring the " +
          "board.",

          "## Memory is just state",

          "The first time I read how a D flip-flop is built, I felt I had unlocked a " +
          "world that had stood in front of me for years. A flip-flop stores one bit of " +
          "state and holds it until the clock tells it to change. Memory had always felt " +
          "personal: where I left my toothbrush, who I am, the habits I've internalized " +
          "without thinking. Seeing it reduced to electrical signals moving from A to B " +
          "was a revelation. Every register in this machine is a row of flip-flops, and " +
          "everything the computer \"knows\" is state, moved across a bus one clock edge " +
          "at a time.",

          "## Why generality matters",

          "A flags register latches the ALU's carry and zero bits, and JC and JZ branch " +
          "on them. With conditional jumps, the machine is Turing complete apart from its " +
          "memory limit: given enough RAM, it could compute anything any computer can. " +
          "The most powerful implication of that is the separation of hardware and " +
          "software. The same circuit can be a calculator, a cipher machine, a " +
          "differential-equation solver or a human interface, depending on the program " +
          "loaded into it.",

          "## Process: question the requirement, then build modules, then integrate",

          "I built and tested each module on its own before connecting it to the bus: " +
          "clock, A and B registers, ALU (two 74LS283 4-bit adders, with XOR gates " +
          "inverting B for two's-complement subtraction), RAM and memory address " +
          "register, program counter, a four-digit seven-segment display multiplexed " +
          "through its own EEPROM lookup table, and control logic. Each had a pass " +
          "condition I could check on its LEDs before it touched anything else.",

          "Testing modules one at a time forced me to think about system design early. " +
          "Before building a feature, I asked whether it needed to exist. I kept the " +
          "tutorial's 11 instructions instead of adding new ones such as a stack or a " +
          "register-to-register move. Every program I wanted to run fit inside them, and " +
          "each added instruction would have meant up to five more microsteps to write " +
          "and verify for every flag combination.",

          "## Setbacks, debugged as hypotheses",

          "A breadboard has no console. A crash shows up as a jumbled mess of " +
          "control-signal LEDs, each fault throwing the next into chaos. Because failures " +
          "cascade, the first visible symptom is rarely the cause. So I listed " +
          "hypotheses, ranked them by likelihood and cost to test, and eliminated them " +
          "one at a time.",

          "**Random flickering and corrupted values.** The instruction register latched " +
          "wrong values, and LEDs flickered at random.",

          "• Miswired input? I traced 200+ wires. Rejected.\n" +
          "• Bad chips? I had already burnt TTL chips by applying power in reverse, and " +
          "burnt LEDs that the tutorial wires to chip outputs without current-limiting " +
          "resistors; I replaced those with LEDs that have built-in resistors. Swapping " +
          "in fresh chips didn't fix it. Rejected.\n" +
          "• Clock timing? A race condition between the clock edge that latches the " +
          "instruction register and the signals feeding it. Confirmed. The flickering " +
          "was a downstream consequence.",

          "I fixed it by buffering and inverting the clock before it reached the " +
          "instruction register.",

          "**Wrong control signals on LDA and STA.** After I flashed new microcode, the load " +
          "and store instructions asserted the wrong control lines. I checked the " +
          "likeliest causes first: control wiring, short circuits, program entry. Only " +
          "after ruling those out did I check the microcode, where I had shifted a bit " +
          "by one on line 356, so LDA and STA turned on the control line next to the one " +
          "they needed.",

          "Finding it took so long because I re-checked the whole stack every time; I " +
          "had no record of which layers I had already verified. If I had kept one, I " +
          "could have started at the microcode.",

          "## What abstraction is worth",

          "Abstraction puts things in neat boxes and lets you focus on inputs and " +
          "outputs. As a software engineer, I never see parasitic capacitance, short " +
          "circuits, race conditions or uneven power distribution, because chip " +
          "designers and verification engineers handle them before the chip reaches me. " +
          "On the breadboard I had to handle them myself, and the boring parts, the ones " +
          "where I kept thinking \"when can I get this over with?\", were most of the work.",

          "So the first objective in engineering is to define your constraints before " +
          "you build infrastructure and patches you don't need. When my program crashes, " +
          "I don't want to wonder whether I wired an input wrong, whether power is uneven " +
          "across the board, or whether a chip has burnt out. Either you build a layer " +
          "of abstraction your future self can trust, or you build on someone else's and " +
          "stop worrying about what's beneath it. Isolated, verified layers keep " +
          "engineers sane.",

          "Perhaps, then, the dream of understanding how a computer works was only a " +
          "dream. Behind the buzzwords lie lifetimes of pedestrian work, failed " +
          "experiments, test faults and resourcefulness, and that is the bedrock of " +
          "innovation. There is no magic, only a chain of hardware and software " +
          "decisions, each chosen after hundreds, if not thousands, of trials and errors.",

          "## What a toy model can't teach",

          "• Scale. Sixteen bytes and hand-entered programs. How does an operating " +
          "system allocate resources and virtualize itself? How does a compiler lower a " +
          "language like C to assembly?\n" +
          "• Reliability. My design assumes every signal arrives. Real signals fault. " +
          "How do you detect and correct errors when a signal inevitably doesn't arrive, " +
          "or when radiation flips a bit in orbit?\n" +
          "• Bottlenecks. On my board, failures came from timing, power and logic. Real " +
          "systems add CPU-bound, memory-bound and I/O-bound limits, plus thermal " +
          "throttling, often several interlinked explanations at once, which means far " +
          "more hypotheses to rule out.\n" +
          "• Use cases. FPGAs, ASICs, AI accelerators, GPUs, telecom chips, embedded and " +
          "automotive control systems.",

          "The questions I started with now bore me. I'm less interested in how binary " +
          "runs on a processor and more interested in the layers above and below it. " +
          "That is the cost of understanding something: what I care about changes as " +
          "fast as I learn. Any pursuit, however novel, has diminishing returns once " +
          "you've internalized it, so I've moved on to the next layer.",

          "## From results to control",

          "In the beginning, all I wanted were results. In the end, all I want is " +
          "control: the ability to pinpoint each piece of the puzzle precisely enough to " +
          "work at the frontier of research and to explain ideas that had seemed hazy " +
          "before I'd read the literature. Building from the primitives made my " +
          "vocabulary more granular. I can move up and down the ladder of abstraction " +
          "and see four or five steps further than before, because I tested my ideas " +
          "against the hardware and threw out the ones that failed. If I had followed a " +
          "handed-down script, and parroted what a computer does on a low level the way " +
          "a stochastic parrot mimics human speech, knowledge would have been a lot " +
          "easier to accept, and perhaps the people who take that path are right. Maybe I’m just a fool who wants " +
          "to try fixing a broken world, and the realist is right in his nihilistic " +
          "pessimism. But to me, learning is an exercise in intellectual honesty: " +
          "rejecting what people assume is obviously true, and pursuing what piques my " +
          "curiosity.",
        ].join("\n\n"),
        facts: [
          ["RAM",       "16 bytes (4-bit address)"],
          ["ALU",       "8-bit add / subtract"],
          ["Control",   "2 EEPROMs"],
          ["Branching", "JMP · JZ · JC"],
          ["Clock",     "555 timer"],
        ],
        gallery: [
          { src: "projects/computer/fibonacci-program.jpg",    caption: "Fibonacci program" },
          { src: "projects/computer/fetch-decode-execute.jpg", caption: "Fetch, decode, execute" },
          { src: "projects/computer/control-signals.jpg",      caption: "Control signals" },
        ],
      },
      {
        title: "ranking classes",
        tab: "1D",
        subtitle: "listing classes based on how interesting they were + notes",
      },
    ],
  },
  {
    name: "books",
    label: "Pretrain-text",          // shown in the menu and title (experiment); links still use ?open=books
    columns: 6,
    radius: 1.5,
    color: "#f472b6",
    blurb: "feranno is on a mission to be culturally literate",
    // Tabs by when I read it, in the same serif year tabs as anime.
    // Move a book by changing its `tab`.
    tabs: ["past", "2026", "2027"],
    tabStyle: "index",
    tabTags: false,                 // don't print "( past )" under every cover
    items: [
      { tab: "past", title: "Educated",                image: "images/educated.jpg" },
      { tab: "past", title: "Feynman's Rainbow",       image: "images/feynmans-rainbow.jpg" },
      { tab: "2026", title: "Harvest",                 image: "images/harvest.jpg" },
      { tab: "past", title: "Know My Name",            image: "images/know-my-name.jpg" },
      { tab: "past", title: "Sapiens",                 image: "images/sapiens.jpg" },
      { tab: "past", title: "When Breath Becomes Air", image: "images/when-breath-becomes-air.jpg" },
      { tab: "2026", title: "One Child",               image: "images/one-child.jpg" },
    ],
  },
  {
    name: "photos",
    label: "Visual-generation",      // shown in the menu and title (experiment); links still use ?open=photos
    columns: 4,
    radius: 1.0,
    color: "#fbbf24",
    blurb: "Private, public. Onscreen, offscreen. Waking, dreaming.",
    // lines: one per line; then a lead-in (label) and a short list
    // blurb: {
    //   lines: [
    //     "i don't know how to respond when people ask how are you.",
    //     "because i feel so many emotions at once.",
    //   ],
    //   label: "here's what i know is likely true",
    //   list: ["i love food", "i love playing basketball", "i love traveling"],
    // },
    // layout "photos": a wall of photos at their own shapes, no titles on top.
    // Clicking one enlarges it with its caption.
    layout: "photos",
    items: [
      { image: "photos/01-soccer.jpg",             caption: "first kick" },
      { image: "photos/02-smoothies.jpg",          caption: "mango smoothies" },
      { image: "photos/03-cub-scouts.jpg",         caption: "cub scouts gift exchange" },
      { image: "photos/04-shanghai-tower.jpg",     caption: "oriental pearl tower, shanghai" },
      { image: "photos/05-skewers.jpg",            caption: "night market skewers" },
      { image: "photos/06-hawker-noodles.jpg",     caption: "hawker centre noodles" },
      { image: "photos/07-marina-bay.jpg",         caption: "marina bay, singapore" },
      { image: "photos/08-hawker-shells.jpg",      caption: "cockles and sea snails" },
      { image: "photos/09-rose-syrup.jpg",         caption: "nasi lemak and rose syrup" },
      { image: "photos/10-hor-fun.jpg",            caption: "hor fun" },
      { image: "photos/11-budapest-ice-cream.jpg", caption: "ice cream walk, budapest" },
      { image: "photos/12-basketball-rebound.jpg", caption: "going up for it" },
      { image: "photos/13-basketball-layup.jpg",   caption: "layup" },
      { image: "photos/14-basketball-line.jpg",    caption: "waiting in line" },
    ],
  },
  {
    name: "anime",
    label: "Pretrain-video",         // shown in the menu and title (experiment); links still use ?open=anime
    columns: 6,
    radius: 0.6,
    color: "#34d399",
    blurb: "Shows I love.",
    // Tabs by when I watched it. Move a show by changing its `tab`.
    tabs: ["past", "2026", "2027"],
    tabStyle: "index",              // "marks" (like projects), "index" or "shelves"; see practice/anime-tabs/
    tabTags: false,                 // don't print "( past )" under every poster
    // Anime, films and TV series share the tabs; anything that isn't anime
    // says its kind: `kind: "film"` or `kind: "series"`
    kinds: [{ name: "anime", label: "anime" }, { name: "film", label: "films" }, { name: "series", label: "series" }],
    items: [
      { tab: "past", title: "Frieren",                     image: "images/frieren.jpg", note: "beyond journey's end" },
      { tab: "past", title: "Mob Psycho 100",              image: "images/mob-psycho-100.jpg" },
      { tab: "past", title: "Cowboy Bebop",                image: "images/cowboy-bebop.jpg" },
      { tab: "past", title: "Mushishi",                    image: "images/mushishi.jpg" },
      { tab: "past", title: "Ping Pong the Animation",     image: "images/ping-pong-the-animation.jpg" },
      { tab: "past", title: "Vinland Saga",                image: "images/vinland-saga.jpg" },
      { tab: "past", title: "Made in Abyss",               image: "images/made-in-abyss.jpg" },
      { tab: "past", title: "Showa Genroku Rakugo Shinju", image: "images/showa-genroku-rakugo-shinju.jpg" },
      { tab: "past", title: "Orb",                         image: "images/orb.jpg" },
      { tab: "past", title: "Attack on Titan",             image: "images/attack-on-titan.jpg",
        note: "I rewatched Season 1 and wrote about it", noteHref: "2026/attack-on-titan-5-years-later.html" },
      { tab: "past", title: "Mushoku Tensei",              image: "images/mushoku-tensei.jpg" },
      { tab: "past", title: "Perfect Blue",                image: "images/perfect-blue.jpg" },
      { tab: "past", title: "The Tale of the Princess Kaguya", image: "images/tale-of-the-princess-kaguya.jpg" },
      { tab: "past", title: "Tokyo Godfathers",            image: "images/tokyo-godfathers.jpg" },
      { tab: "past", title: "Your Name",                   image: "images/your-name.jpg" },
      { tab: "past", title: "Akame ga Kill!",              image: "images/akame-ga-kill.jpg" },
      { tab: "past", title: "Chainsaw Man",                image: "images/chainsaw-man.jpg" },
      { tab: "past", title: "Chihayafuru",                 image: "images/chihayafuru.jpg" },
      { tab: "past", title: "Cyberpunk: Edgerunners",      image: "images/cyberpunk-edgerunners.jpg" },
      { tab: "past", title: "Death Note",                  image: "images/death-note.jpg" },
      { tab: "past", title: "Erased",                      image: "images/erased.jpg" },
      { tab: "past", title: "Fullmetal Alchemist: Brotherhood", image: "images/fullmetal-alchemist-brotherhood.jpg" },
      { tab: "past", title: "Future Diary",                image: "images/future-diary.jpg" },
      { tab: "past", title: "Great Teacher Onizuka",       image: "images/great-teacher-onizuka.jpg" },
      { tab: "past", title: "Haikyu!!",                    image: "images/haikyuu.jpg" },
      { tab: "past", title: "Hajime no Ippo",              image: "images/hajime-no-ippo.jpg" },
      { tab: "past", title: "Hunter x Hunter (2011)",      image: "images/hunter-x-hunter-2011.jpg" },
      { tab: "past", title: "Kaguya-sama: Love Is War",    image: "images/kaguya-sama-love-is-war.jpg" },
      { tab: "past", title: "Kuroko's Basketball",         image: "images/kuroko-no-basket.jpg" },
      { tab: "past", title: "Legend of the Galactic Heroes", image: "images/legend-of-the-galactic-heroes.jpg" },
      { tab: "past", title: "Monster",                     image: "images/monster.jpg" },
      { tab: "past", title: "Naruto",                      image: "images/naruto.jpg" },
      { tab: "past", title: "Naruto Shippuden",            image: "images/naruto-shippuden.jpg" },
      { tab: "past", title: "Neon Genesis Evangelion",     image: "images/neon-genesis-evangelion.jpg" },
      { tab: "past", title: "One Piece",                   image: "images/one-piece.jpg" },
      { tab: "past", title: "Oshi no Ko",                  image: "images/oshi-no-ko.jpg" },
      { tab: "past", title: "Re:Zero",                     image: "images/re-zero.jpg" },
      { tab: "past", title: "Run with the Wind",           image: "images/run-with-the-wind.jpg" },
      { tab: "past", title: "Steins;Gate",                 image: "images/steins-gate.jpg" },
      { tab: "past", title: "Sword Art Online",            image: "images/sword-art-online.jpg" },
      { tab: "past", title: "The Promised Neverland",      image: "images/the-promised-neverland.jpg" },
      { tab: "past", title: "The Tatami Galaxy",           image: "images/the-tatami-galaxy.jpg" },
      { tab: "past", title: "Your Lie in April",           image: "images/your-lie-in-april.jpg" },
      { tab: "2026", title: "Classroom of the Elite",      image: "images/classroom-of-the-elite-s1.jpg" },
      { tab: "2026", title: "Re:Zero Season 4",            image: "images/re-zero-s4.jpg" },

      // films (brought back from the old movies section)
      { tab: "past", kind: "film", title: "2001: A Space Odyssey", image: "images/2001-a-space-odyssey.png" },
      { tab: "past", kind: "film", title: "Darkest Hour",          image: "images/darkest-hour.jpg" },
      { tab: "2026", kind: "film", title: "Decision to Leave",     image: "images/decision-to-leave.jpg" },
      { tab: "2026", kind: "film", title: "Drive My Car",          image: "images/drive-my-car.jpg" },
      { tab: "past", kind: "film", title: "Dunkirk",               image: "images/dunkirk.jpg" },
      { tab: "2026", kind: "film", title: "Evil Does Not Exist",   image: "images/evil-does-not-exist.jpg" },
      { tab: "2026", kind: "film", title: "F for Fake",            image: "images/f-for-fake.jpg" },
      { tab: "2026", kind: "film", title: "Fallen Angels",         image: "images/fallen-angels.jpg" },
      { tab: "past", kind: "film", title: "Inception",             image: "images/inception.jpg" },
      { tab: "2026", kind: "film", title: "Memento",               image: "images/memento.jpg" },
      { tab: "past", kind: "film", title: "Mickey 17",             image: "images/mickey-17.jpg" },
      { tab: "past", kind: "film", title: "Oppenheimer",           image: "images/oppenheimer.jpg" },
      { tab: "past", kind: "film", title: "Parasite",              image: "images/parasite.jpg" },
      { tab: "2026", kind: "film", title: "Perfect Days",          image: "images/perfect-days.jpg" },
      { tab: "2026", kind: "film", title: "Pulp Fiction",          image: "images/pulp-fiction.jpg" },
      { tab: "past", kind: "film", title: "Star Wars",             image: "images/star-wars.jpeg" },
      { tab: "past", kind: "series", title: "Breaking Bad",          image: "images/breaking-bad.jpg" },
      { tab: "past", kind: "series", title: "Better Call Saul",      image: "images/better-call-saul.jpg" },
      { tab: "past", kind: "series", title: "Reply 1988",            image: "images/reply-1988.jpg" },
      { tab: "past", kind: "series", title: "When Life Gives You Tangerines", image: "images/when-life-gives-you-tangerines.jpg" },
    ],
  },
  {
    name: "thoughts",
    label: "Thoughts",               // the menu and the page title
    radius: 0.3,
    color: "#f87171",
    items: [],
    body: [
      { text: ["I am obsessed with ", { text: "character analysis", href: "2026/article.html" }] },
      { heading: "Writing" },
      { list: [
        { text: "Ging's Unrivaled Genius", href: "2026/gings-unrivaled-genius.html" },
        { text: "Letters to Yvonne", href: "2026/letters.html" },
        { text: "Reflecting on Attack on Titan 5 Years Later", href: "2026/attack-on-titan-5-years-later.html" },
      ] },
      { heading: "Collections" },
      { collections: [
        { text: "Lists", href: "lists/", sub: "things I like" },
        { text: "Imagination", href: "imagination/", sub: "pictures that stay with me" },
      ] },
    ],
  },
];
