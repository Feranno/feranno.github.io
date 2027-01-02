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
//             embed            a page (e.g. "projects/x/step/") that plays in the detail
//                              view at the card's full width, 16:9, the text under it
//             subtitle         one line under the title
//             facts            [label, value] pairs
//             gallery          [{ src, caption }], click to enlarge
//             pdfs             [{ text, href }] links under the gallery
//             slides           [{ src, caption }]: the detail view slides
//                              through them in the poster's place; a slide can be
//                              { video, poster, caption } instead
//             diagram: "sap1"  boxes over the video and the clock stepper
//                              under it (js/sap1.js)
//             scroll           2 scrolls the detail view twice as fast
//             link             { text, href } shown after the note, or a list of them;
//                              add note: "..." for a line under the link
//           In a note, "\n\n" starts a new paragraph, "## " a subheading,
//           and "**words**" are bold.
//   columns how many columns the cards stack in (3 on small screens)
//   tabs    optional filters above the cards; each item picks one with `tab`
//   layout  optional. "photos" shows items as { image, caption } photos
//           in a wall, each opening full size on click.
//           A photo with percolate: [{ image, caption }, ...] opens as usual;
//           then each click on the large copy seeps the next picture through
//           it (js/percolate.js), and once back on the photo, a click closes it.

import { PEEL, linked } from "./captain-words.js";   // Feranno's exact captions: change them there, never here

const SECTION_LIST = [
  {
    name: "about",
    label: "About",                  // the menu and the page title
    radius: 3.2,
    color: "#7dd3fc",
    items: [],
    // Text laid out in the panel instead of cards. One block per group:
    //   { lead, text }       a short first line, then a paragraph
    //                        text can also mix in links:
    //                        ["see ", { text: "this page", href: "lettertoyvonne/article" }]
    //   { label, list }      a lead-in line, then one bullet per item
    //   { label, inline }    a lead-in line, then one bullet with the items separated by commas
    //   { label, numbered }  a lead-in line, then a numbered list
    //   { image, alt }       a picture, the full width of the text
    body: [
      { text: PEEL.about },
      { text: [{ text: "more →", href: "about" }] },
      { text: "The things which we discard, thinking them as secondary, may be that which is most precious to us." },
    ],
  },
  {
    name: "projects",
    label: "Blog",                   // the menu and the tab title; its address is in js/routes.js (old ?open=projects links still land)
    layout: "profile",               // ekzhang.com/projects style: contents band, then one section per project
    columns: 3,
    radius: 2.2,
    color: "#a78bfa",
    blurb: PEEL.projects,
    // No filter row. Each project still names a `tab` (1D–4D); add
    // tabs: ["1D", "2D", "3D", "4D"] here to bring the row back.
    tabTags: false,                  // and don't print "( 3D )" under every card
    items: [
      {
        tone: "serious", title: "beyond-tinygpu",
        text: "beyond-tinygpu", tab: "3D", sortDate: "2026-12-28", cardDate: "December 29, 2026", keepTitleCase: true, linkText: "Document",
        image: "projects/beyond-tinygpu/cover.jpg",
        noteHref: "projects/beyond-tinygpu/",
        subtitle: "Keeping the ALUs Busy: Expanding the Die Area with Hardware Optimizations",
      },
      {
        tone: "serious", title: "building a computer, carefully",
        text: "computer",                                     // the projects page text: projects/text/computer.txt
        tab: "3D",
        sortDate: "2026-11-26",                              // orders the projects page, newest first (not shown)
        scroll: 2,                                           // a long page: scrolls twice as fast
        image: "projects/computer/cover.jpg",                // card cover
        video: "projects/computer/conditional-jump-1080p.mp4", // replaces the poster in the detail view
        poster: "projects/computer/video-poster-1080p.jpg", // still frame shown before the video loads
        citations: { 1: "(Petzold, 2000)", 2: "(Eater, 2016)", 3: "(Wikipedia, 1960s)", 4: "(Shambaugh, 2018)" },
        referenceUrls: { 1: "https://www.codehiddenlanguage.com/", 2: "https://eater.net/8bit", 3: "https://en.wikipedia.org/wiki/Margaret_Hamilton_(software_engineer)", 4: "https://theshamblog.com/programs-and-more-commands-for-the-ben-eater-8-bit-breadboard-computer/" },
        subtitle: "There Is No Magic: Building an 8-Bit Computer from TTL Logic",
        cardDate: "November 30, 2026", date: "November 30, 2026",                  // shown under the subtitle as "Date: …"
        diagram: "sap1",
        // One paragraph per array entry; they're joined with a blank line between them.
        // "## " starts a subheading, "**words**" are bold, and "\n" inside an
        // entry breaks the line (the bullet lists).
        note: [
          "[[toc]]",
          "## Overview",
          "I was introduced to Code: The Hidden Language of Hardware and Software my junior year of high school by TW, my digital electronics teacher.[1] Since reading the first few chapters, the thought of building a simple computer from scratch has been lingering in the back of my mind.",
          "This will not be an essay on how to build one yourself, nor will we delve into the history that led to the advancement of computers. Instead, I hope to provide an insight that has guided me through this process, and perhaps a few examples to illustrate how it works in practice.",
          "In the beginning, all you want are results. In the end, all you want is control. And it turns out the most effective way to do this is to wrestle with data primitives yourself, and develop for yourself increasingly useful abstractions along the way.",
          "If you’ve taken an intro to programming class, you’ll likely find it unsatisfying whenever the instructor glosses over the mechanism for how binary gets executed by the computer. Usually there’s some discussion of data primitives, conditionals, loops, functions, and object oriented design, and then you do some arithmetic with 4-bit binary numbers. But beyond that, the process of turning a programming language like Python into assembly is obscured into a black box, and the process of turning binary into something the computer runs is even less understood.",
          "But I didn’t do anything about it. The black box annoyed me, but I was thinking about how to survive my APCS class and juggle other club commitments. So when I encountered digital logic simulations the following year, I remembered my frustrations and decided that I’ll do something about it. At the time, I stumbled across Ben Eater’s tutorial series.[2] And with that, the pieces I needed fell into place, where the idea would ferment for another two years until I took action. Halfway through the class in March, COVID hit and this project was shelved for another year and a half.",
          "There were two guiding lights that helped me push through the myopic details. I wanted to understand what Turing Completeness meant. I also wanted to understand the von Neumann architecture on an intimate level, beyond pretty diagrams. To state simply, what do you mean we can theoretically construct an imaginary machine capable of computing any computable sequence, and how can we construct a general purpose computer with the separation of hardware and software?",
          "I argue that having an end-goal in sight was instrumental to making progress on this thing. My goal didn’t have to be conventional or big, I just needed a curiosity that I couldn’t let go of. Throughout the course of making this computer, I wanted to give up 70-80 times. I spent more time debugging this computer than building it. Probably 2-3 times more time debugging and testing and buying new parts for broken or burned pieces than actually building the thing. Because I’m not writing a cpu in verilog, when something breaks, I have to consider: did I wire something to the wrong input/output, did I burn a logic gate inside a chip, is the light not lighting up because the program is wrong or because I didn’t distribute enough power to the breadboard or because the led lights that I bought actually got burnt and I need to get ones with resistors built inside them. Typically, I’ve learned to give up after 2-3 hours of getting nowhere trying to find the bug, and then discover a new way of looking at things the next day when I revisit.",
          "SAP-1 (\"simple as possible\") is a computer architecture design by Albert Paul Malvino, and the implementation by Ben Eater's 8-bit computer series follows this architecture. On a high-level, you have:",
          "• 16 bytes of memory\n• 11 instructions\n• an 8-bit adder/subtractor with carry and zero flags\n• a clock you can run at about 0.1–200 Hz or step by hand\n• a four-digit display for output",
          "You program it by flipping two 4-bit DIP switches combined to form one byte of one of eleven custom instructions encoded in our EEPROM.",
          "## Architecture",
          "Every part of the computer connects to one shared 8-bit bus: eight wires that carry one byte at a time. On each clock tick, exactly one part puts a value on the bus, and one or more parts read it. The control logic decides which ones.",
          "**Clock.** A 555 timer chip that sends a steady on/off pulse. Every part acts on the clock's rising edge, so the whole machine moves in lockstep. A switch selects between free-running and stepping one pulse per button press.",
          "**Program counter.** A 4-bit counter that holds the address of the next instruction. It counts up by one after each fetch. A jump instruction overwrites it with a new address.",
          "**Memory address register.** Holds the address RAM should read or write. It takes its value from the bus.",
          "**RAM.** 16 bytes. Instructions and data live in the same memory, which is what makes this a von Neumann machine. In program mode, DIP switches set the address and the value. In run mode, RAM is controlled by the computer.",
          "**Instruction register.** Holds the instruction being run. Its top 4 bits (the opcode) go to the control logic. Its bottom 4 bits (the operand, an address or a number) go onto the bus.",
          "**A and B registers.** Two 8-bit registers, each a row of flip-flops. A is the main working register. B holds the second number for the ALU.",
          "The first time I read about how D-flip flops were constructed I felt like I had unlocked a hidden world that stood in front of me for years. Because to me, it meant that anything I can think of could be permanently inscribed into memory. Any information could be encapsulated into electrical signals, moving from A to B. This was a revelation to me. I wake up and brush my teeth. Somewhere in my memory, I remember where I put my toothbrush. I remembered how to put toothpaste onto my tooth brush, and I remember for how long I should brush my teeth - to put slightly less pressure on the teeth so the blinking red light doesn’t turn on so as not to damage the gum. This requires lifting my hand, moving up and down precisely at the right speed, at the right angles, and roughly keeping track of time in my head. I never thought about how my brain consolidates memory, it just does. It works, by default. My arms move on their own. My hands move by default. Both short term and long-term. And programming memory, something so personal and intimate, how I wake up and remember who I am, a student, a son, the different performativity in roles across different social environments, survival strategies I’ve internalized out of habit, loading these things into physical hardware seemed alien to me at the time. I felt as though I were imparting a part of what is so intimately human into a machine. D-flip flops created the possibility of storing states, and moving states from one part of the computer to another, creating memory that could be altered.",
          "**ALU.** Two 74LS283 4-bit adders chained into an 8-bit adder. It always computes A + B. To subtract, XOR gates flip B's bits and the carry-in adds one, which gives A − B in two's complement.",
          "**Flags register.** Two bits saved from the ALU: carry (the sum went past 255) and zero (the result was 0). The conditional jumps read them.",
          "**Output register and display.** OUT copies A into this register. A small EEPROM converts the number into segments for four seven-segment digits. A fast counter lights one digit at a time, quickly enough that all four look lit.",
          "**Control logic.** A microstep counter plus two AT28C16 EEPROMs. The EEPROMs are a lookup table: given the opcode, the current step and the flags, they output 16 control lines that tell every part what to do on the next tick. Changing an instruction means reprogramming the EEPROMs, not rewiring the board.",
          "## ISA",
          "Each instruction is one byte: a 4-bit opcode and a 4-bit operand.",
          "• **NOP** does nothing.\n• **LDA addr** loads A from memory.\n• **ADD addr** loads B from memory, then A = A + B.\n• **SUB addr** loads B from memory, then A = A − B.\n• **STA addr** stores A into memory.\n• **LDI n** loads the number n (0–15) into A.\n• **JMP addr** jumps to an address.\n• **JC addr** jumps if the carry flag is set.\n• **JZ addr** jumps if the zero flag is set.\n• **OUT** shows A on the display.\n• **HLT** stops the clock.",
          "A flags register latches the ALU's carry and zero bits, and JC and JZ branch on them. With conditional jumps, the machine is Turing complete apart from its memory limit: given enough RAM, it could compute anything any computer can. A general computing machine has serious downstream consequences. One machine can run any program, so we can separate hardware from software. A computer stops being only a calculator, a cipher machine or a differential-equation solver, and becomes whatever its software says, including human interfaces its hardware designers never imagined.",
          "There are several constraints of this system looking back. Can’t scale. This computer is stuck to breadboards, wires, and physical registers. No operating system. Can’t run concurrent programs. People have to program 11010100 manually by hand. One program at a time. Perhaps because I see all these constraints looking back, I’m super interested in how an operating system works. The genius of the people who designed the architecture for a computer, was how to make it more functional for people to use. The jump from seeing logical gates, D-flip flips, RAM, registers, EEPROMS, and knowing how to arrange them in such a way that gives way to von Neumann architecture is a jump in creativity. Computer architecture is very much a lesson in interaction design. But just as people working on computers in the 1960s thought we’ve reached the limits of a computer with designing hardware constraints, Margaret Hamilton[3] introduced the term “software engineering” during the early Apollo missions and contributed in writing code for the world’s first portable computer.",
          "## Fetch, Decode, Execute Cycle",
          "Each instruction makes five clock ticks, T1 to T5. The first two are the same for every instruction. This is the fetch:",
          "• **T1:** the program counter puts its address on the bus; the memory address register reads it.\n• **T2:** RAM puts the instruction on the bus; the instruction register reads it; the program counter counts up.",
          "T3 to T5 executes the instruction. For example, ADD 15:",
          "• **T3:** the instruction register puts 15 on the bus; the memory address register reads it.\n• **T4:** RAM puts the byte at address 15 on the bus; B reads it.\n• **T5:** the ALU puts A + B on the bus; A reads it, and the flags register saves carry and zero.",
          "Then the step counter resets and the next fetch begins.",
          "The 16 control signals behind those steps:",
          "• **HLT** halt the clock\n• **MI** memory address register in\n• **RI / RO** RAM in / out\n• **II / IO** instruction register in / out\n• **AI / AO** A in / out\n• **BI** B in\n• **ΣO** ALU out\n• **SU** subtract\n• **OI** output register in\n• **CE / CO** program counter enable / out\n• **J** jump (load the program counter)\n• **FI** flags in",
          "## Program",
          "The test program counts up to 255, then back down to 0, forever:",
          "• **0: OUT** show A\n• **1: ADD 15** A = A + 1\n• **2: JC 4** past 255? start counting down\n• **3: JMP 0**\n• **4: SUB 15** A = A − 1\n• **5: OUT**\n• **6: JZ 0** reached 0? start counting up\n• **7: JMP 4**\n• **15: 1** the constant 1",
          "It uses the ALU, both flags and both conditional jumps, so if it runs, most of the machine works.",
          "## Debugging",
          "Debugging this thing was a nightmare. A breadboard has no error messages, so a typical crash looks like control-signal LEDs flashing in a jumbled mess. Failures cascade, so the first thing that looks wrong is rarely the cause. ",
          "I listed possible causes, tested the cheapest likely ones first, and ruled them out one at a time.",
          "There was one time where, after some random flickering, the instruction register was latching wrong values.",
          "• Miswired input? I traced 200+ wires. No.\n• Bad chips? I had burnt some TTL chips by connecting power backwards, and burnt LEDs that the tutorial wires without resistors (I replaced those with LEDs that have resistors built in). Fresh chips didn't fix it. No.\n• Clock timing? Yes. The clock edge that latches the instruction register raced the signals feeding it.",
          "I fixed it by buffering and inverting the clock before it reached the instruction register.",
          "Finding each bug took so long because I had to re-check the whole stack every time. I had no record of which layers I had already verified. Sometimes I’d look at my written assembly code, then after configuring the hardware a bunch of times, I’d realize that I’d written my code for my microinstructions into the EEPROM wrong. This leads me to the next paradigm, which is part of the reason why we separate hardware and software, RTL design and design verification, is to work at scale. The cost of debugging through the entire stack is unsustainable. It is as if you are tasked to find and thread a single needle in a terrain of millions of needles through trial and error.",
          "## the unreasonable effectiveness of abstraction",
          "As a software engineer, I never see parasitic capacitance, short circuits, race conditions or uneven power distribution, because chip designers and verification engineers handle them before the chip reaches me. On the breadboard I had to handle them myself, and the boring parts, the ones where I kept thinking \"when can I get this over with?\", is actually where most of the work is done. That is where we develop our expertise, and can help guide others where they can’t see far enough. Isolated, verified layers are what keep engineers sane: we build one our future self can trust, or we build abstractions on someone else's and stop worrying about what's beneath.",
          "## Next steps",
          "It’s not hard to see why this computer is just the beginning. Our program can only run very basic programs: It can count up from 0 to 255 and back down from 255 to 0 in an infinite loop. It can count the Fibonacci numbers up to 233. Someone even stress tested the limits of this computer, and found the largest prime number it can find is 18. [4] But even with custom instructions, 16 lines of memory won’t get us very far.",
          "A simple as possible computer, with all its machinery, engineering, sweat and tears, leaves out a lot to be desired.",
          "• **Scale.** How does an operating system work? How does a compiler turn Python into assembly?\n• **Reliability.** How does a computer self correct its signals when they inevitably don’t arrive?\n• **Bottlenecks.** How do we increase the clock speed and improve upon existing hardware: CPU, memory, I/O bottleneck, heat, so our computer can handle increasing computational workloads?\n• **Other chips.** FPGAs, ASICs, AI accelerators, GPUs, telecom chips, embedded and automotive controllers.",
          "## conclusion",
          "There is no magic, only a series of one hardware decision or software decision to another, each carefully selected from having painstakingly gone through hundreds, if not thousands of trial and error. In the beginning, all you want are results. In the end, all you want is control: the ability to pinpoint each piece of the puzzle precisely enough to work on infrastructure towards a shared vision, and to articulate ideas to others that used to seem hazy.",
          "## Acknowledgements",
          "I’d like to thank TW for introducing me to Code: The Hidden Language of Hardware and Software, and Charles Petzold, Ben Eater, and my dad for inspiration.",
          "## Interesting blogs worthy of checking",
          "• [linkedin.com/pulse/…-max-zhou](https://www.linkedin.com/pulse/what-i-learned-from-building-homemade-8-bit-breadboard-max-zhou/)\n• [theshamblog.com](https://theshamblog.com/all-projects/)\n• [turtlely.github.io](https://turtlely.github.io/projects/)",
          "## References",
          "[1] Charles Petzold. [Code: The Hidden Language of Computer Hardware and Software](https://www.codehiddenlanguage.com/). Microsoft Press, 2000.",
          "[2] Ben Eater. [\"Build an 8-bit computer from scratch.\"](https://eater.net/8bit) eater.net, 2016.",
          "[3] [\"Margaret Hamilton (software engineer).\"](https://en.wikipedia.org/wiki/Margaret_Hamilton_(software_engineer)) Wikipedia, 1960s.",
          "[4] Scott Shambaugh. [\"Programs and more Commands for the Ben Eater 8-Bit Breadboard Computer.\"](https://theshamblog.com/programs-and-more-commands-for-the-ben-eater-8-bit-breadboard-computer/) The Shamblog, 2018.",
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
        pdfs: [{ text: "Computer Architecture.pdf", href: "projects/computer/computer-architecture.pdf" }],
      },
      // Dec 9: "making shader kernels go brrr" card removed at Feranno's ask; full card in git history and gpu-card-drafts.md
      // Dec 10: "llm inference performance" card removed at Feranno's ask; the page inference/ is kept, full card in git history
    ],
  },
  {
    name: "books",
    label: "Books",                  // the menu and the tab title; its address is in js/routes.js (old ?open=books links still land)
    columns: 4,
    radius: 1.5,
    color: "#f472b6",
    blurb: PEEL.books,
    // Tabs by when I read it, in the same year tabs as anime.
    // Move a book by changing its `tab`.
    tabs: ["past", "2026"],
    tabStyle: "index",
    tabTags: false,                 // don't print "( past )" under every cover
    items: [
      { tab: "past", tone: "serious", title: "Educated",                image: "images/educated.jpg" },
      { tab: "past", tone: "serious", title: "Feynman's Rainbow",       image: "images/feynmans-rainbow.jpg" },
      { tab: "2026", tone: "serious", title: "Harvest",                 image: "images/harvest.jpg" },
      { tab: "past", tone: "serious", title: "Know My Name",            image: "images/know-my-name.jpg" },
      { tab: "past", tone: "serious", title: "Sapiens",                 image: "images/sapiens.jpg" },
      { tab: "past", tone: "serious", title: "When Breath Becomes Air", image: "images/when-breath-becomes-air.jpg" },
      { tab: "2026", tone: "serious", title: "One Child",               image: "images/one-child.jpg" },
    ],
  },
  {
    name: "photos",
    label: "Photos",                 // the menu and the tab title; its address is in js/routes.js (old ?open=photos links still land)
    columns: 1,
    radius: 1.0,
    color: "#fbbf24",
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
      { image: "photos/13-basketball-layup.jpg",   tone: "comedic", caption: "layup",
        // enlarged, each click percolates the next picture through it, then back to the layup
        percolate: [
          { image: "photos/13b-russell.jpg", caption: "russell" },
          { image: "photos/13c-fujino.jpg",  caption: "ayumu fujino" },
        ] },
    ],
  },
  {
    name: "anime",
    label: "Fiction",                // the menu and the tab title; its address is in js/routes.js (old ?open=anime links still land)
    columns: 4,
    radius: 0.6,
    color: "#34d399",
    blurb: PEEL.anime,
    // Tabs by when I watched it. Move a show by changing its `tab`.
    tabs: ["past", "2026"],
    defaultKind: "anime",           // the kind chosen when the page opens (null for all)
    tabStyle: "index",              // "marks" (like projects), "index" or "shelves"; see showTabs in js/panel.js
    tabTags: false,                 // don't print "( past )" under every poster
    // Anime, films and TV series share the tabs; anything that isn't anime
    // says its kind: `kind: "film"` or `kind: "series"`
    kinds: [{ name: "anime", label: "anime" }, { name: "film", label: "films" }, { name: "series", label: "series" }],
    items: [
      {
        title: "fictional worlds",
        text: "fictional-worlds",
        tab: "2026",
        sortDate: "2026-12-26",
        image: "projects/fictional-worlds/cover.jpg",
        embed: "projects/fictional-worlds/",
      },
      { tab: "2026", tone: "serious", title: "imagination", image: "images/imagination/made-in-abyss-light-illustration.jpg", noteHref: "imagination/" },
      { tab: "past", tone: "comedic", title: "Frieren",                     image: "images/frieren.jpg", note: "beyond journey's end" },
      { tab: "past", tone: "comedic", title: "Mob Psycho 100",              image: "images/mob-psycho-100.jpg" },
      { tab: "past", tone: "mixed", title: "Cowboy Bebop",                image: "images/cowboy-bebop.jpg" },
      { tab: "past", tone: "serious", title: "Mushishi",                    image: "images/mushishi.jpg" },
      { tab: "past", tone: "comedic", title: "Ping Pong the Animation",     image: "images/ping-pong-the-animation.jpg" },
      { tab: "past", tone: "serious", title: "Vinland Saga",                image: "images/vinland-saga.jpg" },
      { tab: "past", tone: "serious", title: "Made in Abyss",               image: "images/made-in-abyss.jpg" },
      { tab: "past", tone: "mixed", title: "Showa Genroku Rakugo Shinju", image: "images/showa-genroku-rakugo-shinju.jpg" },
      { tab: "past", tone: "serious", title: "Orb",                         image: "images/orb.jpg" },
      { tab: "past", tone: "serious", title: "Attack on Titan",             image: "images/attack-on-titan.jpg",
        note: "I rewatched Season 1 and wrote about it", noteHref: "lettertoyvonne/attack-on-titan-5-years-later" },
      { tab: "past", tone: "mixed", title: "Mushoku Tensei",              image: "images/mushoku-tensei.jpg" },
      { tab: "past", tone: "serious", title: "Perfect Blue",                image: "images/perfect-blue.jpg" },
      { tab: "past", tone: "serious", title: "The Tale of the Princess Kaguya", image: "images/tale-of-the-princess-kaguya.jpg" },
      { tab: "past", tone: "comedic", title: "Tokyo Godfathers",            image: "images/tokyo-godfathers.jpg" },
      { tab: "past", tone: "mixed", title: "Your Name",                   image: "images/your-name.jpg" },
      { tab: "past", tone: "mixed", title: "Akame ga Kill!",              image: "images/akame-ga-kill.jpg" },
      { tab: "past", tone: "comedic", title: "Chainsaw Man",                image: "images/chainsaw-man.jpg" },
      { tab: "past", tone: "mixed", title: "Chihayafuru",                 image: "images/chihayafuru.jpg" },
      { tab: "past", tone: "serious", title: "Cyberpunk: Edgerunners",      image: "images/cyberpunk-edgerunners.jpg" },
      { tab: "past", tone: "serious", title: "Death Note",                  image: "images/death-note.jpg" },
      { tab: "past", tone: "serious", title: "Erased",                      image: "images/erased.jpg" },
      { tab: "past", tone: "serious", title: "Fullmetal Alchemist: Brotherhood", image: "images/fullmetal-alchemist-brotherhood.jpg" },
      { tab: "past", tone: "serious", title: "Future Diary",                image: "images/future-diary.jpg" },
      { tab: "past", tone: "comedic", title: "Great Teacher Onizuka",       image: "images/great-teacher-onizuka.jpg" },
      { tab: "past", tone: "mixed", title: "Haikyu!!",                    image: "images/haikyuu.jpg" },
      { tab: "past", tone: "serious", title: "Hajime no Ippo",              image: "images/hajime-no-ippo.jpg" },
      { tab: "past", tone: "serious", title: "Hunter x Hunter (2011)",      image: "images/hunter-x-hunter-2011.jpg" },
      { tab: "past", tone: "comedic", title: "Kaguya-sama: Love Is War",    image: "images/kaguya-sama-love-is-war.jpg" },
      { tab: "past", tone: "serious", title: "Kuroko's Basketball",         image: "images/kuroko-no-basket.jpg" },
      { tab: "past", tone: "serious", title: "Legend of the Galactic Heroes", image: "images/legend-of-the-galactic-heroes.jpg" },
      { tab: "past", tone: "serious", title: "Monster",                     image: "images/monster.jpg" },
      { tab: "past", tone: "mixed", title: "Naruto",                      image: "images/naruto.jpg" },
      { tab: "past", tone: "serious", title: "Naruto Shippuden",            image: "images/naruto-shippuden.jpg" },
      { tab: "past", tone: "serious", title: "Neon Genesis Evangelion",     image: "images/neon-genesis-evangelion.jpg" },
      { tab: "past", tone: "comedic", title: "One Piece",                   image: "images/one-piece.jpg" },
      { tab: "past", tone: "mixed", title: "Oshi no Ko",                  image: "images/oshi-no-ko.jpg" },
      { tab: "past", tone: "mixed", title: "Re:Zero",                     image: "images/re-zero.jpg" },
      { tab: "past", tone: "serious", title: "Run with the Wind",           image: "images/run-with-the-wind.jpg" },
      { tab: "past", tone: "comedic", title: "Steins;Gate",                 image: "images/steins-gate.jpg" },
      { tab: "past", tone: "serious", title: "Sword Art Online",            image: "images/sword-art-online.jpg" },
      { tab: "past", tone: "serious", title: "The Promised Neverland",      image: "images/the-promised-neverland.jpg" },
      { tab: "past", tone: "mixed", title: "The Tatami Galaxy",           image: "images/the-tatami-galaxy.jpg" },
      { tab: "past", tone: "mixed", title: "Your Lie in April",           image: "images/your-lie-in-april.jpg" },
      { tab: "2026", tone: "serious", title: "Re:Zero Season 4",            image: "images/re-zero-s4.jpg" },
      { tab: "2026", tone: "serious", title: "Banana Fish",                 image: "images/banana-fish.jpg" },

      // films (brought back from the old movies section)
      { tab: "past", kind: "film", tone: "serious", title: "2001: A Space Odyssey", image: "images/2001-a-space-odyssey.png" },
      { tab: "past", kind: "film", tone: "serious", title: "Darkest Hour",          image: "images/darkest-hour.jpg" },
      { tab: "2026", kind: "film", tone: "serious", title: "Decision to Leave",     image: "images/decision-to-leave.jpg" },
      { tab: "2026", kind: "film", tone: "serious", title: "Drive My Car",          image: "images/drive-my-car.jpg" },
      { tab: "past", kind: "film", tone: "serious", title: "Dunkirk",               image: "images/dunkirk.jpg" },
      { tab: "2026", kind: "film", tone: "serious", title: "Evil Does Not Exist",   image: "images/evil-does-not-exist.jpg" },
      { tab: "2026", kind: "film", tone: "serious", title: "F for Fake",            image: "images/f-for-fake.jpg" },
      { tab: "2026", kind: "film", tone: "mixed", title: "Fallen Angels",         image: "images/fallen-angels.jpg" },
      { tab: "past", kind: "film", tone: "serious", title: "Inception",             image: "images/inception.jpg" },
      { tab: "2026", kind: "film", tone: "serious", title: "Memento",               image: "images/memento.jpg" },
      { tab: "past", kind: "film", tone: "mixed", title: "Mickey 17",             image: "images/mickey-17.jpg" },
      { tab: "past", kind: "film", tone: "serious", title: "Oppenheimer",           image: "images/oppenheimer.jpg" },
      { tab: "past", kind: "film", tone: "mixed", title: "Parasite",              image: "images/parasite.jpg" },
      { tab: "2026", kind: "film", tone: "serious", title: "Perfect Days",          image: "images/perfect-days.jpg" },
      { tab: "2026", kind: "film", tone: "comedic", title: "Pulp Fiction",          image: "images/pulp-fiction.jpg" },
      { tab: "past", kind: "film", tone: "serious", title: "Star Wars",             image: "images/star-wars.jpeg" },
      { tab: "past", kind: "series", tone: "serious", title: "Breaking Bad",          image: "images/breaking-bad.jpg" },
      { tab: "past", kind: "series", tone: "serious", title: "Better Call Saul",      image: "images/better-call-saul.jpg" },
      { tab: "past", kind: "series", tone: "serious", title: "Reply 1988",            image: "images/reply-1988.jpg" },
      { tab: "past", kind: "series", tone: "serious", title: "When Life Gives You Tangerines", image: "images/when-life-gives-you-tangerines.jpg" },
    ],
  },
  {
    name: "thoughts",
    label: "Thoughts",               // the menu and the page title
    radius: 0.3,
    color: "#f87171",
    columns: 1,                // wide cards, one column, top to bottom
    // The pages lettertoyvonne/inbox.html lists. A card with noteHref and no note opens its page directly.
    items: [
      { title: "Leorio Is Truth",                     noteHref: "lettertoyvonne/leorio-is-truth", image: "images/leorio-is-truth-crop.png", by: "Aleczandxr", words: 3009, wide: true },
      { title: "Satoshi Kon - Editing Space & Time", noteHref: "lettertoyvonne/satoshi-kon-editing-space-and-time", by: "Every Frame a Painting", words: 994, wide: true },
      { title: "Rant on starting anime analysis",     noteHref: "lettertoyvonne/rant-on-starting-anime-analysis", image: "images/rant-on-starting-anime-analysis-crop.png", by: "Pause and Select", words: 1142, wide: true },
    ],
    body: [
      // The inbox opens directly in a new tab.
      { text: linked(PEEL.thoughts, "media literacy", "lettertoyvonne/inbox", { blank: true }) },
      // Hidden 2026-12-10 ("remove for now"). The pages still exist at lists/ and
      // imagination/; to bring them back, restore this block and placeLists in main.js.
      // { heading: "Collections" },
      // { collections: [
      //   { text: "Lists", href: "lists/", sub: "things I like" },
      //   { text: "Imagination", href: "imagination/", sub: "pictures that stay with me" },
      // ] },
    ],
  },
];

// The spheres nest in the reading order of the page (About, Projects, Photos, Books, Fiction, Thoughts),
// outermost first, so the rings and the names row agree.
const NEST = ["about", "projects", "photos", "books", "anime", "thoughts"];
const RADII = SECTION_LIST.map((s) => s.radius).sort((a, b) => b - a);
// Each section keeps the palette shade its original radius gave it, so the reorder leaves every sphere's color and dot as they were.
const SHADE = Object.fromEntries([...SECTION_LIST].sort((a, b) => b.radius - a.radius).map((s, i) => [s.name, i]));
// caption: the words H shows at the bottom when it peels this shell (js/timefilter.js), the same words as the tab's line.
export const SECTIONS = NEST.map((n, i) => ({ ...SECTION_LIST.find((s) => s.name === n), radius: RADII[i], shade: SHADE[n], caption: PEEL[n] ?? "" }));
