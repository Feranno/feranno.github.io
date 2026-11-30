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
//             slides           [{ src, caption }]: the detail view slides
//                              through them in the poster's place
//             diagram: "sap1"  boxes over the video and the clock stepper
//                              under it (js/sap1.js)
//             link             { text, href } shown after the note
//           In a note, "\n\n" starts a new paragraph, "## " a subheading,
//           and "**words**" are bold.
//   columns how many columns the cards stack in (3 on small screens)
//   tabs    optional filters above the cards; each item picks one with `tab`
//   layout  optional. "photos" shows items as { image, caption } photos
//           in a wall, each opening full size on click.
//           A photo with percolate: [{ image, caption }, ...] opens as usual;
//           then each click on the large copy seeps the next picture through
//           it (js/percolate.js), and once back on the photo, a click closes it.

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
        subtitle: "A working 8-bit computer, built on breadboards from TTL logic chips, to learn how a computer works from the ground up.",
        diagram: "sap1",
        // One paragraph per array entry; they're joined with a blank line between them.
        // "## " starts a subheading, "**words**" are bold, and "\n" inside an
        // entry breaks the line (the bullet lists).
        note: [
          "## Overview",

          "In the beginning, all I wanted were results. I wanted to understand how " +
          "computers work. What does it mean for a machine to be Turing complete? How " +
          "can one general-purpose computer run vastly different programs?",

          "Intro programming classes never answered this. Whenever the discussion " +
          "turned to how a high-level language becomes binary, the instructor waved it " +
          "away: treat the compiler as a black box for now. Books like Charles " +
          "Petzold's Code explain what's inside the box. I wanted to build it.",

          "SAP-1 (\"simple as possible\") is a design by Albert Paul Malvino, built here " +
          "by following Ben Eater's 8-bit computer series. It has:",

          "• 16 bytes of memory\n" +
          "• 11 instructions\n" +
          "• an 8-bit adder/subtractor with carry and zero flags\n" +
          "• a clock you can run at about 0.1–200 Hz or step by hand\n" +
          "• a four-digit display for output",

          "You program it by flipping DIP switches, one byte at a time.",

          "## Architecture",

          "Every part of the computer connects to one shared 8-bit **bus**: eight wires " +
          "that carry one byte at a time. On each clock tick, exactly one part puts a " +
          "value on the bus, and one or more parts read it. The **control logic** " +
          "decides which ones.",

          "**Clock.** A 555 timer chip that sends a steady on/off pulse. Every part " +
          "acts on the clock's rising edge, so the whole machine moves in lockstep. A " +
          "switch selects between free-running and stepping one pulse per button press.",

          "**Program counter.** A 4-bit counter that holds the address of the next " +
          "instruction. It counts up by one after each fetch. A jump instruction " +
          "overwrites it with a new address.",

          "**Memory address register.** Holds the address RAM should read or write. It " +
          "takes its value from the bus.",

          "**RAM.** 16 bytes. Instructions and data live in the same memory, which is " +
          "what makes this a von Neumann machine. In program mode, DIP switches set the " +
          "address and the value. In run mode, RAM is controlled by the computer.",

          "**Instruction register.** Holds the instruction being run. Its top 4 bits " +
          "(the opcode) go to the control logic. Its bottom 4 bits (the operand, an " +
          "address or a number) can go onto the bus.",

          "**A and B registers.** Two 8-bit registers, each a row of flip-flops. A is " +
          "the main working register. B holds the second number for the ALU.",

          "The first time I read how a D flip-flop is built, I felt I had unlocked a " +
          "world that had stood in front of me for years. A flip-flop stores one bit " +
          "and holds it until the clock tells it to change. Memory had always felt " +
          "personal: where I left my toothbrush, who I am, the habits I've internalized " +
          "without thinking. Here it is just state, moved across a bus one clock edge " +
          "at a time.",

          "**ALU.** Two 74LS283 4-bit adders chained into an 8-bit adder. It always " +
          "computes A + B. To subtract, XOR gates flip B's bits and the carry-in adds " +
          "one, which gives A − B in two's complement.",

          "**Flags register.** Two bits saved from the ALU: carry (the sum went past " +
          "255) and zero (the result was 0). The conditional jumps read them.",

          "**Output register and display.** OUT copies A into this register. A small " +
          "EEPROM converts the number into segments for four seven-segment digits. A " +
          "fast counter lights one digit at a time, quickly enough that all four look " +
          "lit.",

          "**Control logic.** A microstep counter plus two AT28C16 EEPROMs. The EEPROMs " +
          "are a lookup table: given the opcode, the current step and the flags, they " +
          "output 16 control lines that tell every part what to do on the next tick. " +
          "Changing an instruction means reprogramming the EEPROMs, not rewiring the " +
          "board.",

          "## ISA",

          "Each instruction is one byte: a 4-bit opcode and a 4-bit operand.",

          "• **NOP** does nothing.\n" +
          "• **LDA addr** loads A from memory.\n" +
          "• **ADD addr** loads B from memory, then A = A + B.\n" +
          "• **SUB addr** loads B from memory, then A = A − B.\n" +
          "• **STA addr** stores A into memory.\n" +
          "• **LDI n** loads the number n (0–15) into A.\n" +
          "• **JMP addr** jumps to an address.\n" +
          "• **JC addr** jumps if the carry flag is set.\n" +
          "• **JZ addr** jumps if the zero flag is set.\n" +
          "• **OUT** shows A on the display.\n" +
          "• **HLT** stops the clock.",

          "A flags register latches the ALU's carry and zero bits, and JC and JZ branch " +
          "on them. With conditional jumps, the machine is Turing complete apart from " +
          "its memory limit: given enough RAM, it could compute anything any computer " +
          "can. A general computing machine has serious downstream consequences. One " +
          "machine can run any program, we can separate hardware from software. A " +
          "computer stops being only a calculator, a cipher machine or a " +
          "differential-equation solver, and becomes whatever its software says, " +
          "including human interfaces its hardware designers never imagined.",

          "## Execution",

          "Each instruction takes five clock ticks, T1 to T5. The first two are the " +
          "same for every instruction. This is the **fetch**:",

          "• **T1:** the program counter puts its address on the bus; the memory " +
          "address register reads it.\n" +
          "• **T2:** RAM puts the instruction on the bus; the instruction register " +
          "reads it; the program counter counts up.",

          "T3 to T5 **execute** the instruction. For example, ADD 15:",

          "• **T3:** the instruction register puts 15 on the bus; the memory address " +
          "register reads it.\n" +
          "• **T4:** RAM puts the byte at address 15 on the bus; B reads it.\n" +
          "• **T5:** the ALU puts A + B on the bus; A reads it, and the flags register " +
          "saves carry and zero.",

          "Then the step counter resets and the next fetch begins.",

          "The 16 control lines behind those steps:",

          "• **HLT** halt the clock\n" +
          "• **MI** memory address register in\n" +
          "• **RI / RO** RAM in / out\n" +
          "• **II / IO** instruction register in / out\n" +
          "• **AI / AO** A in / out\n" +
          "• **BI** B in\n" +
          "• **ΣO** ALU out\n" +
          "• **SU** subtract\n" +
          "• **OI** output register in\n" +
          "• **CE / CO** program counter enable / out\n" +
          "• **J** jump (load the program counter)\n" +
          "• **FI** flags in",

          "## Program",

          "The test program counts up to 255, then back down to 0, forever:",

          "• **0: OUT** show A\n" +
          "• **1: ADD 15** A = A + 1\n" +
          "• **2: JC 4** past 255? start counting down\n" +
          "• **3: JMP 0**\n" +
          "• **4: SUB 15** A = A − 1\n" +
          "• **5: OUT**\n" +
          "• **6: JZ 0** reached 0? start counting up\n" +
          "• **7: JMP 4**\n" +
          "• **15: 1** the constant 1",

          "It uses the ALU, both flags and both conditional jumps, so if it runs, most " +
          "of the machine works.",

          "## Debugging",

          "A breadboard has no error messages. A crash looks like control-signal LEDs " +
          "flashing in a jumbled mess. Failures cascade, so the first thing that looks " +
          "wrong is rarely the cause. I listed possible causes, tested the cheapest " +
          "likely ones first, and ruled them out one at a time.",

          "**Random flickering.** The instruction register was latching wrong values.",

          "• Miswired input? I traced 200+ wires. No.\n" +
          "• Bad chips? I had burnt some TTL chips by connecting power backwards, and " +
          "burnt LEDs that the tutorial wires without resistors (I replaced those with " +
          "LEDs that have resistors built in). Fresh chips didn't fix it. No.\n" +
          "• Clock timing? Yes. The clock edge that latches the instruction register " +
          "raced the signals feeding it.",

          "I fixed it by buffering and inverting the clock before it reached the " +
          "instruction register.",

          "**Wrong control signals on LDA and STA.** After I flashed new microcode, the " +
          "load and store instructions asserted the wrong control lines. I checked the " +
          "likeliest causes first: control wiring, short circuits, program entry. Only " +
          "after ruling those out did I check the microcode, where I had shifted a bit " +
          "by one on line 356, so LDA and STA turned on the control line next to the " +
          "one they needed.",

          "Finding it took so long because I re-checked the whole stack every time; I " +
          "had no record of which layers I had already verified. If I had kept one, I " +
          "could have started at the microcode.",

          "## The unreasonable effectiveness of abstraction",

          "As a software engineer, I never see parasitic capacitance, short circuits, " +
          "race conditions or uneven power, because chip designers and verification " +
          "engineers handle them before the chip reaches me. On the breadboard I had to " +
          "handle them myself, and the boring parts, the ones where I kept thinking " +
          "\"when can I get this over with?\", were most of the work. Isolated, verified " +
          "layers are what keep engineers sane: you build one your future self can " +
          "trust, or you build on someone else's and stop worrying about what's beneath " +
          "it.",

          "## Next steps",

          "A toy computer leaves out most of what makes real ones hard:",

          "• **Scale.** How does an operating system share a machine between programs? " +
          "How does a compiler turn C into assembly?\n" +
          "• **Reliability.** This design assumes every signal arrives. How do real " +
          "systems detect and fix a flipped bit, for example from radiation in orbit?\n" +
          "• **Bottlenecks.** Real systems slow down because of the CPU, memory, I/O or " +
          "heat, often several at once.\n" +
          "• **Other chips.** FPGAs, ASICs, AI accelerators, GPUs, telecom chips, " +
          "embedded and automotive controllers.",

          "## Conclusion",

          "There is no magic in a computer, only a chain of hardware and software " +
          "decisions, each chosen after hundreds of trials and errors. In the " +
          "beginning, all I wanted were results. In the end, all I want is control: the " +
          "ability to pinpoint each piece of the puzzle precisely enough to work on " +
          "infrastructure and to explain ideas that used to seem hazy.",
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
        title: "CPU vs GPU",
        tab: "2D",
        image: "projects/cpu-vs-gpu/cover.jpg",   // the step-through mid-frame: 1 pixel on the CPU, 128 on the GPU
        subtitle: "Three programs, stepped through on a CPU and a GPU.",
        note: [
          "## Overview",
          "My tiny CPU ran Fibonacci and counted from 255 down to 0: one instruction after another, each " +
          "waiting for the last. Here I run the jobs GPUs were actually built for, rendering a frame and " +
          "training a neural network, next to a serial job a GPU is bad at. Every number on the diagram is " +
          "really computed. Step through with the buttons or the ← → keys.",
        ].join("\n\n"),
        link: { text: "open the step-through", href: "cpu-vs-gpu/" },   // the page: cpu-vs-gpu/index.html
        facts: [
          ["CPU", "server core"],
          ["GPU", "NVIDIA H100"],
        ],
        gallery: [
          { src: "projects/cpu-vs-gpu/warp-divergence.jpg", caption: "Warp divergence" },
          { src: "projects/cpu-vs-gpu/tensor-core.jpg",     caption: "Tensor Core" },
          { src: "projects/cpu-vs-gpu/fibonacci.jpg",       caption: "Fibonacci" },
        ],
      },
      {
        title: "sphere palettes",
        tab: "2D",
        image: "projects/sphere-palettes/original.jpg",   // also the first slide
        subtitle: "Three palettes I made for the spheres, next to the original.",
        note: [
          "I made three palettes for the spheres on this site and set each beside the original. Each one " +
          "arranges colour differently: it uses neutral metals, related greens, or one blue that darkens step " +
          "by step. Point at the palette name in the top-right corner to try them.",
          "**Original · cell biology**\n" +
          "Each section glows in its own saturated colour against deep navy, as stained cells glow under a " +
          "fluorescence microscope.",
          "**A · Apple · Titanium**\n" +
          "I took the neutral metals Apple finishes its hardware in: Starlight, Silver, Natural Titanium, " +
          "Space Gray, Blue Titanium and Midnight. They sit on the near-black that apple.com uses. I hold " +
          "colour back for one moment: when you point at a sphere, it turns Apple's link blue, which tells " +
          "you that you can click it.",
          "**B · Michiyo Yasuda · Forest**\n" +
          "I drew on the summer woods of My Neighbor Totoro. The greens shade from sunlit leaf to deep " +
          "camphor shadow, and one evening gold glows at the core, all on night-forest green. Yasuda mixed " +
          "her own in-between paints to match what each scene held; I did the same, and added gold dots " +
          "that drift like fireflies.",
          "**C · both · Sea glass**\n" +
          "One blue-green darkens step by step, from pale sea glass on the outside to deep water at the " +
          "core. I started from Bondi Blue, which Apple took from a piece of beach glass for the first iMac, " +
          "and from Yasuda's soft seas and skies. The spheres glow more strongly here, so they look as " +
          "translucent as that iMac's shell.",
        ].join("\n\n"),
        // the detail view slides through these instead of showing one poster (js/panel.js)
        slides: [
          { src: "projects/sphere-palettes/original.jpg", caption: "Original" },
          { src: "projects/sphere-palettes/titanium.jpg", caption: "Titanium" },
          { src: "projects/sphere-palettes/forest.jpg",   caption: "Forest" },
          { src: "projects/sphere-palettes/seaglass.jpg", caption: "Sea glass" },
        ],
      },
      {
        title: "ranking classes",
        tab: "1D",
        image: "projects/classes/cover.jpg",  // Raphael, The School of Athens (public domain)
        subtitle: "listing classes based on how interesting they were + notes",
        note: "open the ranking",
        noteHref: "classes/",       // the page: classes/index.html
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
      { image: "photos/13-basketball-layup.jpg",   caption: "layup",
        // enlarged, each click percolates the next picture through it, then back to the layup
        percolate: [
          { image: "photos/13b-russell.jpg", caption: "russell" },
          { image: "photos/13c-fujino.jpg",  caption: "ayumu fujino" },
        ] },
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
    tabStyle: "index",              // "marks" (like projects), "index" or "shelves"; see showTabs in js/panel.js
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
        { text: "The 4Cs", href: "2026/4cs.html", sub: "how i revise my writing" },
      ] },
    ],
  },
];
