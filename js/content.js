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
    label: "Projects",               // the menu and the page title; links still use ?open=projects
    columns: 3,                      // one column per project, so the row is filled edge to edge
    radius: 2.2,
    color: "#a78bfa",
    blurb: "beepboop",
    // No filter row. Each project still names a `tab` (1D–4D); add
    // tabs: ["1D", "2D", "3D", "4D"] here to bring the row back.
    tabTags: false,                  // and don't print "( 3D )" under every card
    items: [
      {
        title: "building a computer, carefully",
        tab: "3D",
        scroll: 2,                                           // a long page: scrolls twice as fast
        image: "projects/computer/cover.jpg",                // card cover
        video: "projects/computer/conditional-jump-1080p.mp4", // replaces the poster in the detail view
        poster: "projects/computer/video-poster-1080p.jpg", // still frame shown before the video loads
        subtitle: "There Is No Magic: Building an 8-Bit Computer from TTL Logic",
        date: "November 30, 2026",                  // shown under the subtitle as "Date: …"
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
          "I argue that having an end-goal in sight was instrumental to making progress on this thing. My goal didn’t have to be conventional or big, it just needed to be a curiosity that I couldn’t let go of. Throughout the course of making this computer, I wanted to give up 70-80 times. I spent more time debugging this computer than building it. Probably 2-3 times more time debugging and testing and buying new parts for broken or burned pieces than actually building the thing. Because I’m not writing a cpu in verilog, when something breaks, I have to consider: did I wire something to the wrong input/output, did I burn a logic gate inside a chip, is the light not lighting up because the program is wrong or because I didn’t distribute enough power to the breadboard or because the led lights that I bought actually got burnt and I need to get ones with resistors built inside them. Typically, I’ve learned to give up after 2-3 hours of getting nowhere trying to find the bug, and then discover a new way of looking at things the next day when I revisit.",
          "SAP-1 (\"simple as possible\") is a computer architecture design by Albert Paul Malvino, and the implementation by Ben Eater's 8-bit computer series follows this architecture. On a high-level, you have:",
          "• 16 bytes of memory\n• 11 instructions\n• an 8-bit adder/subtractor with carry and zero flags\n• a clock you can run at about 0.1–200 Hz or step by hand\n• a four-digit display for output",
          "You program it by flipping two 4-bit DIP switches combined to form one byte of one of eleven custom instructions encoded in our EEPROM.",
          "## Architecture",
          "Every part of the computer connects to one shared 8-bit bus: eight wires that carry one byte at a time. On each clock tick, exactly one part puts a value on the bus, and one or more parts read it. The control logic decides which ones.",
          "**Clock.** A 555 timer chip that sends a steady on/off pulse. Every part acts on the clock's rising edge, so the whole machine moves in lockstep. A switch selects between free-running and stepping one pulse per button press.",
          "**Program counter.** A 4-bit counter that holds the address of the next instruction. It counts up by one after each fetch. A jump instruction overwrites it with a new address.",
          "**Memory address register.** Holds the address RAM should read or write. It takes its value from the bus.",
          "**RAM.** 16 bytes. Instructions and data live in the same memory, which is what makes this a von Neumann machine. In program mode, DIP switches set the address and the value. In run mode, RAM is controlled by the computer.",
          "**Instruction register.** Holds the instruction being run. Its top 4 bits (the opcode) go to the control logic. Its bottom 4 bits (the operand, an address or a number) can go onto the bus.",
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
          "A breadboard has no error messages. A crash looks like control-signal LEDs flashing in a jumbled mess. Failures cascade, so the first thing that looks wrong is rarely the cause. I listed possible causes, tested the cheapest likely ones first, and ruled them out one at a time.",
          "**Random flickering.** The instruction register was latching wrong values.",
          "• Miswired input? I traced 200+ wires. No.\n• Bad chips? I had burnt some TTL chips by connecting power backwards, and burnt LEDs that the tutorial wires without resistors (I replaced those with LEDs that have resistors built in). Fresh chips didn't fix it. No.\n• Clock timing? Yes. The clock edge that latches the instruction register raced the signals feeding it.",
          "I fixed it by buffering and inverting the clock before it reached the instruction register.",
          "Finding each bug took so long because I had to re-check the whole stack every time; I had no record of which layers I had already verified. And this leads me to the next paradigm, which is part of the reason why we separate hardware and software, RTL design and design verification, is to work at scale. The cost of debugging through the entire stack is unsustainable. It is as if you are tasked to find and thread a single needle in a terrain of millions of needles through trial and error.",
          "## The unreasonable effectiveness of abstraction",
          "As a software engineer, I never see parasitic capacitance, short circuits, race conditions or uneven power, because chip designers and verification engineers handle them before the chip reaches me. On the breadboard I had to handle them myself, and the boring parts, the ones where I kept thinking \"when can I get this over with?\", is actually where most of the work is done. That is where you develop your expertise, and can help guide others where they can’t see far enough. Isolated, verified layers are what keep engineers sane: we build one our future self can trust, or we build abstractions on someone else's and stop worrying about what's beneath it.",
          "## Next steps",
          "It’s not hard to see why this computer is just the beginning. Our program can only run very basic programs: It can count up from 0 to 255 and back down from 255 to 0 in an infinite loop. It can count the Fibonacci numbers up to 233. Someone even stress tested the limits of this computer, and found the largest prime number it can find is 181.[4] But even with custom instructions, 16 lines of memory won’t get us very far.",
          "A simple as possible computer, with all its machinery, engineering, sweat and tears, leaves out a lot to be desired.",
          "• **Scale.** How does an operating system work? How does a compiler turn Python into assembly?\n• **Reliability.** How does a computer self correct its signals when they inevitably don’t arrive?\n• **Bottlenecks.** How do we increase the clock speed and improve upon existing hardware: CPU, memory, I/O bottleneck, heat, so our computer can handle increasing computational workloads?\n• **Other chips.** FPGAs, ASICs, AI accelerators, GPUs, telecom chips, embedded and automotive controllers.",
          "## Conclusion",
          "There is no magic, only a series of one hardware decision or software decision to another, each carefully selected from having painstakingly gone through hundreds, if not thousands of trial and error. In the beginning, all you want are results. In the end, all you want is control: the ability to pinpoint each piece of the puzzle precisely enough to work on infrastructure towards a shared vision and to articulate ideas to others that used to seem hazy.",
          "## Acknowledgements",
          "I’d like to thank TW for introducing me to Code: The Hidden Language of Hardware and Software, and Charles Petzold, Ben Eater, and my dad for inspiration.",
          "## Interesting blogs worthy of checking",
          "• [linkedin.com/pulse/…-max-zhou](https://www.linkedin.com/pulse/what-i-learned-from-building-homemade-8-bit-breadboard-max-zhou/)\n• [theshamblog.com](https://theshamblog.com/all-projects/)\n• [turtlely.github.io](https://turtlely.github.io/projects/)",
          "## References",
          "[1] Charles Petzold. [Code: The Hidden Language of Computer Hardware and Software](https://www.codehiddenlanguage.com/). Microsoft Press, 2000.",
          "[2] Ben Eater. [\"Build an 8-bit computer from scratch.\"](https://eater.net/8bit) eater.net.",
          "[3] [\"Margaret Hamilton (software engineer).\"](https://en.wikipedia.org/wiki/Margaret_Hamilton_(software_engineer)) Wikipedia.",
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
      },
      {
        title: "why gpus wait on memory",   // was "scaling your gpu"; the build, its costs and the chip moved to "building a gpu, part by part"
        tab: "2D",
        scroll: 2,
        image: "projects/beyond-tinygpu/architecture-chip.jpg",  // the GPU on the chip and its core, rendered from cover.svg (the two-core drawing is cover-two-cores.svg)
        slides: [
          { src: "projects/beyond-tinygpu/architecture-chip.jpg", caption: "The GPU's core; new parts outlined." },
          { src: "projects/beyond-tinygpu/batching.jpg",          caption: "One user's cost, alone and batched." },  // tools/batching-chart.py -> rtl/batching.svg, rendered with headless Chrome
          { floorplan: ["projects/beyond-tinygpu/floorplan-block-tiny.json", "projects/beyond-tinygpu/floorplan-block-warps.json"],   // js/fpcompare.js; tools/floorplan/ (trace_bench.py, rebench.py ... 10)
            caption: "The ball, and where its cycles go." },
        ],
        subtitle: "A GPU written in SystemVerilog to measure why its arithmetic units sit idle. Four changes cut one kernel from 30,849 clock cycles to 4,907; a matrix-vector product, the core of generating an LLM token, shows when batching users pays.",
        // Numbers: ~/beyond-tinygpu sandbox/solutions on tests/bench (guide/end/traces.json), memory that answers in 10 clocks;
        // program memory busy from the bench rows (tools/floorplan/trace_bench.py). Batching: ~/beyond-tinygpu/tools/gemv
        // (README.md, results.json); the 200-clock rows are its simulation-only model (make_model.py). H100: nvidia.com/en-us/data-center/h100
        // (H100 SXM: 3.35 TB/s; BF16 1,979 teraFLOPS with sparsity, 989 dense).
        note: [
          "**The problem.** Generating one token from a 7-billion-parameter model reads all 14 GB of its weights. An [H100](https://www.nvidia.com/en-us/data-center/h100/) reads them in about 4.2 ms (3.35 TB/s) and does the 14 billion operations in about 0.014 ms (989 TFLOPS, dense BF16). Its arithmetic units are idle about 99.7% of that time.",
          "**Why.** Each weight byte that arrives is used for about one operation, and an H100 can do about 295 operations in the time one byte arrives. A kernel that uses each loaded byte fewer times than that waits on memory: it is memory-bound. Serving systems batch users so that each weight, loaded once, is used once per user.",
          "**What I built.** A GPU small enough to follow cycle by cycle: one core with four 8-bit arithmetic units (ALUs), written in SystemVerilog. How it was built, what each part costs and the chip it became are in “building a gpu, part by part”.",
          "**First, it waited on its own instructions.** tiny-gpu, the starting point, keeps its ALUs busy 2.9% of a 255-pixel shading kernel, and program memory is busy 53% of the run. Four changes, mainly an instruction cache, fetching the next instruction early and a second warp (a second group of four threads that runs while the first waits), cut the run to 4,907 cycles. The ALUs go from 2.9% to 18.3% busy, and program memory from 53% to 6%.",
          "**The job: one LLM layer, small.** To generate a word, a model multiplies a table of weights by a list of numbers that stands for the text so far. Each output is one row of weights times that list, item by item, added up. Here the table is 32 rows × 8 weights, the GPU's whole 256-byte data memory, and each thread computes one row, as each thread shaded one pixel of the ball. One user is one input list: one pass over the table, 32 results.",
          "**One user waits on the weights.** In a simulated copy of the core whose data memory answers 200 clocks after each read, one user takes 14,738 cycles: 12,864 reading weights (8 blocks × 8 loads × 201 clocks), 1,608 writing the 32 results and 266 for everything else. The ALUs are busy 1.4% of the time.",
          "**Batching shares the reads.** With 8 users, each thread loads a weight once and multiplies it by all 8 users' inputs before loading the next. The reads still take 12,864 cycles, now split among the batch; each user's writes don't shrink. Cycles per user (reads + writes + other):\n• 1 user: 12,864 + 1,608 + 266 = 14,738\n• 2 users: 6,432 + 1,608 + 141 = 8,181\n• 4 users: 3,216 + 1,608 + 148 = 4,972\n• 8 users: 1,608 + 1,608 + 284 = 3,500, 4.2× less than alone\nWith data memory 100 or 50 clocks away the reads are a smaller share, and 8 users save 3.6× or 2.8×.",
          "**Why a simulated copy.** The chip as built caches 32 instructions and the batched program is longer, so it spends its time fetching instructions and batching gains only 1.5×. The copy has a 256-line instruction cache and slower data memory. It runs on the same simulator as the tests but was never laid out.",
          "**What's left.** At 8 users the ALUs are still only 3.9% busy. Most of each extra user's cost is writing its results to slow memory, which is large here because the 256-byte memory limits a row to 8 weights; an LLM row has thousands.",
          "**Status.** 115 tests pass. Not fabricated. The slow-memory version is simulation only.",
        ].join("\n\n"),
        link: [
          { text: "Keep the ALUs Busy", href: "build-a-gpu/",                 // the guide: build-a-gpu/index.html
            note: "Guide to designing a GPU, starting from an 8-bit breadboard computer." },
        ],
        facts: [
          ["Workload", "Shading: 255 threads, 25 instructions. Matrix-vector: 32 × 8 weights, 1–8 users"],
          ["Design", "1 core, 4 lanes, 2 warps, 8-bit ALUs, 32-line instruction cache"],
          ["Memory", "10 clocks on the bench, 4 data channels (1 on the chip); 50–200 clocks for data in the model"],
          ["Instructions", "30,849 → 4,907 cycles; ALUs busy 2.9% → 18.3%"],
          ["Batching", "200-clock memory: 14,738 → 3,500 cycles per user, 1 → 8 users"],
        ],
        gallery: [
          // drawn by ~/beyond-tinygpu/sandbox/guide/end/gen.py from RTL traces (trace_rtl.py)
          { src: "projects/beyond-tinygpu/rtl/overview.svg",   caption: "What changed" },   // tools/gpu-overview.py: tiny-gpu vs beyond-tinygpu, cycles and hardware
          { src: "projects/beyond-tinygpu/rtl/warps.svg",      caption: "Warps" },
        ],
      },
      {
        title: "building a gpu, part by part",   // the build, the trade-offs and the tape-out, moved out of "why gpus wait on memory" (Dec 8)
        tab: "2D",
        scroll: 2,
        image: "projects/beyond-tinygpu/one-step.jpg",   // the cover is also the first slide
        slides: [
          { src: "projects/beyond-tinygpu/one-step.jpg",     caption: "The playground: step 2 of 17, registers." },  // registers, part 2 of 3
          { video: "projects/beyond-tinygpu/chip-tour.mp4", poster: "projects/beyond-tinygpu/chip-tour-poster.jpg",
            caption: "The first layout, down to one flip-flop.",   // 109 s, rendered from the same GDS
            text: [
              "**The whole chip** (shots 1–3). 509 × 226 µm, about five hairs wide. The pins along the top edge carry 24 signal lines in and out, plus the clock and reset. The stripes carry power to every part.",
              "**What's inside it** (shots 4, 6). 17,519 parts in tidy rows. Most are spacers. The rest are 4,361 **logic gates** that calculate, 1,027 **flip-flops** that remember one bit each, and helpers that keep everything in time with the **clock**.",
              "**One flip-flop** (shots 7–10). On every tick of the clock, it copies the bit coming in and holds it until the next tick. Strip away its wiring and you see 26 **transistors**, tiny on-off switches, wherever a red strip crosses a green one. The wiring is what turns those switches into memory.",
              "**Back out** (shot 11). About 94,500 switches and 249 mm of wire, laid out from the SystemVerilog by the open-source LibreLane flow in 25 minutes.",
            ].join("\n\n") },
          { src: "projects/beyond-tinygpu/chip-8x2.jpg",         caption: "The 8 × 2 layout: 1378 × 226 µm." },  // tt-beyond-tinygpu two-warps, run 48023766626; drawn by tools/floorplan/render_gds.py
        ],
        subtitle: "The GPU from “why gpus wait on memory”, built in 17 small tested steps, with each change priced in logic cells and flip-flops, then laid out as a sky130 chip on 8 × 2 Tiny Tapeout tiles.",
        // Cycles: ~/beyond-tinygpu sandbox/solutions on tests/bench, the ball, memory that answers in 10 clocks. Cells and flip-flops:
        // yosys synth -flatten (generic gates). The chip: tt-beyond-tinygpu branch two-warps, build 33430ef (LibreLane's counts).
        note: [
          "**How it was built.** In 17 steps, one module each, from the ALU to the two-warp core. Each step has a short lesson and a test that runs in seconds on your SystemVerilog, starting from no hardware experience.",
          "**What each change cost** (cycles on the 255-pixel shading kernel; logic cells / flip-flops):\n• A program counter per thread: 46 wrong pixels → 0, 30,849 → 31,809 cycles. +493 / +69.\n• An instruction cache: → 15,238 cycles. +2,451 / +834.\n• Fetching the next instruction early: → 9,416. −88 / +24.\n• A second warp, a second group of four threads that runs while the first waits: → 4,907. +5,270 / +1,009.\n• In all: 84% fewer cycles. 7,442 → 15,568 cells, 999 → 2,935 flip-flops.",
          "The second warp buys the most speed (48% fewer cycles) and costs the most hardware.",
          "**Laying it out.** The first layout, with tiny-gpu's settings, is 509 × 226 µm: 4,361 logic gates and 1,027 flip-flops (slide 2). The two-warp design needs 8 × 2 Tiny Tapeout tiles: 1378 × 226 µm and 51,173 placed cells, 21,706 of them standard cells; the rest fill the gaps. LibreLane lays it out from the SystemVerilog. It runs at 10 MHz and passes precheck and its gate-level test.",
          "**Status.** 115 tests pass. Of 26 deliberately planted bugs, the tests catch 23; the other 3 don't change behaviour. Not fabricated.",
        ].join("\n\n"),
        link: [
          { text: "One step playground", href: "https://github.com/Feranno/beyond-tinygpu/tree/main/sandbox",   // beyond-tinygpu: sandbox/ + playground/
            note: "Build this GPU yourself in SystemVerilog, one small tested part at a time. Run: make playground" },
          { text: "Explore the chip in 3D",   // projects/beyond-tinygpu/chip-3d/: a guided tour drawn from the GDS (chip.json is extracted from it); links on to Tiny Tapeout's viewer
            href: "projects/beyond-tinygpu/chip-3d/",
            note: "A guided tour of the first layout, from the whole chip down to one flip-flop's 26 transistors." },
        ],
        facts: [
          ["Steps", "17, each one module with a lesson and a test"],
          ["Cost", "7,442 → 15,568 cells, 999 → 2,935 flip-flops (yosys, generic gates)"],
          ["Chip", "8 × 2 Tiny Tapeout tiles, 1378 × 226 µm, 2,873 flip-flops after layout, 10 MHz"],
          ["Status", "115 tests; 23 of 26 planted bugs caught; layout passes precheck and gate-level test; not fabricated"],
        ],
        gallery: [
          // drawn by ~/beyond-tinygpu/sandbox/guide/end/gen.py from RTL traces (trace_rtl.py)
          { src: "projects/beyond-tinygpu/rtl/divergence.svg", caption: "Divergence" },
          { src: "projects/beyond-tinygpu/rtl/cache.svg",      caption: "Cache" },
          { src: "projects/beyond-tinygpu/rtl/pipeline.svg",   caption: "Pipelining" },
          { src: "projects/beyond-tinygpu/rtl/tapeout.svg",    caption: "The chip" },
        ],
      },
      {
        title: "llm inference performance",
        tab: "2D",
        image: "projects/inference/cover.jpg",     // Nvidia GP100 GPU die, up close. Photo by Fritzchens Fritz, CC0, Wikimedia Commons
        note: "links",
        noteHref: "inference/",     // the page: inference/index.html
      },
      {
        title: "classes",
        tab: "1D",
        image: "projects/classes/cover-quad.jpg",  // McCarthy Quad at night (images/imagination/mccarthy-quad-at-night-1.jpg, cropped)
        subtitle: "ordered my classes based on how interesting they were + notes",
        note: "list of classes",
        noteHref: "classes/",       // the page: classes/index.html
      },
    ],
  },
  {
    name: "books",
    label: "Books",                  // the menu and the page title; links still use ?open=books
    columns: 4,
    radius: 1.5,
    color: "#f472b6",
    blurb: "feranno is on a mission to be culturally literate",
    // Tabs by when I read it, in the same year tabs as anime.
    // Move a book by changing its `tab`.
    tabs: ["past", "2026"],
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
    label: "Photos",                 // the menu and the page title; links still use ?open=photos
    columns: 3,
    radius: 1.0,
    color: "#fbbf24",
    blurb: "feranno likes taiwanese beef noodle soup",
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
    label: "Fiction",                // the menu and the page title; links still use ?open=anime
    columns: 4,
    radius: 0.6,
    color: "#34d399",
    blurb: "feranno discovered anime in 6th grade",
    // Tabs by when I watched it. Move a show by changing its `tab`.
    tabs: ["past", "2026"],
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
      // "character analysis" opens the riddle right under it (js/riddle.js), which leads on to 2026/index.html
      { text: ["feranno is obsessed with ", { text: "character analysis", href: "riddle/", riddle: true }] },
      { heading: "Collections" },
      { collections: [
        { text: "Lists", href: "lists/", sub: "things I like" },
        { text: "Imagination", href: "imagination/", sub: "pictures that stay with me" },
      ] },
    ],
  },
];
