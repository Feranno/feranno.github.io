/* Built by tools/build-file-bundle.sh from js/*.js. Don't edit by hand. */
"use strict";(()=>{var We=[{name:"about",label:"About",radius:3.2,color:"#7dd3fc",items:[],body:[{lead:"hi! i'm feranno",text:"i study at the university of southern california, currently taking what i enjoy and doing research."},{label:"this semester i'm taking:",numbered:["discrete mathematics","object oriented programming","probability theory"]}]},{name:"projects",label:"Virtual-builds",columns:6,radius:2.2,color:"#a78bfa",blurb:"beepboop",tabs:["1D","2D","3D","4D"],items:[{title:"SAP-1",tab:"3D",image:"projects/computer/cover.jpg",video:"projects/computer/conditional-jump-4k.mp4",poster:"projects/computer/video-poster-4k.jpg",subtitle:"building a general purpose computer, carefully",diagram:"sap1",note:["In the beginning, all I wanted were results. I wanted to understand how computers worked. How do computational primitives come together to form the von Neumann architecture? What does it mean for a machine to be Turing complete? Is it possible for us to run vastly different software programs on a single general purpose computer? I wanted to democratize this black box of building a computer. I felt strongly that education was broken, and that we needed better methods of distilling information.","This essay will not be an explanation of how a computer processing unit or CPU works or an answer to these questions. If you\u2019d like to build a computer yourself, I highly recommend reading Code: The Hidden Language of Computer Hardware and Software by Charles Petzold, and work through the 8-bit computer tutorial series by Ben Eater. There are numerous other ways to build a computer, like constructing one out of red stones in Minecraft or one in a hardware description language like Verilog. To be honest, the latter two alternatives would save you much more time, at the cost of learning a little bit of esoteric knowledge, like basic breadboarding, clipping wires, a bit of physics and transistor knowledge. The reason being, you\u2019d be much better equipped building modern technology by learning the tech stack for designing and fabricating silicon chips. Instead, this essay will be a detour into the intricacies of engineering, and a philosophy of how I might venture to create something original myself.","Early on into designing this computer, I was fascinated and drawn to the ideas and paradigms that shaped the development of embedding logic into hardware. How did we create magical interfaces for people to explore digital worlds, communicate with people across the world, and interact in previously unthinkable spaces? Where do I even begin?","Intro to programming classes usually begin with variables, then a discussion of conditionals and for loops, functions, and then maybe a little bit of object oriented design. But whenever discussion about how the program compiles a high level language into binary, the instructor would usually handwave this section and say that you\u2019ll learn about it later, and to assume for now that a compiler is usually considered a black box. This was highly unsatisfying for me, and I assume was too for a few curious students in class. What goes on inside the black box? After taking a digital electronics class in high school, my digital electronics teacher at the time introduced us to a book called Code: The Hidden Language of Computer Hardware and Software by Charles Petzold. In reading this book, I was particularly interested in how a computer executes a compiled machine code.","A few chapters in, you go from a discussion of binary through different historical lenses, to logic gates from relays, to a discussion of assemblage of memory, to building the arithmetic logic unit, a seven segment display, and the control signals, and in the end combining all the parts to form a minimal implementation of a computer processing unit where we can write assembly programs into.","The first time I read about how D-flip flops were constructed I felt like I had unlocked a hidden world that stood in front of me for years. Because to me, it meant that anything I can think of could be permanently inscribed into memory. Any information could be encapsulated into electrical signals, moving from A to B. This was a revelation to me. I wake up and brush my teeth. Somewhere in my memory, I remember where I put my toothbrush. I remembered how to put toothpaste onto my tooth brush, and I remember for all long I should brush my teeth - to put slightly less pressure on the teeth so the blinking red light doesn\u2019t turn on so as not to damage the gum. This requires lifting my hand, moving up and down precisely at the right speed, at the right angles, and roughly keeping track of time in my head. I never thought about how my brain consolidates memory, it just does. It works, by default. My arms move on their own. My hands move by default. Both short term and long-term. And programming memory, something so personal and intimate, how I wake up and remember my identity, who I am, a student, a son, my performativity in different roles across different social environments, survival strategies I\u2019ve internalized out of habit, loading these things into physical hardware seemed alien to me at the time. D-flip flops created the possibility of storing states, and moving states from one part of the computer to another, creating persistent memory that could be altered.","Working through building a simple as possible computer designed by Albert Paul Malvino made it extremely easy, almost unfair to construct a computer. In the methods outlined in building this  computer, I essentially took a massive problem, and decomposed it into mutually exclusive but collectively exhaustive parts, like lego pieces that each had different functions. When you pieced them together in the right combination and order, an unlikely emergent structure pops up with functionalities you couldn\u2019t get before. I suspect there are a few select states that I consider interesting and I suspect each interesting state is orthogonal to each other, and lies on top of a mountain of tested failed states.","Abstraction seemingly takes away the details, putting things into neat little boxes, and all I need to focus on are the inputs and outputs. I didn\u2019t realize it at the time, but in building this computer, and feeling frustrated that I wasn\u2019t making progress fast enough, this struggle of plugging and unplugging wires, and wrestling with data primitives was foundational in fermenting the abstractions that were previously assumed. Abstractions like creating assembly code felt layered and justified because I explored alternative failed states. I noticed that having a faster clock frequency wasn't always good if the hardware underneath couldn't handle racing conditions, that a misplaced wire could crash the entire program and I saw the program crash in real time in the form of a jumbled mess of control signals.","The details are everything. The painstaking details that had to be configured and engineered to guardrail against failed test cases. I burnt TTL chips, replaced LED lights with resistor-built LEDs, and sifted through 200+ wires only to notice that the source of the problem was not a miswired input, but the source of the weird behavior was a clock racing condition, and that the random flickering of the lights was just a cascading consequence of that problem. Such cases were not only common, but frequent. In this case, I had to stabilize the clock before the input was wired into the memory address register. As a software architect, whatever complications that could have come up with on the physics and electrical engineering side, such as parasitic capacitance, shorted circuits, racing conditions, and not enough power being distributed across the board, these things are conveniently abstracted away by chip designers and verification engineers in the process of designing and fabricating chips.","It\u2019s not so hard to envision why this role is separated into chip designers and software engineers. In making the control signals module, I wrote microinstructions for designing the instruction set architecture. And I remember thinking to myself that if a single binary input was off, I wouldn't have noticed the problem until I uploaded the code into my EEPROM, designed and wrote out the assembly program, inserted the program into hardware, and saw that the control signals were off. So then after noticing something was off, I would likely then have to check if any of my control signal wires were off, and test to see if there\u2019s a short circuit. But because there seems to be nothing wrong with the control signals or the circuit, I would test to see if I\u2019ve inserted the assembly program correctly. Only once I\u2019ve confirmed the most probable causes, albeit the most immediate reasons that come to mind, as someone who has been trained to think in high level programming languages, having tested through the entire tech stack that I could perceive from tutorials and documentation, would I even begin to remotely consider the possibility that my microinstructions for the assembly program were written wrong. And in hindsight, this process was absurdly inefficient, because I would assume I have no memory of any previous configuration. If I knew everything in the stack was working, I would only need to start checking from my micro instructions embedding, and see that yes, I have made the error to something along the lines of I bit shifted by one where I was not supposed to on line 356. Isolating infrastructure and the modularity of designing computer hardware and software is instrumental in keeping people sane. As a chip designer, you are not allowed this ignorance, for others operate on top of your work. But as you climb higher on the ladder of abstraction, a game designer making the mechanics of a fighting mechanic could. This process of debugging throughout the entire stack taught me the painstaking process of building fault tolerant systems.","That perhaps this dream of understanding how a computer works was just a dream. And behind the veil of buzzwords, insights, and excitement surrounding the capabilities of computer hardware and software lies the accumulation of lifetimes worth of pedestrian work, failed experiments, test faults, and resourcefulness, or in modern terms what we call hustle, as a bedrock of innovation. There is no magic, only a series of one hardware decision or software decision to another, each carefully selected from having painstakingly gone through hundreds, if not thousands of trial and error.","In the beginning, all you want are results. In the end, all you want is control. And as a result, it is inevitable that your vocabulary will become more granular.","This is evident in all language acquisition: be it learning Chinese for the first time, constructing an application specific integrated circuit for an ai accelerator, or learning what quantum decoherence means physically. At some point, you will lack the language to pinpoint the object you want to talk about in relation to other subatomic particles for the first time, and we know that such rigorous mathematical structure is evident through practical experimentation. So you invent new terminology to pinpoint things you want to describe more accurately, and thus be able to communicate your ideas in a compressed state so as to be concise.","In seeking to understand something, you will lose some things and gain some others.","You will have the ability to climb up and down the ladder of abstraction more fluidly, as well as your ability to imagine and pinpoint precisely what you want to manipulate. Like Ging, you would be able to see four to five steps ahead of what you previously thought was impossible to parse out because you have wrestled with the primitives yourself, and reasoned through them carefully by rejecting failed tests that didn\u2019t hold up against reality.","At the same time, what you will care about today will change drastically with respect to how fast you learn. And this change doesn\u2019t have to be hard knowledge accumulation. It could be in terms of seeing things from a different angle, broadening your horizons, or downright thinking that the original framing you had was downright stupid. And this is a hard pill to swallow for some. Because it implies that just what I cared about as a child is different from what I cared about today, what I care about today may be just as fickle as a breeze in the wind. That I might be wrong today. I don't find joy in collecting Yugioh cards anymore, and doing my multiplication tables doesn\u2019t give me the same high or challenge as memorizing 78 digits of pi as did for me in 3rd grade. I thought that my lack of curiosity for what once spiked my curiosity was due to fickleness in changing my opinions to fit the occasion, or being power hungry, and being mimetic to social conditioning. That I\u2019m not wondering or pondering as much as I used to because I\u2019m optimizing for some default objective handed down to me by culture or lending myself to the default instincts of my mammalian brain. Like perhaps I was interested in plants versus zombies for the inherent act of the game, but also partly because my classmates said it was cool too. But a more nuanced view of this increasing indifference to what once made me light up as a kid, and one where I find more plausible, is the fact that any creative endeavor, no matter how novel, once internalized has diminishing returns.","An unhealthy attachment to ideals, objects, and ideas can lead to idol worship, like how Pouf idealized the king, but didn\u2019t care for the king himself. We need to have a more stubborn attachment to people, and relegate ideas and artifacts to the realm of tools, including the most prized tools we worship, our intelligence. Youpi formed his own code of honour through battles with Knuckle, Shoot, and Morel. Pitou formed empathy for who the king cared for, and was therefore able to empathize with Gon on some level to be able to care for someone. But Pouf, Pouf stayed stagnant. He laughs at himself for his incompetence. He ponders, contemplates, and connives to kill Komugi, but holds himself back in fear that the king will never become the uneclipsed pinnacle of all creatures. This internal monologue makes him annoying, and a complex character to study.","Once you ask questions enough times but don\u2019t pursue them, you are stuck at the same level of thinking as the questions that asked them. Repeated enough times without thought, and the neurons that fire in my brain will associate this pathway to the same set of results.","This stagnation and mental decline from adjusting to the default terrifies me. But so is the pursuit of the opposite of lending myself to a total disregard for loyalty, of being tied to a topic or frame of thinking, makes me worry and anxious. These two states can exist on the same plane. I can be terrified and anxious of losing connection with my previous self and peers, and learn astronomically more than I ever have been.","And perhaps because of this pursuit of understanding, the questions I asked originally at the start had become boring to me. The questions that I will likely get asked when writing this blog, and that I have asked others will bore me. I\u2019ve traversed the terrain of a von Neumann architecture, and briefly touched upon the construction of an imaginary machine that is capable of computing any computable sequence, albeit with finite memory. I\u2019m less interested in knowing how binary is executed on a processing unit, and I\u2019m more interested in how an operating system works. How does a computer utilize its resources to make a more powerful version of itself through virtualization? How does a compiler process high level programming languages like Python into assembly? What is interesting to me today will likely be vastly different than what I will be interested in five years from now. Perhaps by then, I will have deepened my understanding of operating systems and compilers to some level I\u2019ll find satisfactory, and say that my pursuit of knowledge in that domain is done, and move on to more interesting things. Perhaps by then, artificial intelligence will have already beaten humans in every single conceivable behavioral benchmark, surpassing any capabilities we thought were unique to us, and are recursively self improving. If you can\u2019t beat a monster or tame it, your next best bet is to ally with it, or learn from it. It was never about my use, but about expanding the horizontal breadth of the human condition. Have I pushed the boundaries of what I thought I considered to be possible? Did I do everything in my power to challenge my own assumptions? My interests will broaden. Perhaps we\u2019d be seriously grappling with the ethics of adopting AI robots five years from now. Osamu Tezuka\u2019s dream of Astro Boy that kickstarted the modern manga industry doesn\u2019t seem too far off just as Mary Shelley\u2019s Frankenstein speculated on the unease of traversing the moral complexities and consequences of unchecked scientific creation. I\u2019m on a mission to be culturally literate. I will try to approach the same things but from different angles. My interpretations will become more nuanced and precise to explore hidden alternative states, be they boring or interesting. But these benefits hinge on the expectation that I won\u2019t fall into local minimums.","A fool who thinks he can change a broken world is much more interesting than a person who has given up on rejecting the existing monolithic state. It\u2019s more likely that the fool will fail and the conservative is right, and it\u2019s easier to not have dreams. Less stressful. Less pressure. Less anxiety. The world revolves around money and power. But accepting the state of things, and not setting goals to pursue because of the inevitability of disappointment, is not who God intended us to be.","I believe in you. Stay hungry. Keep reading. And like the themes of corruption and injustice explored in jujutsu kaizen, help the people around you in the confrontation of a dark world. I am on a mission to viciously care for the people around me."].join(`

`),facts:[["RAM","16 bytes (4-bit address)"],["ALU","8-bit add / subtract"],["Control","2 EEPROMs"],["Branching","JMP \xB7 JZ \xB7 JC"],["Clock","555 timer"]],gallery:[{src:"projects/computer/fibonacci-program.jpg",caption:"Fibonacci program"},{src:"projects/computer/fetch-decode-execute.jpg",caption:"Fetch, decode, execute"},{src:"projects/computer/control-signals.jpg",caption:"Control signals"}]},{title:"ranking classes",tab:"1D",subtitle:"listing classes based on how interesting they were + notes"}]},{name:"books",label:"Pretrain-text",columns:6,radius:1.5,color:"#f472b6",blurb:"feranno is on a mission to be culturally literate",tabs:["past","2026","2027"],tabStyle:"index",tabTags:!1,items:[{tab:"past",title:"Educated",image:"images/educated.jpg"},{tab:"past",title:"Feynman's Rainbow",image:"images/feynmans-rainbow.jpg"},{tab:"2026",title:"Harvest",image:"images/harvest.jpg"},{tab:"past",title:"Know My Name",image:"images/know-my-name.jpg"},{tab:"past",title:"Sapiens",image:"images/sapiens.jpg"},{tab:"past",title:"When Breath Becomes Air",image:"images/when-breath-becomes-air.jpg"},{tab:"2026",title:"One Child",image:"images/one-child.jpg"}]},{name:"photos",label:"Visual-generation",columns:4,radius:1,color:"#fbbf24",blurb:"Private, public. Onscreen, offscreen. Waking, dreaming.",layout:"photos",items:[{image:"photos/01-soccer.jpg",caption:"first kick"},{image:"photos/02-smoothies.jpg",caption:"mango smoothies"},{image:"photos/03-cub-scouts.jpg",caption:"cub scouts gift exchange"},{image:"photos/04-shanghai-tower.jpg",caption:"oriental pearl tower, shanghai"},{image:"photos/05-skewers.jpg",caption:"night market skewers"},{image:"photos/06-hawker-noodles.jpg",caption:"hawker centre noodles"},{image:"photos/07-marina-bay.jpg",caption:"marina bay, singapore"},{image:"photos/08-hawker-shells.jpg",caption:"cockles and sea snails"},{image:"photos/09-rose-syrup.jpg",caption:"nasi lemak and rose syrup"},{image:"photos/10-hor-fun.jpg",caption:"hor fun"},{image:"photos/11-budapest-ice-cream.jpg",caption:"ice cream walk, budapest"},{image:"photos/12-basketball-rebound.jpg",caption:"going up for it"},{image:"photos/13-basketball-layup.jpg",caption:"layup"},{image:"photos/14-basketball-line.jpg",caption:"waiting in line"}]},{name:"anime",label:"Pretrain-video",columns:6,radius:.6,color:"#34d399",blurb:"Shows I love.",tabs:["past","2026","2027"],tabStyle:"index",tabTags:!1,kinds:[{name:"anime",label:"anime"},{name:"film",label:"films"},{name:"series",label:"series"}],items:[{tab:"past",title:"Frieren",image:"images/frieren.jpg",note:"beyond journey's end"},{tab:"past",title:"Mob Psycho 100",image:"images/mob-psycho-100.jpg"},{tab:"past",title:"Cowboy Bebop",image:"images/cowboy-bebop.jpg"},{tab:"past",title:"Mushishi",image:"images/mushishi.jpg"},{tab:"past",title:"Ping Pong the Animation",image:"images/ping-pong-the-animation.jpg"},{tab:"past",title:"Vinland Saga",image:"images/vinland-saga.jpg"},{tab:"past",title:"Made in Abyss",image:"images/made-in-abyss.jpg"},{tab:"past",title:"Showa Genroku Rakugo Shinju",image:"images/showa-genroku-rakugo-shinju.jpg"},{tab:"past",title:"Orb",image:"images/orb.jpg"},{tab:"past",title:"Attack on Titan",image:"images/attack-on-titan.jpg",note:"I rewatched Season 1 and wrote about it",noteHref:"2026/attack-on-titan-5-years-later.html"},{tab:"past",title:"Mushoku Tensei",image:"images/mushoku-tensei.jpg"},{tab:"past",title:"Perfect Blue",image:"images/perfect-blue.jpg"},{tab:"past",title:"The Tale of the Princess Kaguya",image:"images/tale-of-the-princess-kaguya.jpg"},{tab:"past",title:"Tokyo Godfathers",image:"images/tokyo-godfathers.jpg"},{tab:"past",title:"Your Name",image:"images/your-name.jpg"},{tab:"past",title:"Akame ga Kill!",image:"images/akame-ga-kill.jpg"},{tab:"past",title:"Chainsaw Man",image:"images/chainsaw-man.jpg"},{tab:"past",title:"Chihayafuru",image:"images/chihayafuru.jpg"},{tab:"past",title:"Cyberpunk: Edgerunners",image:"images/cyberpunk-edgerunners.jpg"},{tab:"past",title:"Death Note",image:"images/death-note.jpg"},{tab:"past",title:"Erased",image:"images/erased.jpg"},{tab:"past",title:"Fullmetal Alchemist: Brotherhood",image:"images/fullmetal-alchemist-brotherhood.jpg"},{tab:"past",title:"Future Diary",image:"images/future-diary.jpg"},{tab:"past",title:"Great Teacher Onizuka",image:"images/great-teacher-onizuka.jpg"},{tab:"past",title:"Haikyu!!",image:"images/haikyuu.jpg"},{tab:"past",title:"Hajime no Ippo",image:"images/hajime-no-ippo.jpg"},{tab:"past",title:"Hunter x Hunter (2011)",image:"images/hunter-x-hunter-2011.jpg"},{tab:"past",title:"Kaguya-sama: Love Is War",image:"images/kaguya-sama-love-is-war.jpg"},{tab:"past",title:"Kuroko's Basketball",image:"images/kuroko-no-basket.jpg"},{tab:"past",title:"Legend of the Galactic Heroes",image:"images/legend-of-the-galactic-heroes.jpg"},{tab:"past",title:"Monster",image:"images/monster.jpg"},{tab:"past",title:"Naruto",image:"images/naruto.jpg"},{tab:"past",title:"Naruto Shippuden",image:"images/naruto-shippuden.jpg"},{tab:"past",title:"Neon Genesis Evangelion",image:"images/neon-genesis-evangelion.jpg"},{tab:"past",title:"One Piece",image:"images/one-piece.jpg"},{tab:"past",title:"Oshi no Ko",image:"images/oshi-no-ko.jpg"},{tab:"past",title:"Re:Zero",image:"images/re-zero.jpg"},{tab:"past",title:"Run with the Wind",image:"images/run-with-the-wind.jpg"},{tab:"past",title:"Steins;Gate",image:"images/steins-gate.jpg"},{tab:"past",title:"Sword Art Online",image:"images/sword-art-online.jpg"},{tab:"past",title:"The Promised Neverland",image:"images/the-promised-neverland.jpg"},{tab:"past",title:"The Tatami Galaxy",image:"images/the-tatami-galaxy.jpg"},{tab:"past",title:"Your Lie in April",image:"images/your-lie-in-april.jpg"},{tab:"2026",title:"Classroom of the Elite",image:"images/classroom-of-the-elite-s1.jpg"},{tab:"2026",title:"Re:Zero Season 4",image:"images/re-zero-s4.jpg"},{tab:"past",kind:"film",title:"2001: A Space Odyssey",image:"images/2001-a-space-odyssey.png"},{tab:"past",kind:"film",title:"Darkest Hour",image:"images/darkest-hour.jpg"},{tab:"2026",kind:"film",title:"Decision to Leave",image:"images/decision-to-leave.jpg"},{tab:"2026",kind:"film",title:"Drive My Car",image:"images/drive-my-car.jpg"},{tab:"past",kind:"film",title:"Dunkirk",image:"images/dunkirk.jpg"},{tab:"2026",kind:"film",title:"Evil Does Not Exist",image:"images/evil-does-not-exist.jpg"},{tab:"2026",kind:"film",title:"F for Fake",image:"images/f-for-fake.jpg"},{tab:"2026",kind:"film",title:"Fallen Angels",image:"images/fallen-angels.jpg"},{tab:"past",kind:"film",title:"Inception",image:"images/inception.jpg"},{tab:"2026",kind:"film",title:"Memento",image:"images/memento.jpg"},{tab:"past",kind:"film",title:"Mickey 17",image:"images/mickey-17.jpg"},{tab:"past",kind:"film",title:"Oppenheimer",image:"images/oppenheimer.jpg"},{tab:"past",kind:"film",title:"Parasite",image:"images/parasite.jpg"},{tab:"2026",kind:"film",title:"Perfect Days",image:"images/perfect-days.jpg"},{tab:"2026",kind:"film",title:"Pulp Fiction",image:"images/pulp-fiction.jpg"},{tab:"past",kind:"film",title:"Star Wars",image:"images/star-wars.jpeg"},{tab:"past",kind:"series",title:"Breaking Bad",image:"images/breaking-bad.jpg"},{tab:"past",kind:"series",title:"Better Call Saul",image:"images/better-call-saul.jpg"},{tab:"past",kind:"series",title:"Reply 1988",image:"images/reply-1988.jpg"},{tab:"past",kind:"series",title:"When Life Gives You Tangerines",image:"images/when-life-gives-you-tangerines.jpg"}]},{name:"thoughts",label:"Thoughts",radius:.3,color:"#f87171",items:[],body:[{text:["I am obsessed with ",{text:"character analysis",href:"2026/article.html"}]},{heading:"Writing"},{list:[{text:"Ging's Unrivaled Genius",href:"2026/gings-unrivaled-genius.html"},{text:"Letters to Yvonne",href:"2026/letters.html"},{text:"Reflecting on Attack on Titan 5 Years Later",href:"2026/attack-on-titan-5-years-later.html"}]},{heading:"Collections"},{collections:[{text:"Lists",href:"lists/",sub:"things I like"},{text:"Imagination",href:"imagination/",sub:"pictures that stay with me"}]}]}];var gl=[0,30,60,120,150],As=150,yl=.6,kr=.005,vl=5,_l="button, dialog, a",ln=matchMedia("(prefers-reduced-motion: reduce)").matches;var Zt={current:null,hovered:null,mouse:{x:0,y:0},spin:{x:0,y:0}};var bl={midnight:{shades:null,hot:"#ffffff",wire:[.25,.9],glow:[.06,.15],dots:{color:"#ffffff",halo:.15,core:.9},additiveSparks:!0,pageBackground:"#0b0d17"},light:{shades:["#b4b4b4","#9a9a9a","#7c7c7c","#5c5c5c","#3a3a3a","#171717"],hot:"#000000",wire:[.4,.95],glow:[.05,.12],dots:{color:"#6b6b6b",halo:.12,core:.75},additiveSparks:!1,pageBackground:"#ffffff"}},Ts="midnight",wl=new Set;function Cs(){return bl[Ts]}function Rs(i){wl.add(i)}function ji(i,t){let e=Cs().shades;if(!e)return i.color;let n=[...t].sort((s,r)=>r.radius-s.radius).indexOf(i);return e[Math.min(n,e.length-1)]}function xl(i){Ts=i;let t=document.documentElement;i==="light"?t.dataset.theme="light":delete t.dataset.theme,document.querySelector('meta[name="theme-color"]')?.setAttribute("content",bl[i].pageBackground);let e=document.querySelector("#theme-toggle");e&&(e.textContent=i==="light"?"\u263E midnight":"\u2600 light",e.setAttribute("aria-label",i==="light"?"Switch to midnight mode":"Switch to light mode"));for(let n of wl)n(i)}function Ml(){xl(Ts),document.querySelector("#theme-toggle").addEventListener("click",()=>{xl(Ts==="light"?"midnight":"light")})}var Ji=29.97002997002997,Ee=[[82,0],[181,1],[243,2],[305,3],[338,4],[342,5],[343,6],[344,7],[345,8],[347,9],[348,10],[349,11],[350,12],[351,13],[352,19],[363,23],[364,24],[365,25],[366,26],[368,28],[370,29],[371,30],[372,31],[373,32],[374,33],[375,39],[383,40],[384,41],[385,42],[386,43],[387,44],[388,45],[389,46],[390,48],[393,49],[399,54],[406,60],[407,61],[408,62],[409,63],[411,69],[417,70],[420,72],[421,73],[422,74],[423,75],[424,76],[425,78],[428,79],[429,80],[430,81],[431,82],[432,83],[433,89],[441,90],[442,91],[443,92],[444,93],[445,94],[446,95],[447,96],[448,98],[451,99],[452,100],[453,101],[456,109],[464,110],[465,111],[466,112],[467,113],[468,119],[475,120],[478,122],[479,123],[480,124],[481,125],[482,126],[483,128],[486,129],[487,130],[488,131],[489,132],[491,139],[500,141],[501,142],[502,143],[503,144],[504,145],[505,148],[509,149],[510,150],[511,151],[514,159],[521,168],[526,169],[533,170],[536,172],[537,173],[538,174],[539,175],[540,176],[541,178],[544,179],[545,180],[546,181],[547,182],[549,189],[557,190],[558,191],[559,192],[560,193],[561,194],[562,195],[563,196],[564,198],[567,199],[568,200],[569,201],[572,209],[580,210],[581,211],[582,212],[583,213],[584,214],[585,219],[591,220],[595,223],[596,224],[597,225],[598,226],[600,228],[602,229],[603,230],[604,231],[605,232],[606,233],[607,239],[615,240],[617,242],[618,243],[619,244],[620,245],[621,246],[622,248],[625,249],[626,250],[627,251],[630,255],[631,257],[638,260],[639,261],[640,262],[641,263],[644,265],[645,266],[646,267],[647,268],[648,269],[650,271],[652,272],[653,273],[654,274],[655,275],[656,276],[659,278],[660,279],[661,280],[662,281],[663,282],[664,283],[667,285],[668,286],[669,287],[670,288],[673,291],[675,292],[676,293],[677,294],[679,295],[681,297],[682,298],[683,299],[684,300],[685,301],[686,303],[689,304],[690,305],[691,306],[695,309],[696,310],[697,311],[698,312],[699,313],[702,315],[703,316],[704,317],[705,318],[706,319],[708,321],[709,323],[712,324],[713,325],[717,328],[718,329],[719,330],[720,331],[722,333],[724,334],[725,335],[726,336],[727,337],[728,338],[731,340],[732,341],[733,342],[734,343],[735,344],[737,345],[739,347],[740,348],[741,349],[742,350],[743,351],[745,353],[747,354],[748,355],[749,356],[753,359],[754,360],[755,361],[756,362],[757,363],[760,365],[761,366],[762,367],[763,368],[764,369],[766,371],[768,372],[769,373],[770,374],[771,375],[775,378],[776,379],[777,380],[778,381],[780,383],[782,384],[783,385],[784,386],[785,387],[790,391],[791,392],[792,393],[793,394],[795,395],[797,397],[798,398],[799,399],[800,400],[801,401],[802,403],[805,404],[806,405],[807,406],[811,409],[812,410],[813,411],[814,412],[815,413],[818,415],[819,416],[820,417],[821,418],[822,419],[824,421],[825,423],[828,424],[829,425],[830,426],[833,428],[834,429],[835,430],[836,431],[837,432],[838,433],[840,434],[841,435],[842,436],[843,437],[844,438],[848,441],[849,442],[850,443],[851,444],[853,445],[855,447],[856,448],[857,449],[858,450],[859,451],[861,453],[863,454],[864,455],[865,456],[869,459],[870,460],[871,461],[872,462],[873,463],[876,465],[877,466],[878,467],[879,468],[882,470],[883,471],[884,472],[885,473],[886,474],[888,475],[889,476],[890,477],[891,478],[892,479],[893,480],[894,481],[896,482],[897,483],[898,484],[899,485],[900,486],[903,488],[904,489],[905,490],[906,491],[908,493],[910,494],[911,495],[912,496],[913,497],[917,500],[918,501],[919,502],[920,503],[921,511],[922,521],[942,523],[943,524],[944,525],[945,526],[946,532],[954,533],[955,534],[956,535],[957,536],[958,537],[959,538],[960,539],[961,541],[964,542],[965,543],[966,544],[969,546],[970,547],[971,548],[972,549],[973,550],[974,551],[976,552],[977,553],[978,554],[979,555],[980,556],[981,562],[989,563],[991,565],[992,566],[993,567],[994,568],[995,569],[996,571],[999,572],[1e3,573],[1001,574],[1004,576],[1005,577],[1006,578],[1007,579],[1008,580],[1009,581],[1012,583],[1013,584],[1014,585],[1015,586],[1016,592],[1023,601],[1034,602],[1035,603],[1036,604],[1039,606],[1040,607],[1041,608],[1042,609],[1043,610],[1044,611],[1047,613],[1048,614],[1049,615],[1050,616],[1051,622],[1059,623],[1061,625],[1062,626],[1063,627],[1064,628],[1065,629],[1066,631],[1069,632]];var Zh=([i,t,e,n])=>[(10+i)/1.2,(12+t)/1.24,(10+e)/1.2,(12+n)/1.24],Ls=[{id:"clock",label:"Clock",box:[0,0,45,14],tag:[90,56]},{id:"pc",label:"PC",box:[52,0,78,13],tag:[525,56]},{id:"mar",label:"MAR",box:[0,15,44,31],tag:[316,213]},{id:"ram",label:"RAM",box:[0,31,44,58],tag:[90,338]},{id:"ir",label:"IR",box:[15,60,46,75],tag:[395,558]},{id:"step",label:"Step register",box:[0,66,16,82],tag:[90,560]},{id:"eeprom",label:"EEPROM",box:[8,84,34,98],tag:[158,741]},{id:"word",label:"Control word",box:[55,89,83,100],tag:[548,863]},{id:"bus",label:"Bus",box:[45,0,53,100]},{id:"a",label:"A",box:[52,14,84,32],tag:[525,211]},{id:"flags",label:"Flags",box:[84,17,97,32],tag:[792,231]},{id:"alu",label:"ALU",box:[52,32,97,49],tag:[525,344]},{id:"b",label:"B",box:[52,49,97,60],tag:[525,474]},{id:"out",label:"OUT",box:[52,61,84,76],tag:[525,566]},{id:"display",label:"Display",box:[84,61,100,71],tag:[794,614]}].map(i=>({...i,video:Zh(i.box)})),oy=Object.fromEntries(Ls.map(i=>[i.id,i])),Tl=[["HLT","halt the computer"],["MI","Memory address register in"],["RI","RAM in"],["RO","RAM out"],["II","Instruction register in"],["IO","Instruction register out"],["AI","A register in"],["AO","A register out"],["EO","Sum out"],["SU","Subtract"],["BI","B register in"],["OI","Output register in"],["CE","Counter enable"],["CO","Program counter out"],["J","Jump (Program counter in)"],["FI","Flag register in"]],zr=i=>i==="EO"?"\u03A3O":i,Kh={RO:"ram",IO:"ir",AO:"a",EO:"alu",CO:"pc"},$h={MI:"mar",RI:"ram",II:"ir",AI:"a",BI:"b",OI:"out",J:"pc"};function Cl(i){let t=i.sig.map(s=>Kh[s]).find(Boolean)||null,e=i.sig.map(s=>$h[s]).filter(Boolean),n=[];return i.sig.includes("CE")&&n.push("pc"),i.sig.includes("FI")&&n.push("flags"),i.sig.includes("OI")&&n.push("display"),{writer:t,readers:e,touched:n}}var Qh=[["MI","CO"],["RO","II","CE"]],Is={0:{name:"NOP",steps:[]},1:{name:"LDA",steps:[["IO","MI"],["RO","AI"]]},2:{name:"ADD",steps:[["IO","MI"],["RO","BI"],["EO","AI","FI"]]},3:{name:"SUB",steps:[["IO","MI"],["RO","BI"],["EO","AI","SU","FI"]]},4:{name:"STA",steps:[["IO","MI"],["AO","RI"]]},5:{name:"LDI",steps:[["IO","AI"]]},6:{name:"JMP",steps:[["IO","J"]]},7:{name:"JC",steps:[["IO","J"]],when:"carry"},8:{name:"JZ",steps:[["IO","J"]],when:"zero"},14:{name:"OUT",steps:[["AO","OI"]]},15:{name:"HLT",steps:[["HLT"]]}},Rl=[[0,14,0,"OUT"],[1,2,15,"ADD 15"],[2,7,4,"JC 4"],[3,6,0,"JMP 0"],[4,3,15,"SUB 15"],[5,14,0,"OUT"],[6,8,0,"JZ 0"],[7,6,4,"JMP 4"]],tu=[[0,3,"count up to 255"],[4,7,"count down to 0"],[15,15,"put 1 into address 15"]];function eu(i){let t=new Array(16).fill(0);Rl.forEach(([m,g,y])=>t[m]=g<<4|y),t[15]=1;let e=0,n=0,s=0,r=0,a=0,o=0,l=0,c=0,h=[],d=[],p=0;for(;d.length<i;){for(let g=0;g<5;g++){g===0&&(p=e);let y=Is[s>>4]||Is[0],f=g<2?Qh[g]:y.steps[g-2]||[];g>=2&&y.when&&!(y.when==="carry"?l:c)&&(f=[]);let u=U=>f.includes(U),E=u("SU")?r+(~a&255)+1:r+a,S=E&255,w=null;u("CO")&&(w=e),u("RO")&&(w=t[n]),u("IO")&&(w=s&15),u("AO")&&(w=r),u("EO")&&(w=S),h.push({t:g,sig:f,bus:w,pc:e,mar:n,ir:s,a:r,b:a,alu:S,out:o,cf:l,zf:c,at:p}),u("MI")&&(n=w&15),u("II")&&(s=w),u("AI")&&(r=w),u("BI")&&(a=w),u("OI")&&(o=w,d.push(h.length-1)),u("J")&&(e=w&15),u("CE")&&(e=e+1&15),u("FI")&&(l=E>255?1:0,c=S===0?1:0)}let m=(Is[s>>4]||Is[0]).name;for(let g=h.length-5;g<h.length;g++)h[g].instr=m}return{steps:h,outs:d}}var nu=null,iu=()=>nu??(nu=eu(700)),Sl=null;function su(){return window.rough?Promise.resolve(window.rough):(Sl??(Sl=new Promise(i=>{let t=document.createElement("script");t.src="https://cdn.jsdelivr.net/npm/roughjs@4.6.6/bundled/rough.js",t.onload=()=>i(window.rough),t.onerror=()=>i(null),document.head.append(t)})),Sl)}var ru="http://www.w3.org/2000/svg";function le(i,t={},e){let n=document.createElementNS(ru,i);for(let s in t)t[s]!=null&&n.setAttribute(s,t[s]);return e?.append(n),n}var Br=(i,t)=>getComputedStyle(document.documentElement).getPropertyValue(i).trim()||t;function Il(i,t){let e=t?t.svg(i):null,n=s=>(i.append(s),s);return{rect(s,r,a,o,l,c){return e?n(e.rectangle(s,r,a,o,{...l,seed:c})):le("rect",{x:s,y:r,width:a,height:o,rx:3,fill:l.fill&&l.fillStyle==="solid"?l.fill:"none",stroke:l.stroke,"stroke-width":l.strokeWidth,"stroke-dasharray":l.strokeLineDash?.join(" ")},i)},line(s,r,a,o,l,c){return e?n(e.line(s,r,a,o,{...l,seed:c})):le("line",{x1:s,y1:r,x2:a,y2:o,stroke:l.stroke,"stroke-width":l.strokeWidth,"stroke-linecap":"round"},i)},path(s,r,a){return e?n(e.linearPath(s,{...r,seed:a})):le("polyline",{points:s.map(o=>o.join(",")).join(" "),fill:"none",stroke:r.stroke,"stroke-width":r.strokeWidth,"stroke-linejoin":"round","stroke-linecap":"round"},i)},circle(s,r,a,o,l){return e?n(e.circle(s,r,a,{...o,seed:l})):le("circle",{cx:s,cy:r,r:a/2,fill:o.fill&&o.fillStyle==="solid"?o.fill:"none",stroke:o.stroke,"stroke-width":o.strokeWidth},i)}}}var Ae=(i,t,e,n,s,r="start")=>{let a=le("text",{x:t,y:e,class:s,"text-anchor":r},i);return a.textContent=n,a},Zi={w:1e3,h:1e3*2160/2280};function au(i,t,e){i.replaceChildren(),i.setAttribute("viewBox",`0 0 ${Zi.w} ${Zi.h}`);let n=Il(i,e),{writer:s,readers:r,touched:a}=Cl(t),o=c=>c===s?"writes":r.includes(c)||a.includes(c)?"reads":"quiet",l=Ls.filter(c=>o(c.id)==="quiet").concat(Ls.filter(c=>o(c.id)!=="quiet"));for(let c of l){let h=o(c.id),[d,p,m,g]=c.video,y=d*10,f=p*Zi.h/100,u=(m-d)*10,E=(g-p)*Zi.h/100;n.rect(y,f,u,E,{roughness:1.1,bowing:1,stroke:h==="quiet"?"rgba(255,255,255,0.4)":"#fff",strokeWidth:h==="writes"?5:h==="reads"?3.5:1.6,strokeLineDash:h==="reads"?[14,10]:void 0},11+Ls.indexOf(c));let S=c.label,w=S.length*13+20,U=c.id==="bus",[R,T]=U?[y+u/2-16,Zi.h*.42]:c.tag,C=le("g",{class:`sap-tag ${h}`},i);U&&C.setAttribute("transform",`rotate(90 ${R+16} ${T+16})`),le("rect",{x:R,y:T,width:w,height:32,rx:4},C),Ae(C,R+10,T+22,S)}}var El={w:600,h:636},ee={x:282,y:40,w:36,h:470},Ps=14,En=336,Fe=250,Ot={mar:{x:Ps,y:40,w:Fe,h:62,label:"MAR",bits:4},ram:{x:Ps,y:116,w:Fe,h:214,label:"RAM"},ir:{x:Ps,y:344,w:Fe,h:62,label:"IR",bits:8},eeprom:{x:Ps,y:420,w:Fe,h:90,label:"EEPROM"},pc:{x:En,y:40,w:Fe,h:62,label:"PC",bits:4},a:{x:En,y:116,w:Fe,h:62,label:"A",bits:8},alu:{x:En,y:192,w:Fe-74,h:62,label:"ALU",bits:8},flags:{x:En+Fe-64,y:192,w:64,h:62,label:"Flags"},b:{x:En,y:268,w:Fe,h:62,label:"B",bits:8},out:{x:En,y:344,w:Fe,h:62,label:"OUT",bits:8},display:{x:En,y:420,w:Fe,h:90,label:"Display"},word:{x:En,y:524,w:Fe,h:104,label:"Control word"}},ou=["abcdef","bc","abdeg","abcdg","bcfg","acdfg","acdefg","abc","abcdefg","abcdfg"],lu={a:"M4 1h22l-4 4h-14z",b:"M27 3v22l-4-3v-15z",c:"M27 29v22l-4-4v-15z",d:"M4 53h22l-4-4h-14z",e:"M3 29v22l4-4v-15z",f:"M3 3v22l4-3v-15z",g:"M5 27l3-2.5h14l3 2.5l-3 2.5h-14z"};function cu(i,t,e,n,s,r){let a=le("g",{class:"sap-display"},i);le("rect",{x:t,y:e,width:n,height:s,rx:6,class:"sap-display-glass"},a),le("rect",{x:t,y:e,width:n,height:s,rx:6,fill:"url(#sap-scan)"},a);let o=String(r).padStart(3," "),l=34,c=t+(n-l*3)/2+4;[...o].forEach((h,d)=>{let p=h===" "?"":ou[+h],m=le("g",{transform:`translate(${c+d*l} ${e+(s-54)/2}) skewX(-7)`},a);for(let g of"abcdefg")le("path",{d:lu[g],class:p.includes(g)?"seg on":"seg"},m)})}function hu(i,t,e){i.replaceChildren();let n=Br("--text","#fff"),s=Br("--muted","#888"),r=Br("--line","#444"),a=Il(i,e),{writer:o,readers:l,touched:c}=Cl(t),h=C=>C===o||l.includes(C)||c.includes(C),d=le("defs",{},i),p=le("pattern",{id:"sap-scan",width:4,height:4,patternUnits:"userSpaceOnUse"},d);le("rect",{width:4,height:1.2,fill:"rgba(255,255,255,0.05)"},p);let m=le("filter",{id:"sap-glow",x:"-50%",y:"-50%",width:"200%",height:"200%"},d);le("feGaussianBlur",{stdDeviation:2.4,result:"b"},m);let g=le("feMerge",{},m);le("feMergeNode",{in:"b"},g),le("feMergeNode",{in:"b"},g),le("feMergeNode",{in:"SourceGraphic"},g);let y={roughness:1.4,bowing:2,stroke:r,strokeWidth:1.1};a.line(ee.x,ee.y,ee.x,ee.y+ee.h,y,1),a.line(ee.x+ee.w,ee.y,ee.x+ee.w,ee.y+ee.h,y,2),Ae(i,ee.x+ee.w/2,ee.y-14,"BUS","sap-label","middle");for(let C of["mar","ram","ir","pc","a","alu","b","out"]){let b=Ot[C],_=b.y+31,H=b.x<ee.x?ee.x:ee.x+ee.w;le("path",{d:`M${H} ${_-3.5}l3.5 3.5l-3.5 3.5l-3.5 -3.5z`,class:h(C)?"sap-node on":"sap-node"},i)}let f=20;for(let C in Ot){let b=Ot[C],_=h(C)||(C==="eeprom"||C==="word")&&t.sig.length;a.rect(b.x,b.y,b.w,b.h,{roughness:1.3,bowing:1.2,stroke:_?n:r,strokeWidth:C===o?2.2:_?1.6:1,strokeLineDash:_&&C!==o&&C!=="eeprom"&&C!=="word"?[6,5]:void 0},f++),Ae(i,b.x+12,b.y+20,b.label.toUpperCase(),_?"sap-label on":"sap-label")}let u=(C,b,_,A=0)=>{let H=b.toString(2).padStart(_,"0");for(let F=0;F<_;F++){let V=H[F]==="1";a.circle(C.x+18+A+F*20,C.y+43,11,{roughness:.7,stroke:V?n:r,strokeWidth:1,fill:V?n:void 0,fillStyle:"solid"},200+F)}},E=(C,b,_="sap-value")=>Ae(i,C.x+C.w-12,C.y+22,String(b),_,"end");u(Ot.mar,t.mar,4),E(Ot.mar,t.mar),u(Ot.pc,t.pc,4),E(Ot.pc,t.pc),u(Ot.ir,t.ir,8),E(Ot.ir,t.t>=2?`${t.instr} ${t.ir&15}`:""),u(Ot.a,t.a,8),E(Ot.a,t.a),u(Ot.alu,t.alu,8),E(Ot.alu,t.alu),u(Ot.b,t.b,8),E(Ot.b,t.b),u(Ot.out,t.out,8),E(Ot.out,t.out),u(Ot.flags,t.cf<<1|t.zf,2,2),Ae(i,Ot.flags.x+20,Ot.flags.y+58,"C","sap-small","middle"),Ae(i,Ot.flags.x+40,Ot.flags.y+58,"Z","sap-small","middle"),cu(i,Ot.display.x+20,Ot.display.y+28,Ot.display.w-40,52,t.out);let S=Ot.word,w=(S.w-24)/8;Tl.forEach(([C],b)=>{let _=t.sig.includes(C),A=S.x+12+w*(b%8+.5),H=S.y+40+Math.floor(b/8)*36;a.circle(A,H,12,{roughness:.7,stroke:_?n:r,strokeWidth:1,fill:_?n:void 0,fillStyle:"solid"},700+b),Ae(i,A,H+19,zr(C),_?"sap-small on":"sap-small","middle")});let U=[...Rl.map(([C,,,b])=>[C,b]),[15,"1"]],R=C=>Ot.ram.y+46+C*18.5;U.forEach(([C,b],_)=>{let A=R(_),H=C===t.at,F=t.sig.includes("RO")&&t.mar===C;H&&Ae(i,Ot.ram.x+12,A,"\u2192","sap-code on"),F&&a.circle(Ot.ram.x+92,A-5,8,{roughness:.5,stroke:n,strokeWidth:1,fill:n,fillStyle:"solid"},300),Ae(i,Ot.ram.x+46,A,String(C),"sap-code dim","end"),Ae(i,Ot.ram.x+54,A,b,H?"sap-code on":"sap-code")});for(let[C,b,_]of tu){let A=U.findIndex(([Y])=>Y===C),H=U.findIndex(([Y])=>Y===b),F=R(A)-12,V=R(H)+3;H>A&&a.line(Ot.ram.x+112,F,Ot.ram.x+112,V,{roughness:1,stroke:r,strokeWidth:1},400+A),Ae(i,Ot.ram.x+120,(F+V)/2+4,_,"sap-note")}let T=Ot.eeprom;for(let C=0;C<5;C++){let b=T.x+24+C*30;a.circle(b,T.y+42,10,{roughness:.6,stroke:C===t.t?n:r,strokeWidth:1,fill:C===t.t?n:void 0,fillStyle:"solid"},500+C),Ae(i,b,T.y+62,`T${C}`,C===t.t?"sap-small on":"sap-small","middle")}if(Ae(i,T.x+12,T.y+82,t.sig.length?t.sig.map(zr).join("  "):"","sap-code on"),o){let C=V=>Ot[V].x<ee.x?Ot[V].x+Ot[V].w:Ot[V].x,b=V=>Ot[V].y+31,_=ee.x+ee.w/2,A={roughness:.9,bowing:1,stroke:n,strokeWidth:1.8};l.forEach((V,Y)=>{let G=C(V),tt=b(V),D=G>_?-1:1;a.path([[C(o),b(o)],[_,b(o)],[_,tt],[G,tt]],A,600+Y),a.line(G,tt,G+D*9,tt-6,A,610+Y),a.line(G,tt,G+D*9,tt+6,A,620+Y)});let H=[b(o),...l.map(b)],F=(Math.min(...H)+Math.max(...H))/2;le("rect",{x:ee.x+3,y:F-14,width:ee.w-6,height:22,class:"sap-busval-bg"},i),Ae(i,ee.x+ee.w/2,F+3,String(t.bus),"sap-busval","middle")}}var Vr=Ee[0][0];function uu(i){if(i<Vr)return-1;let t=0,e=Ee.length-1;if(i>=Ee[e][0])return Ee[e][1];for(;e-t>1;){let o=t+e>>1;Ee[o][0]<=i?t=o:e=o}let[n,s]=Ee[t],[r,a]=Ee[e];return s+(a-s)*(i-n)/(r-n)}function du(i){if(i<=0)return Vr;let t=0,e=Ee.length-1;if(i>=Ee[e][1])return Ee[e][0];for(;e-t>1;){let o=t+e>>1;Ee[o][1]<=i?t=o:e=o}let[n,s]=Ee[t],[r,a]=Ee[e];return n+(r-n)*(i-s)/(a-s)}function Al(i,t){let e=uu(i*Ji);if(e<0)return 0;let n=Math.floor(e),s=Math.min(n+1,t.length-1);return Math.floor(t[n]+(t[s]-t[n])*(e-n))}function pu(i,t){if(i<=t[0])return Vr/Ji+.01;let e=0;for(;e+1<t.length&&t[e+1]<=i;)e++;let n=Math.min(e+1,t.length-1),s=e+(t[n]===t[e]?0:(i-t[e])/(t[n]-t[e]));return du(s)/Ji}function Pl(i,t,e){let{steps:n,outs:s}=iu(),r=-1,a=null,o=null,l=window.rough||null,c=0,h=0,d=Array.from({length:10},(Q,pt)=>2**-pt),p=1/16,m=0,g=!1,y=0,f=0,u=!1,E=()=>d[m],S=()=>m===0?"1\xD7":`1/${2**m}\xD7`;i.innerHTML=`
    <svg class="sap-diagram" viewBox="0 0 ${El.w} ${El.h}" role="img" aria-label="SAP-1"></svg>
    <div class="sap-controls">
      <span class="sap-clk" aria-live="off">clk 0</span>
      <button type="button" data-act="back" aria-label="\u2039">\u2039</button>
      <button type="button" data-act="play" aria-label="\u25B6">\u25B6</button>
      <button type="button" data-act="stop" aria-label="\u25A0">\u25A0</button>
      <button type="button" data-act="next" aria-label="\u203A">\u203A</button>
      <span class="sap-speed" role="slider" tabindex="0" aria-label="clk"
        aria-valuemin="0" aria-valuemax="${d.length-1}">1\xD7</span>
    </div>
    <div class="sap-scenes" role="group">
      <button type="button" data-scene="up" aria-pressed="false">count up to 255</button>
      <button type="button" data-scene="down" aria-pressed="false">count down to 0</button>
    </div>
    <p class="sap-glossary-head">CONTROL WORD</p>
    <dl class="sap-glossary">
      ${Tl.map(([Q,pt])=>`<div data-sig="${Q}"><dt>${zr(Q)}</dt><dd>${pt}</dd></div>`).join("")}
    </dl>`;let w=i.querySelector(".sap-diagram"),U=i.querySelector(".sap-clk"),R=i.querySelector('[data-act="play"]'),T=i.querySelector(".sap-speed"),C=i.querySelectorAll("[data-scene]"),b=Object.fromEntries([...i.querySelectorAll("[data-sig]")].map(Q=>[Q.dataset.sig,Q]));function _(Q,pt){if(Q===r&&!pt)return;r=Q;let Mt=n[r];hu(w,Mt,l),au(t,Mt,l),U.textContent=`clk ${r}`;for(let kt in b)b[kt].classList.toggle("on",Mt.sig.includes(kt))}let A=()=>(e.duration||1/0)-.05;function H(Q){e.seeking||Math.abs(e.currentTime-Q)<.5/Ji||(u=!0,e.currentTime=Q)}function F(Q){c=requestAnimationFrame(F);let pt=Math.min(.25,(Q-(f||Q))/1e3);if(f=Q,a!=null)return;let Mt=e.currentTime;if(g)y=Math.min(A(),y+pt*E()),y>=A()&&G(),H(y),Mt=y;else if(!e.paused&&Q-h<70)return;let kt=Math.min(n.length-1,Al(Mt,s));if(o!=null&&kt>=o){let It=o;o=null,j(It);return}kt!==r&&(h=Q,_(kt))}c=requestAnimationFrame(F);let V=()=>g||!e.paused,Y=()=>{R.textContent=V()?"\u275A\u275A":"\u25B6"};function G(){g=!1,Y()}function tt(){a=null,E()>=p?(g=!1,e.playbackRate=e.defaultPlaybackRate=E(),e.play().catch(()=>{})):(y=e.currentTime,g=!0,e.pause()),Y()}function D(){G(),e.pause()}function j(Q){Q=Math.max(0,Math.min(n.length-1,Q)),D(),a=Q,_(Q);let pt=pu(Q,s);Number.isFinite(pt)&&(u=!0,e.currentTime=y=Math.min(pt,A()))}let et=()=>{a=null,g=!1,Y()},rt=()=>{u||(y=e.currentTime)},At=()=>{u=!1};e.addEventListener("play",et),e.addEventListener("pause",Y),e.addEventListener("seeking",rt),e.addEventListener("seeked",At),Y();function Ft(Q){C.forEach(pt=>pt.setAttribute("aria-pressed",String(pt.dataset.scene===Q)))}function X(Q){if(Q=Math.max(0,Math.min(d.length-1,Q)),Q===m)return;let pt=V();if(m=Q,nt(),pt){if(g&&E()<p)return;if(!g&&E()>=p){e.playbackRate=e.defaultPlaybackRate=E();return}tt()}}function nt(){T.textContent=S(),T.setAttribute("aria-valuenow",String(m)),T.setAttribute("aria-valuetext",S())}nt();let yt=14;T.addEventListener("pointerdown",Q=>{Q.preventDefault();let pt=Q.clientX,Mt=m;try{T.setPointerCapture(Q.pointerId)}catch{}T.classList.add("dragging");let kt=ne=>X(Mt-Math.round((ne.clientX-pt)/yt)),It=()=>{T.classList.remove("dragging"),T.removeEventListener("pointermove",kt),T.removeEventListener("pointerup",It),T.removeEventListener("pointercancel",It)};T.addEventListener("pointermove",kt),T.addEventListener("pointerup",It),T.addEventListener("pointercancel",It)}),T.addEventListener("keydown",Q=>{(Q.key==="ArrowRight"||Q.key==="ArrowUp")&&(X(m-1),Q.preventDefault()),(Q.key==="ArrowLeft"||Q.key==="ArrowDown")&&(X(m+1),Q.preventDefault())}),i.onclick=Q=>{let pt=Q.target.closest("button");if(!pt)return;Q.detail>0&&pt.blur();let Mt=pt.dataset.act;Mt&&(o=null),Mt==="next"&&j(r+1),Mt==="back"&&j(r-1),Mt==="stop"&&(Ft(null),j(0)),Mt==="play"&&(V()?D():tt());let kt=(It,ne)=>{j(It),o=ne,tt()};pt.dataset.scene==="up"&&(Ft("up"),kt(s[0],s[255]+1)),pt.dataset.scene==="down"&&(Ft("down"),kt(s[256],s[511]+1))};let ot=new MutationObserver(()=>_(r,!0));return ot.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]}),_(Math.max(0,Al(e.currentTime||0,s)),!0),l||su().then(Q=>{Q&&(l=Q,_(r,!0))}),function(){cancelAnimationFrame(c),g=!1,e.playbackRate=e.defaultPlaybackRate=1,e.removeEventListener("play",et),e.removeEventListener("pause",Y),e.removeEventListener("seeking",rt),e.removeEventListener("seeked",At),ot.disconnect(),i.replaceChildren(),t.replaceChildren()}}var fu="thoughts",mu=[{title:"Resentment is needing others to change so you can stay the same",by:"Carmen, Altered",url:"https://altered.substack.com/p/resentment",published:"2026-03-14",image:"https://substackcdn.com/image/fetch/$s_!V8GP!,w_1200,h_675,c_fill,f_jpg,q_auto:good,fl_progressive:steep,g_auto/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa965ae01-31eb-4d4e-a813-be050fdfe392_622x375.jpeg"},{title:"The Value of a Fraud | Mob Psycho 100",by:"Kyle Robes",url:"https://www.youtube.com/watch?v=JkyfiQmGD2s",published:"2021-05-15",seconds:728},{title:"Peak Dumbass - A Reflection on Cheetu",by:"Mathwiz",url:"https://www.youtube.com/watch?v=YZBMSxcPo6A&t=312s",published:"2020-04-22",seconds:473},{title:"The Ultimate Motivation in Haikyuu",by:"Aleczandxr",url:"https://www.youtube.com/watch?v=_P2QtmF9-bI",published:"2019-07-26",seconds:696},{title:"\u3010Attack on Titan\uFF5CErwin Smith\u3011Atonement",by:"S.Yushan",url:"https://www.youtube.com/watch?v=NngTZr1bZGM",published:"2019-07-24",seconds:243},{title:"Passing the Torch in Naruto",by:"Mathwiz",url:"https://www.youtube.com/watch?v=KLYVrzset8k",published:"2019-04-27",seconds:604},{title:"Where to Draw the Line | Lining in Animation",by:"Any-mation",url:"https://www.youtube.com/watch?v=CIVKpaLFc3w",published:"2018-04-12",seconds:570},{title:"Isao Takahata | Animating Reality",by:"Any-mation",url:"https://www.youtube.com/watch?v=5Ef78Lwd_Ok",published:"2017-12-02",seconds:841},{title:"12 Years A Slave - The Cinema of Time",by:"The House of Tabula",url:"https://www.youtube.com/watch?v=TJoUP1DaZHg",published:"2017-08-17",seconds:867},{title:"Afternoon Class - Animation Short Film (2014)",by:"Osro",url:"https://www.youtube.com/watch?v=CAYDRIbXFAc",published:"2017-07-26",seconds:230},{title:"Understanding Disaster, Part 4: Yokohama Kaidashi Kikou and the Harmonious Apocalypse",by:"Pause and Select",url:"https://www.youtube.com/watch?v=npLVlJTH_mk",published:"2016-12-18",seconds:1192},{title:"Lessons from 2025: Non-Linearity, The Games We Play, Side Questing",by:"Martin Sit",url:"https://martinsit.ca/writing/lessons-from-2025",published:"2025-12-31"},{title:"Gradient Descent as an Approach to Life",by:"Annie Grace Hu",url:"https://anniehu.com/writing/life/gradient-descent-life",published:"2026-07"},{title:"When does generative AI qualify for fair use?",by:"Suchir Balaji",kind:"learning",url:"https://suchir.net/fair_use.html",published:"2024-10-23"},{title:"Triton Flash Attention Kernel Walkthrough: The Forward Pass",by:"Nathan Chen",url:"https://nathanchen.me/public/Triton-Flash-Attention-Kernel-Walkthrough.html",published:"2026-09-25"},{title:"CS 61A: Structure and Interpretation of Computer Programs",by:"UC Berkeley",url:"https://cs61a.org/fa26/",published:"2026-08"},{title:"Nat Friedman",by:"nat.org",url:"https://nat.org/",published:"2026-11-23"},{title:"CS Self-Learning Guide",by:"csdiy.wiki",url:"https://csdiy.wiki/en/",published:"2024-06-05"},{title:"Proofs from THE BOOK (Fourth Edition)",by:"Martin Aigner and G\xFCnter M. Ziegler",url:"https://dl.icdst.org/pdfs/files4/0416301a6c3d89a7e392484768bb82e7.pdf",published:"2010"},{title:"On the Tradeoffs of SSMs and Transformers | Goomba Lab",by:"Albert Gu, Goomba Lab",url:"https://goombalab.github.io/blog/2025/tradeoffs/",published:"2025-07-08"},{title:"Competitive Programming Problemset",by:"Quant Memo",url:"https://quantmemo.com/sheets/cp-ladder",published:"2026-05-30"},{title:"21-295: Putnam Seminar (2026)",by:"Po-Shen Loh, Carnegie Mellon",url:"https://www.math.cmu.edu/~ploh/2026-putnam.shtml",published:"2026-09-06"},{title:"Writing",by:"Brian Hamilton",url:"https://bdhamilton.com/writing/",published:"2022-09-22"},{title:"Two new essays on ignorance and moral reasoning (Haidt)",by:"Brian Hamilton",url:"https://bdhamilton.com/blog/2025/12/new-essays-on-ignorance/haidt.pdf",published:"2025-12-02"},{title:"Interview with Thomas A. Tombrello",by:"Caltech Oral Histories",url:"https://digital.archives.caltech.edu/collections/OralHistories/OH_Tombrello_T/OH_Tombrello_T.pdf",published:"2010-12-26"},{title:"The 92-Year-Old Mathematician and the Teenage Apprentice",by:"Gregory Barber, The New York Times",url:"https://www.nytimes.com/2026/09/06/science/92-year-old-mathematician-apprentice.html",published:"2026-09-06"},{title:"introducing an italian poet to kendrick lamar",by:"GUS",url:"https://www.youtube.com/watch?v=q5dqCeNEIFU",published:"2026-05-03",seconds:1447},{title:"Stanford CS25: Transformers United V6 I On the Tradeoffs of State Space Models and Transformers",by:"Stanford Online",url:"https://www.youtube.com/watch?v=OyimE74UMF8",published:"2026-04-27",seconds:4627},{title:"What is inference engineering? Deepdive",by:"Gergely Orosz",url:"https://newsletter.pragmaticengineer.com/p/what-is-inference-engineering",published:"2026-03-31"},{title:"I Don\u2019t Know How To Talk About Naruto",by:"Aleczandxr",url:"https://www.youtube.com/watch?v=I1coPARpOKo",published:"2026-01-30",seconds:494},{title:'Pastor Jason Min - "A Beautiful God" 7/18 Evening Sermon (2025 CCC Family Retreat)',by:"Christ Central Church",url:"https://www.youtube.com/watch?v=uRwji4TAiJk",published:"2025-07-20",seconds:2760},{title:"Dynamic Chunking for End-to-End Hierarchical Sequence Modeling",by:"Hwang, Wang and Gu",url:"https://arxiv.org/pdf/2507.07955",published:"2025-07-10"},{title:"Akihabara: Death and Rebirth",by:"Pause and Select",url:"https://www.youtube.com/watch?v=o4y_j329Y_Y",published:"2025-06-08",seconds:3242},{title:"\u6D6E\u751F\u4E00\u620F-WOLO | Animated Short Film | MV",by:"Sheya Chen",url:"https://www.youtube.com/watch?v=8IXrYCNVtEI",published:"2025-05-20",seconds:180},{title:"Morena Prudo: Hunter x Hunter\u2019s Poisonous Progeny",by:"Aleczandxr",url:"https://www.youtube.com/watch?v=jJpkKzcc6wU&t=5s",published:"2025-03-22",seconds:733},{title:"Adolescence's Owen Cooper and Erin Doherty Break Down The Therapy Episode | (One) Shot By Shot",by:"Still Watching Netflix",url:"https://www.youtube.com/watch?v=F7BRIlYFpPY",published:"2025-03-18",seconds:435},{title:"\u5229\u6BD4\u300A\u8DF3\u697C\u673A\u300B(\u5B98\u65B9\u6B4C\u8BCDMV)\uFF5CLBI - Jumping Machine (Official Lyric Video)",by:"Sony Music China\u7D22\u5C3C\u97F3\u6A02\u4E2D\u570B",url:"https://www.youtube.com/watch?v=HegSBovl24I",published:"2025-03-03",seconds:202},{title:"Orb: On the Movements of the Earth Episode 19 Review",by:"Anime Rants",url:"https://animerants.net/2025/02/07/orb-on-the-movements-of-the-earth-episode-19-review-jolenta-is-just-too-cool/",published:"2025-02-07"},{title:`"Appearance Don't Matter At All"-Gabimaru The Hollow  #anime  #thoughts #motivation #gabimaru`,by:"isekai ",url:"https://www.youtube.com/watch?v=NCGGZ-2j43Q",published:"2025-01-17",seconds:60},{title:"Eenie Meenie -\u300CAMV\u300D- Anime MV || MEP",by:"Anime MV Sensei",url:"https://www.youtube.com/watch?v=1BlwmsfrnnE",published:"2025-01-01",seconds:208},{title:"Shimono and Matsuoka share hilarious behind the scenes stories (I was there :P)",by:"Yalu Subs",url:"https://www.youtube.com/watch?v=gmjd8T957Ek",published:"2025-01-01",seconds:986},{title:"Frieren: Beyond Journey's End - Soundtrack Medley [Piano] / Evan Call",by:"Animenz Piano Sheets",url:"https://www.youtube.com/watch?v=6glHD1iMR_w",published:"2024-12-31",seconds:756},{title:"Royal & the Serpent - \u201CWasteland\u201D (from Arcane Season 2) [Official Music Video]",by:"Riot Games Music",url:"https://www.youtube.com/watch?v=WPDpgSBEWaI",published:"2024-11-29",seconds:166},{title:"Sword Art Online Timeline",by:"Sword Art Online Wiki",url:"https://swordartonline.fandom.com/wiki/Sword_Art_Online_Timeline",shared:"2024-11-27"},{title:"Marcus King - \u201CSucker\u201D (from Arcane Season 2) [Official Visualizer]",by:"Riot Games Music",url:"https://www.youtube.com/watch?v=8sekyV_o2pM",published:"2024-11-07",seconds:224},{title:"ELI5: FlashAttention",by:"Aleksa Gordi\u0107",url:"https://gordicaleksa.medium.com/eli5-flash-attention-5c44017022ad",published:"2024-11-01"},{title:"\uB4DC\uB514\uC5B4 \uCD08\uB4F1\uD559\uC0DD\uB4E4 \uC55E\uC5D0 \uB4F1\uD310\uD55C TXT | Deja Vu, \uB0B4\uC77C\uC5D0\uC11C \uAE30\uB2E4\uB9B4\uAC8C | \uC624\uB514\uC9C0 \uBC29\uC1A1\uBC18",by:"odg",url:"https://www.youtube.com/watch?v=ja7e3LSFy24",published:"2024-04-19",seconds:674},{title:"\uAC19\uC740 \uC77C\uC744 \uD558\uB294 20\uB300\uC640 30\uB300\uC758 \uACE0\uBBFC (\uC774\uC2B9\uC724&\uD55C\uB85C\uB85C)",by:"film94",url:"https://www.youtube.com/watch?v=VWAUcTzqV5k",published:"2024-04-19",seconds:1216},{title:"\u83F2\u9053\u5C14 Firdhaus - \u53CB\u8C0A\u957F\u5B58 Eternal Friendship (Official Music Video)",by:"\u83F2\u9053\u5C14 Firdhaus",url:"https://www.youtube.com/watch?v=rmhhlHMsCf4",published:"2024-04-12",seconds:370},{title:"The Isekai That Finally Understood The Assignment",by:"karu",url:"https://www.youtube.com/watch?v=dksDjP4FnSk",published:"2024-02-24",seconds:523},{title:"Scaling ChatGPT: Five Real-World Engineering Challenges",by:"Gergely Orosz",url:"https://newsletter.pragmaticengineer.com/p/scaling-chatgpt?ref=blog.pragmaticengineer.com",published:"2024-02-20"},{title:"Killua's Theme Plays for the First Time | Hunter X Hunter",by:"Crunchyroll",url:"https://www.youtube.com/watch?v=RuG4WpKUT7Q",published:"2024-02-13",seconds:135},{title:"Mahito - The Paradox of Humanity (Jujutsu Kaisen)",by:"Aleczandxr",url:"https://www.youtube.com/watch?v=PbFV6hkjwm8",published:"2024-01-26",seconds:904},{title:"Ping Pong the Animation: Smile vs. Coach (Koizumi)",by:"simplerealistic",url:"https://www.youtube.com/watch?v=q-f8fBo_jLs",published:"2024-01-18",seconds:81},{title:'"Himmel was a Real Hero"',by:"DeusExMakina",url:"https://www.youtube.com/watch?v=jbz0lfuAPpM",published:"2023-11-26",seconds:115},{title:"When An Anime Is Made to Be Generic On Purpose",by:"OniMaru",url:"https://www.youtube.com/watch?v=u0u8q0siMkk",published:"2023-11-08",seconds:488},{title:"TV\u30A2\u30CB\u30E1\u300E\u546A\u8853\u5EFB\u6226\u300F\u7B2C2\u671F\u300C\u6E0B\u8C37\u4E8B\u5909\u300D\u30CE\u30F3\u30AF\u30EC\u30B8\u30C3\u30C8OP\u30E0\u30FC\u30D3\u30FC\uFF0FOP\u30C6\u30FC\u30DE\uFF1AKing Gnu\u300CSPECIALZ\u300D\uFF5C\u6BCE\u9031\u6728\u66DC\u591C11\u664256\u5206\uFF5EMBS/TBS\u7CFB\u5217\u5168\u56FD28\u5C40\u306B\u3066\u653E\u9001\u4E2D!!",by:"TOHO animation \u30C1\u30E3\u30F3\u30CD\u30EB",url:"https://www.youtube.com/watch?v=5yb2N3pnztU",published:"2023-08-31",seconds:90},{title:"Suguru Geto's Reason to Kill (Jujutsu Kaisen)",by:"Aleczandxr",url:"https://www.youtube.com/watch?v=C8CJ_WyCS60",published:"2023-08-26",seconds:852},{title:"[ENG SUB] Kobayashi Yusuke Live Voice-Acts 6 Different Scenarios!",by:"Saikouh Translations",url:"https://www.youtube.com/watch?v=hD46crjNCho",published:"2023-07-29",seconds:533},{title:"Smol Kaguya Emotional and Funny Scenes | Kaguya-sama: Love Is War The First Kiss That Never Ends",by:"AnimeSceneCuts",url:"https://www.youtube.com/watch?v=bGDiEiXeNp4",published:"2023-04-26",seconds:130},{title:"\uD559\uAD50 \uC810\uC2EC\uBC29\uC1A1\uC5D0 \uAC00\uC218\uAC00 \uB77C\uC774\uBE0C\uB97C \uD55C\uB2E4\uBA74 (feat. \uC8E0\uC9C0) | \uBC14\uB77C\uBD10\uC918\uC694, Boat, \uC5B4\uCA4C\uBA74, \uC88B\uC544\uD574.., let's go picnic, \uC624\uB798\uC624\uB798, \uC5B4\uAE68\uB3D9\uBB34 | \uC624\uB514\uC9C0 \uBC29\uC1A1\uBC18",by:"odg",url:"https://www.youtube.com/watch?v=s8XcBwL_VTw",published:"2023-04-20",seconds:1034},{title:"YOASOBI\u300C\u30A2\u30A4\u30C9\u30EB\u300D Official Music Video",by:"YOASOBI",url:"https://www.youtube.com/watch?v=ZRtdQ81jPUQ",published:"2023-04-12",seconds:226},{title:"The Agony of Chrollo Lucilfer - A Comprehensive Analysis | Hunter x Hunter",by:"Aleczandxr",url:"https://www.youtube.com/watch?v=_Q1GKM6ufH4",published:"2023-04-07",seconds:2053},{title:"Leonardo's technique",by:"ARTEnet",url:"https://www.youtube.com/watch?v=XqnBtquoBbw",published:"2022-12-23",seconds:886},{title:"livingroom",by:"kensuke ushio - Topic",url:"https://www.youtube.com/watch?v=NaHUz4-G4x0",published:"2022-11-22",seconds:163},{title:"Just the Two of Us",by:"Recipher",url:"https://www.youtube.com/watch?v=Rxc7u9p0VAU",published:"2022-11-21",seconds:237},{title:"Chopin: Piano Concerto No. 1 in E minor, Op. 11 (Live) - Hayato Sumino",by:"Cateen \u304B\u3066\u3043\u3093",url:"https://www.youtube.com/watch?v=iYhUtZWsCQg",published:"2022-10-17",seconds:2503},{title:"\u300E\u30C1\u30A7\u30F3\u30BD\u30FC\u30DE\u30F3\u300F\u30CE\u30F3\u30AF\u30EC\u30B8\u30C3\u30C8\u30AA\u30FC\u30D7\u30CB\u30F3\u30B0 / CHAINSAW MAN  Opening\u2502\u7C73\u6D25\u7384\u5E2B \u300CKICK BACK\u300D",by:"MAPPA CHANNEL",url:"https://www.youtube.com/watch?v=dFlDRhvM4L0",published:"2022-10-11",seconds:90},{title:"[Eng Sub] Sugita Tomokazu about aspiring voice actors and taking pride in your job",by:"Kaiki Subs",url:"https://www.youtube.com/watch?v=68Zj1HLGx40",published:"2022-09-17",seconds:238},{title:"memories of summer",by:"thermosento",url:"https://www.youtube.com/watch?v=Kn6ZDpLBUi4",published:"2022-08-25",seconds:1667},{title:"\u3010Ado\u3011\u98A8\u306E\u3086\u304F\u3048\uFF08\u30A6\u30BF from ONE PIECE FILM RED\uFF09",by:"Ado",url:"https://www.youtube.com/watch?v=YO-rXgQKlF8",published:"2022-08-24",seconds:287},{title:"Uchida Maaya brags to Yuuma",by:"Taso Subs",url:"https://www.youtube.com/watch?v=QDVQa5Vpgec",published:"2022-08-20",seconds:91},{title:"[ENG SUB] Tomori Kusunoki talks about getting the role of Makima in Chainsaw Man [8.15.2022]",by:"Xin\u3061\u3083\u3093",url:"https://www.youtube.com/watch?v=POL3oKC_TUw",published:"2022-08-15",seconds:261},{title:"\u3010Ado\u3011\u4E16\u754C\u306E\u3064\u3065\u304D\uFF08\u30A6\u30BF from ONE PIECE FILM RED\uFF09",by:"Ado",url:"https://www.youtube.com/watch?v=b3GCfyNKeLs",published:"2022-08-10",seconds:295},{title:"a gift for mom's birthday",by:"ice1cube",url:"https://www.youtube.com/watch?v=WcWRs1TLwiQ",published:"2022-07-26",seconds:216},{title:"Cian Ducrot - All For You (Official Video)",by:"CianDucrotVEVO",url:"https://www.youtube.com/watch?v=dDQaAcu8fio",published:"2022-07-13",seconds:223},{title:"Matsuoka Yoshitsugu Attempts Kendama Guinness World Record [Eng Sub]",by:"Aruma Subs",url:"https://www.youtube.com/watch?v=GliFcESNSbE",published:"2022-06-30",seconds:224},{title:"Yunchan Lim \uC784\uC724\uCC2C \u2013 LISZT 12 Transcendental Etudes \u2013 Semifinal Round Recital\u20132022 Cliburn Competition",by:"The Cliburn",url:"https://www.youtube.com/watch?v=KsGLmrR0BVs",published:"2022-06-10",seconds:4049},{title:"I Don't Understand! | When Supernatural Battles Became Commonplace",by:"Crunchyroll",url:"https://www.youtube.com/watch?v=iNPK6DzQCzY",published:"2022-03-21",seconds:174},{title:"Matsuoka Yoshitsugu Turns Into A Gyaru [Eng Sub]",by:"Aruma Subs",url:"https://www.youtube.com/watch?v=X3RCerbETsI",published:"2022-01-30",seconds:70},{title:"Chitoge X Raku AMV [Surf Mesa - ily]",by:"Tsurreal",url:"https://www.youtube.com/watch?v=W5IUS7LZ7iU",published:"2021-11-13",seconds:34},{title:"Sparkle | Your Name AMV",by:"Tranquility",url:"https://www.youtube.com/watch?v=-pHfPJGatgE",published:"2021-11-06",seconds:410},{title:"The Heart of Chainsaw Man",by:"Kyle Robes",url:"https://www.youtube.com/watch?v=gxMB3eS0XDs",published:"2021-09-25",seconds:2136},{title:"Growing Old with the Web (Philip Gee)",by:"Henry Zhu",url:"https://hopeinsource.com/growing-old/",published:"2019-05-31"},{title:"Life After Digital Death (Philip Gee)",by:"Henry Zhu",url:"https://hopeinsource.com/digital-death/",published:"2020-09-23"},{title:"Unlisting Yourself (Philip Gee)",by:"Henry Zhu",url:"https://hopeinsource.com/unlisting/",published:"2020-09-16"},{title:"Python Tutor: Visualize Code Execution",by:"Python Tutor",url:"https://pythontutor.com/",published:"2026-01-10"},{title:"Explaining Objectivity & Subjectivity",by:"Hiding in Private",url:"https://www.youtube.com/watch?v=uQtyE9AGFM8",published:"2021-08-28",seconds:1770},{title:"Elton John - Your Song (Lyrics)",by:"Young Pilgrim Music",url:"https://www.youtube.com/watch?v=Y1gYc1F-BeA",published:"2021-08-23",seconds:244},{title:"Strangers Never Again | Chapter 3",by:"Wong Fu Productions",url:"https://www.youtube.com/watch?v=GKdBjqc5d2E",published:"2021-08-22",seconds:1357},{title:"3Blue1Brown (4.11M subscribers on YouTube) Grant Sanderson",by:"Grace Gong",url:"https://www.youtube.com/watch?v=b7R23gsaIYQ&t=1453s",published:"2021-07-28",seconds:3871},{title:"it's mom's birthday and i'm so happy",by:"ice1cube",url:"https://www.youtube.com/watch?v=3Ugdq68vAME",published:"2021-07-25",seconds:363},{title:"Origami Design Secrets",by:"Robert J. Lang",url:"https://www.goodreads.com/book/show/136219.Origami_Design_Secrets",published:"2003"},{title:"Origami Design Class",by:"The Plant Psychologist",url:"https://www.youtube.com/playlist?list=PL6CCJHQcukwXKpuGuBkVaVx4WgItD4WO9",published:"2020-12-10"},{title:"Brian Chan, Maker of Anything",by:"Brian Chan",url:"https://web.mit.edu/chosetec/www/",published:"2013-10-15"},{title:"Brian Chan, Origami Master (EG4)",by:"EG",url:"https://vimeo.com/86752455",published:"2014-02-14"},{title:"Judea Pearl",by:"UCLA",url:"https://bayes.cs.ucla.edu/jp_home.html",published:"2023-04-12"},{title:"Tia Gong",by:"tianweigong.github.io",url:"https://tianweigong.github.io/personal.html",published:"2020"},{title:"Causality in Cognition Lab",by:"Causality in Cognition Lab",url:"https://cicl.stanford.edu/",published:"2026-11-15"},{title:"James Somers",by:"jsomers.net",url:"https://jsomers.net/",published:"2026-06-22"},{title:"Explorable Explanations",by:"explorabl.es",url:"https://explorabl.es/all/",published:"2026-05-16"},{title:"Zoetic (Short Film)",by:"Wong Fu Productions",url:"https://www.youtube.com/watch?v=xzAkwPT-JU0",published:"2021-07-01",seconds:1260},{title:"Zoetic | Extended Interview",by:"More Wong Fu",url:"https://www.youtube.com/watch?v=_FuIAYIe4Uk",published:"2021-07-01",seconds:1068},{title:"Matsuoka Yoshitsugu voicing thugs~",by:"AniFraze",url:"https://www.youtube.com/watch?v=Pc_fOSR1jxs",published:"2021-06-26",seconds:157},{title:"Classical Pianist Analyzes TIFFANY POON'S LOVE'S SORROW (LIEBESLEID)",by:"WattKeys",url:"https://www.youtube.com/watch?v=wSHmtRKph-E",published:"2021-06-01",seconds:954},{title:"The Sad Truth of Being A Manga Artist",by:"Anime Culture Corner",url:"https://www.youtube.com/watch?v=cC6zxh4MFBI",published:"2021-05-27",seconds:628},{title:"Fire Force Sound Design",by:"Drew Malou",url:"https://www.youtube.com/watch?v=AlqamsHJQd4",published:"2021-05-19",seconds:278},{title:"[ENG] Matsuoka Yoshitsugu pissed off as hell and the SAO cast trying to calm him down",by:"Poyo's Subs",url:"https://www.youtube.com/watch?v=57ztmpJoRwk&t=275s",published:"2021-05-03",seconds:500},{title:"Blue Period - The Dichotomy between Talent and Hard Work",by:"lines in motion",url:"https://www.youtube.com/watch?v=afGn-JPmimE",published:"2021-04-30",seconds:1003},{title:"Shimono, Okamoto, Kaji and Terashima lose a game and have to say confession lines | Storm Lover 2015",by:"Yalu Subs",url:"https://www.youtube.com/watch?v=4BkmkDjz3iE",published:"2021-04-25",seconds:1764},{title:'I think pestering people with "WHEN IS **** COMING?" is not cool (unedited ramble) (serious tone)',by:"Humany",url:"https://www.youtube.com/watch?v=yHvv7R0o6CQ",published:"2021-03-16",seconds:1725},{title:"i watched my little brother get beat up and did nothing",by:"ice1cube",url:"https://www.youtube.com/watch?v=n9mix1U-k9o",published:"2021-03-14",seconds:597},{title:"The Isekai That Was Too Realistic",by:"Scamboli Reviews",url:"https://www.youtube.com/watch?v=V6YIWtLBMBE",published:"2021-03-10",seconds:377},{title:"Minari | The Beautiful Tragedy",by:"Spikima Movies",url:"https://www.youtube.com/watch?v=TwHVtrOeBxE",published:"2021-03-03",seconds:677},{title:"4 Things I WISH I Knew Before COLLEGE! (Brutal Honesty From A Weeb  \u{1F609})",by:"Josh Chen",url:"https://www.youtube.com/watch?v=SMyEphrhzIs",published:"2021-03-03",seconds:549},{title:"Ariana Grande - positions / Tina Boo Choreography",by:"1MILLION Dance Studio",url:"https://www.youtube.com/watch?v=Bo4eonPfmC0",published:"2021-03-02",seconds:187},{title:"Venti Chinese VA (\u55B5\u2606\u9171) - Patchwork Staccato (\u30C4\u30AE\u30CF\u30AE\u30B9\u30BF\u30C3\u30AB\u30FC\u30C8) (Tsugihagi Staccato) Lyrics KAN/ROM/ENG",by:"hitorae",url:"https://www.youtube.com/watch?v=XruowTM5Uyg",published:"2021-02-24",seconds:250},{title:"Nostalgic Footage | Japan 80s HD | Part. II",by:"TRNGL",url:"https://www.youtube.com/watch?v=ZZXpzQNrmjA",published:"2021-02-23",seconds:306},{title:"Commenting vs. making",by:"Karl Yang",url:"https://writing.karlyang.net/p/commenting-vs-making",published:"2021-02-20"},{title:"\u3010Ado\u3011\u30AE\u30E9\u30AE\u30E9",by:"Ado",url:"https://www.youtube.com/watch?v=sOiMD45QGLs",published:"2021-02-14",seconds:277},{title:"Shawn Mendes, Justin Bieber - Monster / Yoojung Lee Choreography",by:"1MILLION Dance Studio",url:"https://www.youtube.com/watch?v=YqNDQq5Ix3E",published:"2021-02-12",seconds:190},{title:"The Sky Crawlers - Bowling scene",by:"filip cok umek",url:"https://www.youtube.com/watch?v=IRQIyvVISe4",published:"2021-02-11",seconds:147},{title:"Kamiya Hiroshi doting on Kaji Yuki | Noragami Event",by:"Raku Fansubs 2.0",url:"https://www.youtube.com/watch?v=AQqiZDSgH3o",published:"2021-01-31",seconds:381},{title:"Shingo Tamagawa - Three Minutes, Three Years: Making Puparia",by:"Archipel",url:"https://www.youtube.com/watch?v=VKsG3E7TLl4&t=1s",published:"2021-01-29",seconds:1166},{title:"Explaining Evangelion\u2014The Lore of Japan's Most Brilliant Sci-Fi",by:"zachargkna",url:"https://www.youtube.com/watch?v=E5gVDDpviKo",published:"2021-01-06",seconds:1223},{title:"The Doubt of Re:Zero",by:"Kyle Robes",url:"https://www.youtube.com/watch?v=UPllPcSd8dE",published:"2021-01-02",seconds:806},{title:"winter vlog \u{1FAB4}\u2615\uFE0F : new room decor, playing genshin impact, & shopping !",by:"iwazumin",url:"https://www.youtube.com/watch?v=H3iCzhS-X9Q",published:"2021-01-01",seconds:1219},{title:"2020. how it started, how it's going",by:"Wong Fu Productions",url:"https://www.youtube.com/watch?v=rPlQ9u4rr3k",published:"2020-12-31",seconds:496},{title:"Made in Abyss OST - Tomorrow (\u30E1\u30A4\u30C9\u30A4\u30F3\u30A2\u30D3\u30B9 OST)",by:"My Anime Music",url:"https://www.youtube.com/watch?v=W8Si0g20h_Q",published:"2020-12-20",seconds:273},{title:"Lady Brown",by:"Nujabes - Topic",url:"https://www.youtube.com/watch?v=V8Xh5ErjIyM",published:"2020-12-16",seconds:199},{title:"Matsuoka Yoshitsugu Starburst Stream~",by:"AniFraze",url:"https://www.youtube.com/watch?v=LgLnFKIo51U",published:"2020-12-03",seconds:151},{title:"The Girl From Ipanema",by:"Stan Getz - Topic",url:"https://www.youtube.com/watch?v=N-TKOh0zsvU",published:"2020-11-12",seconds:325},{title:"[SUB] \uC544\uC774\uD328\uB4DC \uC5D0\uC5B44\u{1F34F}+ \uC560\uD50C\uD39C\uC2AC \uC5B8\uBC15\uC2F1 | \uC544\uC774\uD328\uB4DC \uC545\uC138\uC0AC\uB9AC | \uC544\uC774\uD328\uB4DC \uD65C\uC6A9\uBC95 | \uC544\uC774\uD328\uB4DC\uC77C\uC0C1 | iPad Air4 unboxing\u{1F381}(feat.Penna keyboard)",by:"\uB2EC\uBE5B\uC8FC\uC2A4 Dalbitjuice",url:"https://www.youtube.com/watch?v=Fxqy3zYSlgU",published:"2020-11-07",seconds:613},{title:"\uD55C\uAD6D\uC5D0\uC11C \uAC00\uC7A5 \uCDA9\uACA9\uC801\uC774\uC5C8\uB358 \uC0AC\uAC74\uC740? | ODG",by:"odg",url:"https://www.youtube.com/watch?v=OJi5Lu2cT2I",published:"2020-11-05",seconds:371},{title:"Migos - Need It / Yoojung Lee Choreography",by:"1MILLION Dance Studio",url:"https://www.youtube.com/watch?v=1RR4emlyG3Q",published:"2020-11-04",seconds:173},{title:"APARTMENT MAKEOVER + TOUR // moving into my first apartment at 18",by:"linh truong",url:"https://www.youtube.com/watch?v=fwZ0ElnMn44",published:"2020-10-31",seconds:1623},{title:"[VLOG] EP1: A day in the life of foreigner Software Engineer in Tokyo",by:"PURIJIT",url:"https://www.youtube.com/watch?v=EXCagTkMNy4",published:"2020-10-29",seconds:963},{title:"Nujabes - Luv(sic) feat.Shing02 [Official Audio]",by:"Nujabes",url:"https://www.youtube.com/watch?v=Y4HWvsGs0rY",published:"2020-10-14",seconds:280},{title:"The Dance That Changed Animation Forever",by:"Drew Malou",url:"https://www.youtube.com/watch?v=sIct5Yzl7gQ",published:"2020-10-04",seconds:914},{title:"Life After Graduating From UC Berkeley",by:"Christopher J",url:"https://www.youtube.com/watch?v=XDVGNoFmxI8",published:"2020-10-03",seconds:505},{title:"my biggest financial regret.",by:"ice1cube",url:"https://www.youtube.com/watch?v=qhRZev7gyXc",published:"2020-09-20",seconds:904},{title:"Matsuoka Yoshitsugu Compilation ~ Happy Birthday Tsugutsugu",by:"AniFraze",url:"https://www.youtube.com/watch?v=TsL6Cx8ozzU",published:"2020-09-16",seconds:876},{title:"THEY. - Play Fight(with Tinashe) / Yoojung Lee Choreography",by:"1MILLION Dance Studio",url:"https://www.youtube.com/watch?v=kX7z9Sj9Am8",published:"2020-09-10",seconds:159},{title:"CMU Putnam Seminar 9/4 Introduction",by:"LIVE by Po-Shen Loh",url:"https://www.youtube.com/watch?v=vGQZjITDft4",published:"2020-09-04",seconds:4473},{title:"Death in Music | Re:Zero",by:"Kyle Robes",url:"https://www.youtube.com/watch?v=-NcJJrvUUBQ",published:"2020-08-15",seconds:715},{title:"What Kayano Ai looks for in her marriage partner",by:"Aoi Subs",url:"https://www.youtube.com/watch?v=fZ1KviKSlvI",published:"2020-08-06",seconds:181},{title:"Hayao Miyazaki | The Mind of a Master",by:"Any-mation",url:"https://www.youtube.com/watch?v=1zi7jIZkS68",published:"2020-07-16",seconds:1730},{title:"\u4EFB\u7136 - \u98DB\u9CE5\u548C\u87EC\u3010\u52D5\u614B\u6B4C\u8A5E\u3011\u300C\u4F60\u9A55\u50B2\u7684\u98DB\u9060 \u6211\u68F2\u606F\u7684\u590F\u5929\u300D\u266A",by:"Angelic Music World",url:"https://www.youtube.com/watch?v=V0XUd8f2pz8",published:"2020-07-03",seconds:297},{title:"Ryoji Kaji and the Struggles of Honesty (Neon Genesis Evangelion)",by:"Aleczandxr",url:"https://www.youtube.com/watch?v=rHGAM55ibto",published:"2020-07-03",seconds:837},{title:"The Loneliness of Re:Zero",by:"Kyle Robes",url:"https://www.youtube.com/watch?v=5L1sJ99jklc",published:"2020-06-20",seconds:622},{title:"Hard Worldbuilding vs. Soft Worldbuilding | A Study of Studio Ghibli",by:"Hello Future Me",url:"https://www.youtube.com/watch?v=gcyrrTud3x4",published:"2020-06-13",seconds:1076},{title:"Grand Escape | A Weathering With You AMV",by:"Tranquility",url:"https://www.youtube.com/watch?v=YAXTn0E-Zgo",published:"2020-06-07",seconds:333},{title:"Matsuoka Yoshitsugu & Kayano Ai blindfold game (NGNL)",by:"BanSubs",url:"https://www.youtube.com/watch?v=J-FqzmwN7WM",published:"2020-06-06",seconds:1200},{title:"Christian Li, Timothy Young - Li Zili: Fisherman's Harvest Song (Pt. 1)",by:"ChristianLiVEVO",url:"https://www.youtube.com/watch?v=4A_fzZTpl8Q",published:"2020-05-21",seconds:225},{title:"[Melodica \xD7 Grand Piano] Kiki's Delivery Service - \u6D77\u306E\u898B\u3048\u308B\u8857 (A Town With An Ocean View) - Joe Hisaishi",by:"Cateen \u304B\u3066\u3043\u3093",url:"https://www.youtube.com/watch?v=m-CHbKe88-8",published:"2020-05-14",seconds:178},{title:"Nh\u1EEFng B\u1EA3n Piano Cover C\u1EA3m X\xFAc Nh\u1EA5t C\u1EE7a An Coong || An Coong 2023",by:"An Coong Piano",url:"https://www.youtube.com/watch?v=rHKCWKZA6RI",published:"2020-05-12",seconds:5271},{title:"[Piano \xD7 ??] Stay home sessions #playwithcateen",by:"Cateen \u304B\u3066\u3043\u3093",url:"https://www.youtube.com/watch?v=XSBVCM4MAn0",published:"2020-04-30",seconds:655},{title:"Shorts to remind you of your BFF",by:"Wong Fu Productions",url:"https://www.youtube.com/watch?v=4JWzuLvsXhI",published:"2020-04-29",seconds:1785},{title:"Richard Wagner : Romance from Albumblatt, wwv 94. Played by Chloe Chua (Age 13).",by:"Chloe Chua - Classical Violinist",url:"https://www.youtube.com/watch?v=w15J-JFjfgg",published:"2020-04-29",seconds:283},{title:"Chloe Chua \u2013 Vivaldi Concerto No. 10 for Four Violins, RV 580",by:"Amadeus TV",url:"https://www.youtube.com/watch?v=ysaQwGM1zqo",published:"2020-04-16",seconds:681},{title:"Chihayafuru | Komano x Kana moment",by:"Impassionate",url:"https://www.youtube.com/watch?v=q05O73fWdWU",published:"2020-04-15",seconds:105},{title:"TK from \u51DB\u3068\u3057\u3066\u6642\u96E8 - unravel / THE FIRST TAKE",by:"THE FIRST TAKE",url:"https://www.youtube.com/watch?v=GsLsBs4oW30",published:"2020-04-10",seconds:308},{title:"Professional Musicians Explaining the Concept of Musicality in 5 Levels (Ft. Hilary Hahn)",by:"TwoSetViolin",url:"https://www.youtube.com/watch?v=c3zPDL6ZghA",published:"2020-04-04",seconds:1516},{title:"MADE IN ABYSS: Discovering What It Means to be Human",by:"1C2",url:"https://www.youtube.com/watch?v=pF94Zd_I8hk",published:"2020-03-26",seconds:481},{title:"HunterXHunter: Palace Invasion Real Time Everything At Once V2 \u30CF\u30F3\u30BF\u30FC\xD7\u30CF\u30F3\u30BF\u30FC \u30AD\u30E1\u30E9\u30A2\u30F3\u30C8\u7DE8 \u540D\u30B7\u30FC\u30F3 \u5BAE\u6BBF\u4FB5\u5165 \u30EA\u30A2\u30EB\u30BF\u30A4\u30E0\u306B\u3057\u305F",by:"Dougurasufilm",url:"https://www.youtube.com/watch?v=MjiHClo2rmc",published:"2020-03-26",seconds:233},{title:"Christian Li, Timothy Young - Bazzini: La ronde des Lutins",by:"ChristianLiVEVO",url:"https://www.youtube.com/watch?v=NAuZM8hgq_I",published:"2020-03-19",seconds:311},{title:"[Melodica \xD7 Grand Piano]  Howl's Moving Castle - Merry Go Round of Life  (Joe Hisaishi)",by:"Cateen \u304B\u3066\u3043\u3093",url:"https://www.youtube.com/watch?v=z1-6uPSOEf4",published:"2020-03-14",seconds:209},{title:"How I Wrote Whiplash (Writing Advice from Damien Chazelle)",by:"Behind the Curtain",url:"https://www.youtube.com/watch?v=Xa_deyk8yMQ&t=554s",published:"2020-03-06",seconds:738},{title:"Conan's Full Q&A At The Oxford Union | Conan Without Borders",by:"Team Coco",url:"https://www.youtube.com/watch?v=nMouIB-L8Nc",published:"2020-03-05",seconds:3595},{title:"Wes takes his Mom to a Chinese New Year Parade!",by:"More Wong Fu",url:"https://www.youtube.com/watch?v=sx5GNwl_7O0",published:"2020-03-04",seconds:749},{title:"[New Life New Start] Kobayashi Yusuuke's road to becoming a voice actor",by:"koemonogatari",url:"https://www.youtube.com/watch?v=KMHyaGKOSWs",published:"2020-02-29",seconds:505},{title:"[ENG SUB] Sakurai Takahiro's controversial chance card",by:"momo subs",url:"https://www.youtube.com/watch?v=UMcb16KHPs0",published:"2020-02-24",seconds:250},{title:"[4k, 60 fps] A Trip Through New York City in 1911",by:"Denis Shiryaev",url:"https://www.youtube.com/watch?v=hZ1OgQL9_Cw",published:"2020-02-23",seconds:515},{title:"Taking over Everyone\u2019s IG story  - Lunch Break!",by:"More Wong Fu",url:"https://www.youtube.com/watch?v=KqWeJ_YZV7g",published:"2020-01-30",seconds:926},{title:"SHANGHAI | Speedpaint + Video Journal",by:"lemoncholy",url:"https://www.youtube.com/watch?v=2OyeuOnz0sI",published:"2020-01-07",seconds:700},{title:"Golden scene in marriage story script to screen comparison",by:"HaPe Channel",url:"https://www.youtube.com/watch?v=N8Sc-7ioGQs",published:"2019-12-31",seconds:181},{title:"The Secret Colors of Studio Ghibli",by:"Pause Between Panels",url:"https://www.youtube.com/watch?v=hKuMyeMOxCw",published:"2019-12-14",seconds:471},{title:"evisbeats - \u30E9\u30A4\u30E4\u30FC\u30E9\u30A4\u30E4\u30FC",by:"1171dominoV2",url:"https://www.youtube.com/watch?v=1yFh3e-FZoQ",published:"2019-11-19",seconds:205},{title:"Liebesleid (Love's Sorrow) - Kreisler (arr. Rachmaninoff)",by:"Rousseau",url:"https://www.youtube.com/watch?v=ZFvx32SjAtE",published:"2019-11-11",seconds:296},{title:"[Eng Sub] Nakamura Yuichi voice sampler",by:"JuJu Subs",url:"https://www.youtube.com/watch?v=6PuJljtfluE",published:"2019-10-31",seconds:363},{title:"Samurai Champloo is Insanely Good.",by:"Scamboli Reviews",url:"https://www.youtube.com/watch?v=pRpGUm_1rn0",published:"2019-10-26",seconds:515},{title:"Neon Genesis Evangelion - Hope & Despair",by:"Beyond Ghibli",url:"https://www.youtube.com/watch?v=SXoofxk_1ew",published:"2019-09-29",seconds:1326},{title:"A Story That Repeats: Evangelion's Visual Poetry",by:"Dougurasufilm",url:"https://www.youtube.com/watch?v=xjHSs90J9Ts",published:"2019-08-25",seconds:237},{title:"The Manga That Taught Me How to Live",by:"OniMaru",url:"https://www.youtube.com/watch?v=EzWy4I5g7po",published:"2019-08-18",seconds:600},{title:"[Eng Sub] Eguchi Takuya struggling to say his line",by:"JuJu Subs",url:"https://www.youtube.com/watch?v=Po6WyfLPVoo",published:"2019-08-17",seconds:115},{title:"Anime to Watch When Life Has Got You Down | Glass Reflection",by:"Glass Reflection",url:"https://www.youtube.com/watch?v=7qZmSeZsEnI",published:"2019-08-14",seconds:799},{title:"Chopin - Etude Op. 25 No. 12 (Ocean)",by:"Rousseau",url:"https://www.youtube.com/watch?v=pRlHKQXjzZY",published:"2019-08-12",seconds:178},{title:"Chopin \u2013 Etude Op.25 No.5 \u201CWrong Note\u201D",by:"Kassia",url:"https://www.youtube.com/watch?v=koPbc8F7u1s",published:"2019-08-06",seconds:213},{title:"Samurai Champloo: What Is Purpose?",by:"Bonsai Pop",url:"https://www.youtube.com/watch?v=fIaDQ3uWVlg",published:"2019-08-03",seconds:842},{title:"Wolf Children - Married Life",by:"thefanvideoer2",url:"https://www.youtube.com/watch?v=4w0F8_D6Gh4",published:"2019-07-14",seconds:250},{title:"Inside A Rehab Center For Japanese Hermits [Hikikomori] | ASIAN BOSS",by:"Asian Boss",url:"https://www.youtube.com/watch?v=j4A110KqLdY",published:"2019-06-29",seconds:673},{title:"The Beauty Of Your Name (Kimi no na wa)",by:"The Beauty Of",url:"https://www.youtube.com/watch?v=OJAvgHSeIhI",published:"2019-06-23",seconds:196},{title:"The Tatami Galaxy - Master Higuchi's Advice",by:"xxpauloxx31",url:"https://www.youtube.com/watch?v=fwIDMk2MaII",published:"2019-06-15",seconds:117},{title:"What if (VA of) Subaru takes (VA of) Kirito home? [SAO Radio] (Eng Sub)",by:"An7me",url:"https://www.youtube.com/watch?v=8Jf4cHCxgUU",published:"2019-06-11",seconds:354},{title:"[Eng Sub] Sugita, Minase Inori and Kanemoto Hisako about what job they would do other than Seiyuu",by:"Kaiki Subs",url:"https://www.youtube.com/watch?v=19hDlt0JePY",published:"2019-06-04",seconds:277},{title:"Sibelius : Concerto pour violon (Hilary Hahn)",by:"France Musique concerts",url:"https://www.youtube.com/watch?v=J0w0t4Qn6LY",published:"2019-05-15",seconds:2190},{title:"The sky is blue.  Why isn't everything blue?",by:"This Place",url:"https://www.youtube.com/watch?v=F_9Qip7mBC4",published:"2019-05-10",seconds:598},{title:"Leorio is Truth (Hunter x Hunter)",by:"Aleczandxr",url:"https://www.youtube.com/watch?v=VFNSUVC1V6I",published:"2019-05-03",seconds:1171},{title:"[ENG SUB] SAO GGO Event Guessing Seiyuu",by:"Pochi Subs",url:"https://www.youtube.com/watch?v=YsH7-SoKWmg",published:"2019-05-03",seconds:436},{title:"Food \u98DF\u7269 Sakuga MAD",by:"Hobbes Sakuga",url:"https://www.youtube.com/watch?v=0DPcwGLI4iU",published:"2019-04-29",seconds:860},{title:"[Eng Sub] Nakamura Yuuichi\xB4s star aura and his advice for Kohara Konomi in her first livestream",by:"Kaiki Subs",url:"https://www.youtube.com/watch?v=m7J92dZog-M",published:"2019-04-05",seconds:310},{title:"Day in the Life of a Typical Japanese Office Worker in Tokyo",by:"Paolo fromTOKYO",url:"https://www.youtube.com/watch?v=YdiWTYkY1uY",published:"2019-04-05",seconds:824},{title:"Mob Psycho 100 Opening | 99",by:"Crunchyroll",url:"https://www.youtube.com/watch?v=Bw-5Lka7gPE",published:"2019-01-29",seconds:100},{title:"Pariston Hill: The Art of the Troll (Hunter x Hunter)",by:"Aleczandxr",url:"https://www.youtube.com/watch?v=inza_y5ioR0",published:"2018-12-14",seconds:1036},{title:"Honeymoon Avenue",by:"Ariana Grande - Topic",url:"https://www.youtube.com/watch?v=_tJM74eZy04",published:"2018-10-30",seconds:340},{title:"Chove Chuva",by:"JORGE BEN - Topic",url:"https://www.youtube.com/watch?v=QNBO7wIU3yI",published:"2018-10-29",seconds:184},{title:"[Matsuoka Hamburg #11] Matsuoka gets a surprise birthday message from...???",by:"koemonogatari",url:"https://www.youtube.com/watch?v=iD_uP5Ph_FA",published:"2018-09-17",seconds:310},{title:"Kyushoku: The Making of a Japanese School Lunch",by:"Life Where I'm From",url:"https://www.youtube.com/watch?v=fze5s1SlqB8",published:"2018-09-07",seconds:1359},{title:"open world games",by:"ProZD",url:"https://www.youtube.com/watch?v=kDOZGqsTCgw",published:"2018-09-03",seconds:47},{title:"Cowboy Bebop: The Movie - Official Clip - The Robbery",by:"Crunchyroll Dubs",url:"https://www.youtube.com/watch?v=in2JbodXg9k",published:"2018-08-15",seconds:253},{title:"Killua's Journey to Self-Worth",by:"Alec's Scattered Thoughts",url:"https://www.youtube.com/watch?v=xyBg9zn8Be4",published:"2018-08-14",seconds:1677},{title:"Aardman Animations | Studio Style & Identity",by:"Any-mation",url:"https://www.youtube.com/watch?v=o2KRMs0w4Qs",published:"2018-07-28",seconds:1195},{title:"Baukl\xF6tze",by:"Hiroyuki SAWANO - Topic",url:"https://www.youtube.com/watch?v=qKK-GVTxqow",published:"2018-07-23",seconds:236},{title:'[Eng Sub] Matsuoka & Kayano in their early days "Do you have a nickname?"',by:"Kaiki Subs",url:"https://www.youtube.com/watch?v=yOmc6MeAWtA",published:"2018-07-09",seconds:77},{title:"[Eng Sub] (Re:Zero) Kobayashi Yuusukue has to clear cruel missions from Rieri",by:"Kaiki Subs",url:"https://www.youtube.com/watch?v=WNzXU9GPwA4",published:"2018-06-21",seconds:956},{title:"Melissa Benoist | Whiplash All Scenes [4K]",by:"John",url:"https://www.youtube.com/watch?v=mGnX6Ikydq8",published:"2018-06-21",seconds:401},{title:'Chloe Chua and Kevin Loh | Astor Piazzolla | Caf\xE9 1930 from "Histoire du Tango"',by:"Kevin Loh",url:"https://www.youtube.com/watch?v=z1_6EnZoSro",published:"2018-06-09",seconds:434},{title:"One of Anime's Greatest Antagonists: Shaiapouf (Hunter x Hunter)",by:"Aleczandxr",url:"https://www.youtube.com/watch?v=UzAkIuGlpsQ",published:"2018-05-11",seconds:1684},{title:"Tiffany Poon (2018) - Liszt Liebestraum No.3",by:"Tiffany Poon",url:"https://www.youtube.com/watch?v=InKk1aowFZ4",published:"2018-03-27",seconds:319},{title:"GR Anime Review: Made in Abyss",by:"Glass Reflection",url:"https://www.youtube.com/watch?v=4pm81HWnA0Q",published:"2018-03-04",seconds:616},{title:"Chopin, Waltz in A minor, B 150, Op. Posth",by:"The Great Repertoire",url:"https://www.youtube.com/watch?v=algM0c_u99k",published:"2018-02-28",seconds:158},{title:"\u7C73\u6D25\u7384\u5E2B  Kenshi Yonezu  - Lemon",by:"Kenshi Yonezu  \u7C73\u6D25\u7384\u5E2B",url:"https://www.youtube.com/watch?v=SX_ViT4Ra7k",published:"2018-02-26",seconds:274},{title:"You Need To Be The Captain Of Your Own Ship",by:"Nybles News",url:"https://medium.com/nybles/you-need-to-be-the-captain-of-your-own-ship-2be1519c085f",published:"2018-02-20"},{title:"\u3010MAD\u3011\u677E\u5CA1\u798E\u4E1E\u3068\u8305\u91CE\u611B\u8863\u306E\u30D0\u30EC\u30F3\u30BF\u30A4\u30F3\u30C7\u30FC",by:"BTmonster",url:"https://www.youtube.com/watch?v=jS5i6DPE_Ho",published:"2018-02-13",seconds:305},{title:"Matsuoka and Kayano play cards!\u3000No Game No Life Stage MF Bunko J  [Eng Sub]",by:"RF Subs",url:"https://www.youtube.com/watch?v=OS0OXlgvVBs",published:"2018-02-13",seconds:432},{title:"Power and Dominance in Death Note",by:"Aleczandxr",url:"https://www.youtube.com/watch?v=zD3swcH0mI4",published:"2018-01-22",seconds:628},{title:"Postmortem: Every Frame a Painting",by:"Tony Zhou",url:"https://medium.com/@tonyszhou/postmortem-1b338537fabc",published:"2017-12-03"},{title:"Walking \u6B69\u304F Sakuga MAD",by:"Hobbes Sakuga",url:"https://www.youtube.com/watch?v=dLWy8ZgRPKE",published:"2017-11-28",seconds:400},{title:"Knight Ali - Honey Love",by:"yotsu",url:"https://www.youtube.com/watch?v=pYEjp_YOhqg",published:"2017-11-25",seconds:135},{title:"Running \u8D70\u308A Sakuga MAD",by:"Hobbes Sakuga",url:"https://www.youtube.com/watch?v=xe226V-2wkI",published:"2017-10-19",seconds:493},{title:"Made in Abyss OST - Relaxing Anime Music",by:"takanuva456",url:"https://www.youtube.com/watch?v=X_AWZfj4CFE",published:"2017-09-30",seconds:2330},{title:"Five years after MasterChef: Q&A with season 3 winner Christine Ha",by:"Christine Ha",url:"https://www.youtube.com/watch?v=CArLhV_DrFc",published:"2017-09-20",seconds:994},{title:"The reason why Iguchi Yuka likes Sugita Tomokazu",by:"Lost Subs",url:"https://www.youtube.com/watch?v=DNaqlFvLVKg",published:"2017-09-11",seconds:443},{title:"My Hero Academia OST - You Say Run + Jet Set Run (You Say Run v2)",by:"Kiranime",url:"https://www.youtube.com/watch?v=3SDBTVcBUVs",published:"2017-09-06",seconds:455},{title:"A short animation about what love is [ Love is in small things: Collection ]",by:"Puuung \uD37C\uC5C9",url:"https://www.youtube.com/watch?v=xdHx1YEsWwk",published:"2017-08-20",seconds:985},{title:"In Defense of the Elevator Scene from Evangelion",by:"Super Eyepatch Wolf",url:"https://www.youtube.com/watch?v=jNLA_TxBvi8",published:"2017-07-29",seconds:815},{title:"\u76E7\u5EE3\u4EF2 Crowd Lu\u3010\u9B5A\u4ED4 He-R\u3011Official Music Video \uFF08\u82B1\u7532\u7537\u5B69\u8F49\u5927\u4EBA\u4E3B\u984C\u66F2\uFF09",by:"\u6DFB\u7FFC\u97F3\u6A02 TEAM EAR MUSIC",url:"https://www.youtube.com/watch?v=ybfWYpYhTQQ",published:"2017-06-09",seconds:281},{title:"[ENG SUB][HD] Reiner and Bertholdt's betrayal and reveal | Attack on Titan season 2",by:"I'm lovin' it ALL",url:"https://www.youtube.com/watch?v=49wp0H-x4Ec",published:"2017-05-06",seconds:277},{title:"The Before Trilogy - Love Over Time",by:"ELLIOTT",url:"https://www.youtube.com/watch?v=QV1tiEDvkkw",published:"2017-04-17",seconds:819},{title:"Welcome to the NHK OST: 05 - Today... the Sunset Guy",by:"Mantis: Mega Outlaw Star Fan",url:"https://www.youtube.com/watch?v=3B1PNjE04y0",published:"2017-04-10",seconds:108},{title:"Ging & Pariston VS Muherr's Henchmen | AWESOME FIGHT..!!",by:"OfficialVatih",url:"https://www.youtube.com/watch?v=AMGfwFer0fw",published:"2017-03-22",seconds:205},{title:"Hayao Miyazaki's Cosmologics",by:"Noisy Cricket",url:"https://www.youtube.com/watch?v=JecQgONaMtU",published:"2017-03-20",seconds:1418},{title:"Beyond Ghibli - A look at Japan's best anime directors",by:"Beyond Ghibli",url:"https://www.youtube.com/watch?v=GKyXMKISgC8",published:"2017-03-13",seconds:852},{title:"Thriller",by:"Michael Jackson - Topic",url:"https://www.youtube.com/watch?v=Z85lxckrtzg",published:"2017-01-18",seconds:358},{title:"Arlong sees Zoro's scar #1",by:"Sami Abdulrahman Almufti",url:"https://www.youtube.com/watch?v=01hKatVomF4",published:"2017-01-15",seconds:135},{title:'Yojouhan Shinwa Taikei - "Watashi" no Theme (Piano Ver.)',by:"BlackBird",url:"https://www.youtube.com/watch?v=6GK1DibRCD0",published:"2017-01-01",seconds:128},{title:"An Examination of Detective Lunge & Eva Heinemann (Monster)",by:"Aleczandxr",url:"https://www.youtube.com/watch?v=R_QCc_w1iGU",published:"2016-12-17",seconds:1127},{title:"The Immersive Realism of Studio Ghibli",by:"Asher Kaye",url:"https://www.youtube.com/watch?v=v6Q6y4-qKac",published:"2016-11-23",seconds:601},{title:"What's in an OP? - Mob Psycho 100's Hidden Secrets (Finally)",by:"Mother's Basement",url:"https://www.youtube.com/watch?v=QDXo56WeZbA",published:"2016-11-10",seconds:977},{title:`The Brilliance of Naoki Urasawa's "Monster"`,by:"Aleczandxr",url:"https://www.youtube.com/watch?v=5L6bHNYyh6I",published:"2016-10-17",seconds:1321},{title:"Koe no Katachi's Sympathetic Panels",by:"Pause and Select",url:"https://www.youtube.com/watch?v=2-6Xz4tWigM",published:"2016-09-02",seconds:563},{title:"My Favorite Manga",by:"ProZD",url:"https://www.youtube.com/watch?v=JtVclGKpIrU",published:"2016-07-05",seconds:646},{title:"\u30A2\u30A4\u30CD\u30AF\u30E9\u30A4\u30CD-Acoustic Arrange-\uFF0F\u307E\u3075\u307E\u3075\u3010\u6B4C\u3063\u3066\u307F\u305F\u3011",by:"\u307E\u3075\u307E\u3075\u3061\u3083\u3093\u306D\u308B",url:"https://www.youtube.com/watch?v=qVdLInaYaBA",published:"2016-07-02",seconds:295},{title:"What No One Told Ethan Hawke About Being Famous",by:"theoffcamerashow",url:"https://www.youtube.com/watch?v=F9FDmDVy6yg",published:"2016-06-28",seconds:180},{title:"Whiplash Script vs Screen",by:"John August",url:"https://www.youtube.com/watch?v=kunUvYIJtHM",published:"2015-11-17",seconds:326},{title:"Whiplash - Family Dinner",by:"John August",url:"https://www.youtube.com/watch?v=RSDmo-gJ8XY",published:"2015-11-17",seconds:186},{title:"Valkyrie Ha (Galactic Imperial Army War Song)",by:"RandomnessMaster",url:"https://www.youtube.com/watch?v=8nt7L3_eVVs",published:"2015-09-28",seconds:135},{title:"\u3010\u6211\u7684\u5C11\u5973\u6642\u4EE3 Our Times\u3011Movie Theme Song - \u7530\u99A5\u7504 Hebe Tien\u300A\u5C0F\u5E78\u904B A Little Happiness\u300BOfficial MV",by:"\u7389\u6625\u96F7\u5A1B\u6A02\u6587\u5275",url:"https://www.youtube.com/watch?v=_sQSXwdtxlY",published:"2015-07-20",seconds:289},{title:"\u3010Eng Sub\u3011\u3010Triple Public Recording Festival\u3011\u3010Matsuoka x Kayano\u3011",by:"Benc",url:"https://www.youtube.com/watch?v=zUrKyExhRAM",published:"2015-06-09",seconds:472},{title:"What's in an OP? - The Truth Behind Your Lie in April",by:"Mother's Basement",url:"https://www.youtube.com/watch?v=fsVU6GP4OEk",published:"2015-06-07",seconds:478},{title:"Shinichir\u014D Watanabe: Anime Industry Spotlight",by:"Anime Everyday",url:"https://www.youtube.com/watch?v=WQdhZNIUTvQ",published:"2015-05-01",seconds:350},{title:"Besame Mucho",by:"Lisa Ono - Topic",url:"https://www.youtube.com/watch?v=7ejA6VDP4Ps",published:"2015-04-30",seconds:200},{title:"\u3010Eng Sub\u3011\u3010\u677E\u5CA1\u3068\u8305\u91CE\u306E\u7269\u3005\u4EA4\u63DB\u3011\u3010Matsuoka & Kayano's Gift Exchange Story\u3011",by:"Benc",url:"https://www.youtube.com/watch?v=R1oI1pXWbnM",published:"2015-04-15",seconds:1015},{title:"\u5468\u6770\u502B Jay Chou\u3010\u807D\u898B\u4E0B\u96E8\u7684\u8072\u97F3 Rhythm of the Rain\u3011Official MV",by:"\u5468\u6770\u502B Jay Chou",url:"https://www.youtube.com/watch?v=zqKoXPHhmsM",published:"2015-04-10",seconds:283},{title:"F for Fake (1973) - How to Structure a Video Essay",by:"Every Frame a Painting",url:"https://www.youtube.com/watch?v=1GXv2C7vwX0",published:"2015-03-31",seconds:271},{title:"Under the Radar - Haibane Renmei",by:"Anime Everyday",url:"https://www.youtube.com/watch?v=EZTaDgeKgPg",published:"2015-03-20",seconds:375},{title:"Akira Kurosawa - Composing Movement",by:"Every Frame a Painting",url:"https://www.youtube.com/watch?v=doaQC-S8de8",published:"2015-03-19",seconds:504},{title:"Good Will Hunting | 'Perfect for Each Other' (HD) - Matt Damon, Robin Williams | MIRAMAX",by:"Miramax",url:"https://www.youtube.com/watch?v=ltNhwj-F7c8",published:"2015-02-26",seconds:220},{title:"I See Fire - Ed Sheeran / Anthony Lee ft Vinh Nguyen Choreography, Kinjaz Crew / URBAN DANCE CAMP",by:"URBAN DANCE CAMP",url:"https://www.youtube.com/watch?v=cRCsCfGFmQ0",published:"2015-01-18",seconds:203},{title:"8 Artists Give Advice to the Young | Louisiana Channel",by:"Louisiana Channel",url:"https://www.youtube.com/watch?v=qyKXw24JX5g",published:"2015-01-05",seconds:516},{title:"The Making of Boyhood | Featurette | IFC Films",by:"Independent Film Company",url:"https://www.youtube.com/watch?v=HjmUJQg2eUw",published:"2014-12-09",seconds:646},{title:"Your Lie in April Opening",by:"AnimeNInja9381",url:"https://www.youtube.com/watch?v=c5rgwNvlrmo",published:"2014-10-11",seconds:93},{title:"Magi Seiyuu Cast parody their own scene at seiyuu event: Part 1 [ENG]",by:"satsumaimo",url:"https://www.youtube.com/watch?v=gRTPpzORfB8",published:"2014-06-03",seconds:315},{title:"Ses 1: Introduction and Course Overview",by:"MIT OpenCourseWare",url:"https://www.youtube.com/watch?v=HdHlfiOAJyE",published:"2013-05-10",seconds:4032},{title:"David Foster Wallace on Ambition | Blank on Blank",by:"Blank on Blank",url:"https://www.youtube.com/watch?v=w5R8gduPZw4",published:"2013-04-17",seconds:263},{title:"\u5468\u6770\u502B Jay Chou\u3010\u4E03\u91CC\u9999 Orange Jasmine\u3011-Official Music Video",by:"\u5468\u6770\u502B Jay Chou",url:"https://www.youtube.com/watch?v=Bbp9ZaJD_eA",published:"2013-04-01",seconds:304},{title:"\u5468\u6770\u502B Jay Chou\u3010\u611B\u4F60\u6C92\u5DEE Love you, no matter what\u3011Official MV",by:"\u5468\u6770\u502B Jay Chou",url:"https://www.youtube.com/watch?v=miBGaUagOz8",published:"2013-01-23",seconds:286},{title:"Cowboy Bebop fight scene",by:"Cameron Parker",url:"https://www.youtube.com/watch?v=utLWiscq8d4",published:"2012-11-10",seconds:158},{title:"Our Summer Flop",by:"Wong Fu Productions",url:"https://www.youtube.com/watch?v=NF8Gz5Cbn8k",published:"2012-09-21",seconds:99},{title:"Hunter X hunter (2011) Soundtrack  - Ginpatsu no Shounen (Killua's Theme)",by:"GonDonOOO",url:"https://www.youtube.com/watch?v=PTgdsI65ZEc",published:"2012-02-10",seconds:126},{title:"Monsters (English dub) - Death Note Relight 2",by:"StarAD",url:"https://www.youtube.com/watch?v=mFgI_6JPvHo",published:"2012-01-19",seconds:116},{title:"The End of Wong Fu: A Christmas Story",by:"Wong Fu Productions",url:"https://www.youtube.com/watch?v=TC6VwJx9odo",published:"2011-12-18",seconds:651},{title:"\u80E1\u590F Xia Hu - Those Bygone Years \u90A3\u4E9B\u5E74",by:"HuXiaVEVO",url:"https://www.youtube.com/watch?v=KqjgLbKZ1h0",published:"2011-11-21",seconds:369},{title:"L - I'll give you this strawberry if you keep it a secret [English Dub]",by:"DeathNoteClips",url:"https://www.youtube.com/watch?v=8RL3sDg0238",published:"2011-10-28",seconds:32},{title:"SHELL",by:"Wong Fu Productions",url:"https://www.youtube.com/watch?v=VSkYbgxl93Y",published:"2011-08-31",seconds:375},{title:"Nujabes - Aruarian Dance (Homework Edit)",by:"kreepster05",url:"https://www.youtube.com/watch?v=5yYMicbSf98",published:"2011-06-17",seconds:3599},{title:"Strangers, again",by:"Wong Fu Productions",url:"https://www.youtube.com/watch?v=tSdELZxEnHY",published:"2011-04-21",seconds:980},{title:"Samurai Champloo - Mystline",by:"chakabantou",url:"https://www.youtube.com/watch?v=kp_8jJx3J9k",published:"2011-02-27",seconds:290},{title:"Nujabes - Feather",by:"ChilledHipHop",url:"https://www.youtube.com/watch?v=M-BWXT3UBns",published:"2010-07-18",seconds:176},{title:"When Five Fell",by:"Wong Fu Productions",url:"https://www.youtube.com/watch?v=pSrXMFcQ4dY",published:"2010-05-04",seconds:599},{title:"Technology Ruins Romance: Destiny",by:"Wong Fu Productions",url:"https://www.youtube.com/watch?v=nIiW0Trk3T0",published:"2010-02-09",seconds:140},{title:"Spirited Away Sound & Music 1of3.mov",by:"fartfx4",url:"https://www.youtube.com/watch?v=CRd8QqQ2QiA",published:"2009-11-26",seconds:488},{title:"one piece one of my favourite scenes",by:"DuckChimera",url:"https://www.youtube.com/watch?v=LujWqoW6BWI",published:"2009-11-09",seconds:45},{title:"Hayao Miyazaki Makes Ramen at Studio Ghibli",by:"Anthony Salter",url:"https://www.youtube.com/watch?v=0BPTNdmdJSc",published:"2009-01-26",seconds:237},{title:"Robert Deniro fights Leonardo Dicaprio (Leo VS Niro)",by:"yankeesfan22vt",url:"https://www.youtube.com/watch?v=BuLM_C64Xhg",published:"2008-01-02",seconds:242},{title:"Randy Pausch's Last Lecture: Achieving Your Childhood Dreams",by:"Carnegie Mellon University",url:"https://www.youtube.com/watch?v=ji5_MqicxSo",published:"2007-12-20",seconds:4587},{title:"self protection (good will hunting ) (1997)",by:"fckuen",url:"https://www.youtube.com/watch?v=5Boh9IOZO7E",published:"2006-07-02",seconds:160},{title:"'An Actor Prepares' by Constantin Stanislavski",by:"Phil Gyford",url:"https://www.gyford.com/phil/writing/2005/05/27/an-actor-prepare/",published:"2005-05-27"}];var Ki=i=>i.published??i.shared;function Hr(){return[...mu].sort((i,t)=>Ki(t).localeCompare(Ki(i)))}function Gr(i,{year:t=!0}={}){let[e,n,s]=i.split("-").map(Number);if(!n)return String(e);let r=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][n-1];return s?t?`${r} ${s}, ${e}`:`${r} ${s}`:t?`${r} ${e}`:r}function Ll(i){return Gr(i).replace(/ \d+,/,"")}function Dl(i){return i?`${Math.max(1,Math.round(i/60))} min`:""}function Nl(i){return i?`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`:""}function Ol(i){if(i.image)return i.image;let t=new URL(i.url).searchParams.get("v");return t?`https://i.ytimg.com/vi/${t}/mqdefault.jpg`:null}function gu(){let i=new URLSearchParams(location.search).get("lists");return["page","thoughts","sphere"].includes(i)?i:fu}function Ul(i){let t=gu(),e=i.find(n=>n.name==="thoughts");if(t==="page"&&e&&(e.body=[...e.body??[],{text:["Things I keep coming back to: ",{text:"lists",href:"lists/"},"."]}]),t==="thoughts"&&e&&!(e.body??[]).some(n=>n.collections)){let n=[...e.body??[]],s=n.findIndex(r=>r.image);n.splice(s===-1?n.length:s,0,{links:!0}),e.body=n}t==="sphere"&&i.push({name:"lists",radius:.16,color:"#f0abfc",layout:"links",items:[],blurb:"Things I keep coming back to."})}var yu=document.querySelector("nav"),Yr=document.querySelector("main"),vu=document.querySelector("#section-title"),An=document.querySelector("#section-blurb"),Qi=document.querySelector("#cards"),hi=document.querySelector("#tabs"),Fl=document.querySelector("#prose"),ge=document.querySelector("#popup"),he=document.querySelector("#popup-img"),_u=document.querySelector("#popup-title"),kl=document.querySelector("#popup-note"),cn=document.querySelector("#popup-video"),es=document.querySelector("#popup-frame"),Bl=document.querySelector("#popup-overlay"),ns=document.querySelector("#popup-diagram"),jr=null,zl=document.querySelector("#popup-subtitle"),Vl=document.querySelector("#popup-facts"),Hl=document.querySelector("#popup-gallery"),$i=document.querySelector("#lightbox"),Jr=document.querySelector("#lightbox-img"),xu=document.querySelector("#lightbox-caption"),Kr=new Map,Yl=new Map;function ss(i){Zt.current=i,Yr.hidden=!1,vu.textContent=i.label??i.name,Mu(i.blurb),jl();let t=i.layout==="photos";Te=null,Qi.classList.toggle("photos",t),Os=i.items.map(t?Cu:Tu),Zr=i.columns??(t?4:6),wu(i),Tn(!0),i.layout==="links"&&Qi.replaceChildren(Au()),Fl.hidden=!i.body?.length,Fl.replaceChildren(...(i.body??[]).map(Su)),qe(Yr,[{opacity:0,transform:"translateX(24px)"},{opacity:1,transform:"none"}],{duration:600,easing:"ease-out"});for(let[e,n]of Kr)n.classList.toggle("active",e===i),n.setAttribute("aria-current",e===i?"true":"false")}function jl(){Zt.current&&document.body.style.setProperty("--accent",ji(Zt.current,We))}Rs(jl);function Ns(){Zt.current=null,Yr.hidden=!0;for(let i of Kr.values())i.classList.remove("active"),i.setAttribute("aria-current","false")}function Jl(i){let t=i.closest("nav button");return t?Yl.get(t):null}var Os=[],Zr=6,Gl=0,Zl=matchMedia("(max-width: 800px)");function Tn(i){let t=Zl.matches?Math.min(3,Zr):Zr;if(t===Gl&&!i||Zt.current?.layout==="links")return;Gl=t;let e=Os.filter(o=>(!Wn||o.dataset.tab===Wn)&&(!ts||o.dataset.kind===ts)),n=(o,l)=>{let c=document.createElement("div");c.className="columns";let h=Array.from({length:t},()=>{let d=document.createElement("div");return d.className="column",d});return o.forEach((d,p)=>h[(l+p)%t].appendChild(d)),c.append(...h),c};if(di==="shelves"&&Xe.length){Qi.replaceChildren(...Xe.flatMap(o=>{let l=e.filter(d=>d.dataset.tab===o),c=document.createElement("h3");c.className="shelf-head",c.id=Kl(o),c.append(o);let h=document.createElement("span");return h.className="shelf-count",h.textContent=l.length,c.appendChild(h),[c,l.length?n(l,0):Xl()]}));return}let s=Te?e.indexOf(Te.photo):-1;if(s<0){Qi.replaceChildren(e.length||!Os.length?n(e,0):Xl());return}let r=(Math.floor(s/t)+1)*t,a=[n(e.slice(0,r),0),Te.block];r<e.length&&a.push(n(e.slice(r),r)),Qi.replaceChildren(...a)}Zl.addEventListener("change",()=>Tn());var bu=["marks","index","shelves"],Wn=null,ts=null,di="marks",Xe=[],Kl=i=>`shelf-${String(i).replace(/\W+/g,"-")}`,Wl=i=>Os.filter(t=>t.dataset.tab===i).length;function Xl(){let i=document.createElement("p");return i.className="empty-note",i.textContent="nothing here yet.",i}function Wr(i,t,e,n,s){let r=document.createElement("div");r.className=s;let a=i.map(l=>{let c=document.createElement("button");return c.type="button",t(c,l),c.addEventListener("click",h=>{h.detail>0&&c.blur(),n(l),o()}),c}),o=()=>a.forEach((l,c)=>l.setAttribute("aria-pressed",String(e(i[c]))));return o(),r.append(...a),r}function wu(i){Xe=i.tabs??[];let t=new URLSearchParams(location.search).get("tabs");if(di=bu.includes(t)?t:i.tabStyle??"marks",ts=null,Wn=di==="index"?Xe.find(Wl)??Xe[0]??null:null,hi.hidden=!Xe.length,hi.className=Xe.length?`tabs-${di}`:"",!Xe.length){hi.replaceChildren();return}if(di==="marks"){hi.replaceChildren(Wr([null,...Xe],(n,s)=>{n.textContent=s??"ALL"},n=>n===Wn,n=>{Wn=n,Tn(!0)},"tab-row"));return}if(di==="index"){let n=[Wr(Xe,(r,a)=>{r.textContent=a;let o=document.createElement("sup");o.textContent=Wl(a),r.appendChild(o)},r=>r===Wn,r=>{Wn=r,Tn(!0)},"tab-years")],s=i.kinds??[];s.length>1&&n.push(Wr([null,...s.map(r=>r.name)],(r,a)=>{r.textContent=a===null?"all":s.find(o=>o.name===a).label},r=>r===ts,r=>{ts=r,Tn(!0)},"tab-kinds")),hi.replaceChildren(...n);return}let e=document.createElement("div");e.className="tab-jumps";for(let n of Xe){let s=document.createElement("button");s.type="button",s.textContent=n,s.addEventListener("click",r=>{r.detail>0&&s.blur(),document.getElementById(Kl(n))?.scrollIntoView({behavior:ln?"auto":"smooth",block:"start"})}),e.appendChild(s)}hi.replaceChildren(e)}function Mu(i=""){if(An.replaceChildren(),typeof i=="string"){An.textContent=i;return}if(Array.isArray(i)){for(let t of i){if(t===`
`){An.appendChild(document.createElement("br"));continue}if(typeof t=="string"){An.append(t);continue}let e=document.createElement(t.href?"a":"mark");e.textContent=t.mark??t.text,t.href&&(e.href=t.href),An.appendChild(e)}return}for(let t of i.lines??[]){let e=document.createElement("p");e.textContent=t,An.appendChild(e)}if(i.label){let t=document.createElement("p");t.className="blurb-label",t.textContent=i.label,An.appendChild(t)}if(i.list){let t=document.createElement("ul");for(let e of i.list){let n=document.createElement("li");n.textContent=e,t.appendChild(n)}An.appendChild(t)}}function Su(i,t){let e=document.createElement("section");e.className="prose-block";let n=(a,o)=>{for(let l of[].concat(o))if(typeof l=="string")a.append(l);else{let c=document.createElement("a");c.href=l.href,c.textContent=l.text,a.appendChild(c)}},s=a=>{let o=document.createElement("p");n(o,a),e.appendChild(o)},r=(a,o)=>{let l=document.createElement(a);for(let c of o){let h=document.createElement("li");n(h,c),l.appendChild(h)}e.appendChild(l)};if(i.lead&&s(i.lead),i.text&&s(i.text),i.label&&s(i.label),i.list&&r("ul",i.list),i.inline&&r("ul",[i.inline.join(", ")]),i.numbered&&r("ol",i.numbered),i.heading){let a=document.createElement("p");a.className="prose-heading",a.textContent=i.heading,e.appendChild(a)}if(i.collections)for(let a of i.collections){let o=document.createElement("p");o.className="collection",n(o,{text:a.text,href:a.href});let l=document.createElement("p");l.className="margin-list-sub",l.textContent=a.sub,e.append(o,l)}if(i.links&&e.appendChild(Eu()),i.image){let a=document.createElement("img");a.className="prose-image",a.src=i.image,a.alt=i.alt??"",a.loading="lazy",e.appendChild(a)}return qe(e,[{opacity:0,transform:"translateY(12px)"},{opacity:1,transform:"none"}],{duration:500,delay:200+t*90,easing:"ease-out",fill:"backwards"}),e}function $l(i,t){let e=document.createElement("a");return e.href=i.url,e.target="_blank",e.rel="noopener noreferrer",e.className=t,e.textContent=i.title,e}function Eu(){let i=Hr().filter(a=>a.margin),t=document.createElement("div");t.className="margin-list";let e=document.createElement("p"),n=document.createElement("a");n.href="lists/",n.textContent="Lists",e.appendChild(n);let s=document.createElement("p");s.className="margin-list-sub",s.textContent="Things I like",t.append(e,s);let r=document.createElement("ol");r.className="margin-list-rows";for(let a of i){let o=document.createElement("li"),l=document.createElement("span");l.className="margin-list-date",l.textContent=Ll(Ki(a));let c=document.createElement("span");c.className="margin-list-meta",c.textContent=[a.by,Dl(a.seconds)].filter(Boolean).join(" \xB7 "),o.append(l,$l(a,"margin-list-link"),c),r.appendChild(o)}return i.length&&t.appendChild(r),t}function Au(){let i=document.createElement("ol");return i.className="reel",Hr().forEach((t,e)=>{let n=document.createElement("li"),s=$l(t,"reel-item");s.textContent="";let r=document.createElement("span");r.className="reel-thumb";let a=Ol(t);if(a){let h=document.createElement("img");h.src=a,h.alt="",h.loading="lazy",r.appendChild(h)}if(t.seconds){let h=document.createElement("span");h.className="reel-length",h.textContent=Nl(t.seconds),r.appendChild(h)}let o=document.createElement("span");o.className="reel-text";let l=document.createElement("span");l.className="reel-title",l.textContent=t.title;let c=document.createElement("span");c.className="reel-meta",c.textContent=`${t.by} \xB7 ${Gr(Ki(t))}`,o.append(l,c),s.append(r,o),n.appendChild(s),i.appendChild(n),qe(n,[{opacity:0,transform:"translateY(12px)"},{opacity:1,transform:"none"}],{duration:500,delay:200+e*50,easing:"ease-out",fill:"backwards"})}),i}function Tu(i,t){let e=typeof i=="string"?{title:i}:i,n=document.createElement("button");n.type="button",n.className="card";let s=document.createElement("div");if(s.className=e.image?"card-frame":"card-frame blank",e.image){let l=document.createElement("img");l.src=e.image,l.alt="",l.loading="lazy",s.appendChild(l)}n.appendChild(s);let r=document.createElement("span");r.textContent=e.title,n.appendChild(r),n.dataset.tab=e.tab??"";let a=Zt.current?.kinds??[];n.dataset.kind=e.kind??a[0]?.name??"";let o=Zt.current?.tabTags===!1?null:e.tab;if(o){let l=document.createElement("small");l.className="card-tag",l.textContent=`( ${o} )`,n.appendChild(l)}return n.addEventListener("click",()=>Iu(e,s)),qe(n,[{opacity:0,transform:"translateY(16px)"},{opacity:1,transform:"none"}],{duration:500,delay:200+t*50,easing:"ease-out",fill:"backwards"}),n}function Cu(i,t){let e=document.createElement("button");return e.type="button",e.className="photo",e.setAttribute("aria-expanded","false"),e.append(...Ql(i)),e.addEventListener("click",()=>Ru(e,i)),qe(e,[{opacity:0,transform:"translateY(16px)"},{opacity:1,transform:"none"}],{duration:500,delay:200+t*50,easing:"ease-out",fill:"backwards"}),e}function Ql(i){let t=document.createElement("div");t.className="photo-frame";let e=document.createElement("img");e.src=i.image,e.alt="",t.appendChild(e);let n=document.createElement("span");return n.textContent=i.caption??"",[t,n]}var Te=null;function Ru(i,t){let e=Te?.photo===i;if(Te&&tc(Te.photo),Te=null,e){Tn(!0);return}let n=document.createElement("button");n.type="button",n.className="photo-expanded",n.setAttribute("aria-label",`Close: ${t.caption??"photo"}`),n.append(...Ql(t)),n.addEventListener("click",()=>{ec(),i.focus()});let s=i.querySelector(".photo-frame").getBoundingClientRect();i.classList.add("is-open"),i.setAttribute("aria-expanded","true"),Te={photo:i,item:t,block:n},Tn(!0);let r=n.querySelector(".photo-frame"),a=r.getBoundingClientRect();qe(r,[{transform:`translate(${s.left-a.left}px, ${s.top-a.top}px) scale(${s.width/a.width})`},{transform:"none"}],{duration:500,easing:"cubic-bezier(0.2, 0.7, 0.2, 1)"}),qe(n.querySelector("span"),[{opacity:0},{opacity:1}],{duration:300,delay:250,easing:"ease-out",fill:"backwards"}),n.scrollIntoView({block:"nearest",behavior:ln?"auto":"smooth"})}function tc(i){i.classList.remove("is-open"),i.setAttribute("aria-expanded","false")}function ec(){Te&&(tc(Te.photo),Te=null,Tn(!0))}var $r=ge.querySelector(".detail-text"),Us=document.querySelector("#popup-close"),Ds=600,ui=420,ql="cubic-bezier(0.2, 0.7, 0.2, 1)",Xr="cubic-bezier(0.4, 0, 0.2, 1)",nc="transparent",ic=()=>getComputedStyle(document.documentElement).getPropertyValue("--overlay").trim(),Xn=null,is=!1;async function Iu(i,t){if(_u.textContent=i.title,kl.textContent=i.note??"",i.note&&i.noteHref){let r=document.createElement("a");r.href=i.noteHref,r.textContent=i.note,kl.replaceChildren(r)}zl.hidden=!i.subtitle,zl.textContent=i.subtitle??"",Vl.hidden=!i.facts?.length,Vl.replaceChildren(...(i.facts??[]).flatMap(([r,a])=>{let o=document.createElement("dt");o.textContent=r;let l=document.createElement("dd");return l.textContent=a,[o,l]})),Hl.hidden=!i.gallery?.length,Hl.replaceChildren(...(i.gallery??[]).map(Ou));let e=!!i.video;cn.hidden=!e,es.hidden=!e;let n=i.diagram==="sap1"&&e;ge.querySelector(".detail").classList.toggle("has-diagram",n),ns.hidden=!n,Bl.hidden=!n,n&&(jr=Pl(ns,Bl,cn)),he.hidden=e||!i.image,e?(cn.poster=i.poster??"",cn.src=i.video,cn.setAttribute("aria-label",i.title)):(cn.removeAttribute("src"),cn.load()),!e&&i.image&&(he.src=i.image,he.alt=i.title),is=!1,Xn=t??null;let s=e?es:i.image?he:null;s===he&&(he.style.visibility="hidden",he.style.width=he.style.height="",await he.decode().catch(()=>{})),ge.showModal(),sc(),he.style.visibility="",Xn&&(Xn.style.visibility="hidden"),Du(s),e&&!ln&&cn.play().catch(()=>{})}var Pu=500,Lu=420;function sc(){if(he.hidden||!he.naturalWidth)return;let t=matchMedia("(max-width: 800px)").matches?Math.min(innerHeight*.5,Lu):Math.min(innerHeight*.68,Pu),e=he.parentElement.clientWidth,n=he.naturalWidth/he.naturalHeight,s=t,r=s*n;r>e&&(r=e,s=r/n),he.style.width=`${Math.round(r)}px`,he.style.height=`${Math.round(s)}px`}function rc(i,t){let e=i.getBoundingClientRect(),n=t.left+t.width/2-(e.left+e.width/2),s=t.top+t.height/2-(e.top+e.height/2);return`translate(${n}px, ${s}px) scale(${t.width/e.width})`}function ac(){let i=Xn?.getBoundingClientRect();return i&&i.width&&i.bottom>0&&i.top<innerHeight?i:null}function Du(i){qe(ge,[{backgroundColor:nc},{backgroundColor:ic()}],{duration:Ds*.6,easing:"ease-out"});let t=ac();i&&t&&i===he?qe(i,[{transform:rc(i,t)},{transform:"none"}],{duration:Ds,easing:ql}):i&&qe(i,[{opacity:0,transform:"translateY(20px) scale(0.94)"},{opacity:1,transform:"none"}],{duration:Ds,easing:ql});for(let e of[$r,Us,ns])qe(e,[{opacity:0,transform:"translateY(10px)"},{opacity:1,transform:"none"}],{duration:500,delay:Ds*.45,easing:"ease-out",fill:"backwards"})}function qr(){if(!ge.open||is)return;let i=he.hidden?es.hidden?null:es:he,t=ac();if(ln){ge.close();return}is=!0;let e="forwards",n=[ge.animate([{backgroundColor:ic()},{backgroundColor:nc}],{duration:ui,easing:Xr,fill:e}),$r.animate([{opacity:1},{opacity:0}],{duration:ui*.5,fill:e}),Us.animate([{opacity:1},{opacity:0}],{duration:ui*.5,fill:e}),ns.animate([{opacity:1},{opacity:0}],{duration:ui*.5,fill:e})];i&&t&&i===he?n.push(i.animate([{transform:"none"},{transform:rc(i,t)}],{duration:ui,easing:Xr,fill:e})):i&&n.push(i.animate([{opacity:1},{opacity:0,transform:"scale(0.94)"}],{duration:ui,easing:Xr,fill:e})),Promise.all(n.map(s=>s.finished)).then(()=>ge.close(),()=>ge.close())}function Nu(){is=!1;for(let i of[ge,he,es,ns,$r,Us])for(let t of i.getAnimations())t.cancel();Xn&&(Xn.style.visibility=""),Xn=null,cn.pause(),jr?.(),jr=null}function Ou({src:i,caption:t}){let e=document.createElement("li"),n=document.createElement("button");n.type="button",n.setAttribute("aria-label",`Enlarge: ${t}`);let s=document.createElement("img");s.src=i,s.alt="",s.loading="lazy";let r=document.createElement("span");return r.textContent=t,n.append(s,r),n.addEventListener("click",()=>Uu(i,t)),e.appendChild(n),e}function Uu(i,t){Jr.src=i,Jr.alt=t,xu.textContent=t,$i.showModal()}function qe(i,t,e){ln||i.animate(t,e)}function oc(){for(let i of We){let t=document.createElement("button");t.type="button",t.textContent=i.label??i.name,t.addEventListener("click",()=>ss(i)),Kr.set(i,t),Yl.set(t,i),yu.appendChild(t)}document.querySelector(".back").addEventListener("click",Ns),Us.addEventListener("click",qr),ge.addEventListener("click",i=>{(i.target===ge||i.target.classList.contains("detail")||i.target.classList.contains("detail-poster"))&&qr()}),ge.addEventListener("cancel",i=>{i.preventDefault(),qr()}),ge.addEventListener("close",Nu),addEventListener("resize",()=>{ge.open&&!is&&sc()}),document.querySelector("#lightbox-close").addEventListener("click",()=>$i.close()),$i.addEventListener("click",i=>{i.target!==Jr&&$i.close()}),addEventListener("keydown",i=>{if(i.key==="Escape"&&!(ge.open||$i.open)){if(Te){let t=Te.photo;ec(),t.focus();return}Ns()}})}var Yo="170";var Fu=0,lc=1,ku=2;var gh=1,Bu=2,mn=3,kn=0,Re=1,Ze=2,On=0,Un=1,ms=2,cc=3,hc=4,zu=5,Qn=100,Vu=101,Hu=102,Gu=103,Wu=104,Xu=200,qu=201,Yu=202,ju=203,Ra=204,Ia=205,Ju=206,Zu=207,Ku=208,$u=209,Qu=210,td=211,ed=212,nd=213,id=214,Pa=0,La=1,Da=2,Li=3,Na=4,Oa=5,Ua=6,Fa=7,yh=0,sd=1,rd=2,Fn=0,ad=1,od=2,ld=3,cd=4,hd=5,ud=6,dd=7;var vh=300,Di=301,Ni=302,ka=303,Ba=304,Nr=306,za=1e3,ni=1001,Va=1002,$e=1003,pd=1004;var Fs=1005;var nn=1006,Qr=1007;var ii=1008;var bn=1009,_h=1010,xh=1011,gs=1012,jo=1013,si=1014,yn=1015,Ms=1016,Jo=1017,Zo=1018,Oi=1020,bh=35902,wh=1021,Mh=1022,Ke=1023,Sh=1024,Eh=1025,Ri=1026,Ui=1027,Ah=1028,Ko=1029,Th=1030,$o=1031;var Qo=1033,or=33776,lr=33777,cr=33778,hr=33779,Ha=35840,Ga=35841,Wa=35842,Xa=35843,qa=36196,Ya=37492,ja=37496,Ja=37808,Za=37809,Ka=37810,$a=37811,Qa=37812,to=37813,eo=37814,no=37815,io=37816,so=37817,ro=37818,ao=37819,oo=37820,lo=37821,ur=36492,co=36494,ho=36495,Ch=36283,uo=36284,po=36285,fo=36286;var dr=2300,mo=2301,ta=2302,uc=2400,dc=2401,pc=2402;var fd=3200,md=3201;var Rh=0,gd=1,Nn="",Be="srgb",Hi="srgb-linear",Or="linear",Kt="srgb";var pi=7680;var fc=519,yd=512,vd=513,_d=514,Ih=515,xd=516,bd=517,wd=518,Md=519,mc=35044;var gc="300 es",vn=2e3,pr=2001,Bn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yc=1234567,ds=Math.PI/180,ys=180/Math.PI;function Gi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ye[i&255]+ye[i>>8&255]+ye[i>>16&255]+ye[i>>24&255]+"-"+ye[t&255]+ye[t>>8&255]+"-"+ye[t>>16&15|64]+ye[t>>24&255]+"-"+ye[e&63|128]+ye[e>>8&255]+"-"+ye[e>>16&255]+ye[e>>24&255]+ye[n&255]+ye[n>>8&255]+ye[n>>16&255]+ye[n>>24&255]).toLowerCase()}function we(i,t,e){return Math.max(t,Math.min(e,i))}function tl(i,t){return(i%t+t)%t}function Sd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ed(i,t,e){return i!==t?(e-i)/(t-i):0}function ps(i,t,e){return(1-e)*i+e*t}function Ad(i,t,e,n){return ps(i,t,1-Math.exp(-e*n))}function Td(i,t=1){return t-Math.abs(tl(i,t*2)-t)}function Cd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Rd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Id(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Pd(i,t){return i+Math.random()*(t-i)}function Ld(i){return i*(.5-Math.random())}function Dd(i){i!==void 0&&(yc=i);let t=yc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Nd(i){return i*ds}function Od(i){return i*ys}function Ud(i){return(i&i-1)===0&&i!==0}function Fd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function kd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Bd(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),p=a((t-n)/2),m=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*d,l*p,o*c);break;case"YZY":i.set(l*p,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*p,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*m,o*c);break;case"YXY":i.set(l*m,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*m,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ti(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function xe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var el={DEG2RAD:ds,RAD2DEG:ys,generateUUID:Gi,clamp:we,euclideanModulo:tl,mapLinear:Sd,inverseLerp:Ed,lerp:ps,damp:Ad,pingpong:Td,smoothstep:Cd,smootherstep:Rd,randInt:Id,randFloat:Pd,randFloatSpread:Ld,seededRandom:Dd,degToRad:Nd,radToDeg:Od,isPowerOfTwo:Ud,ceilPowerOfTwo:Fd,floorPowerOfTwo:kd,setQuaternionFromProperEuler:Bd,normalize:xe,denormalize:Ti},Xt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],p=n[2],m=n[5],g=n[8],y=s[0],f=s[3],u=s[6],E=s[1],S=s[4],w=s[7],U=s[2],R=s[5],T=s[8];return r[0]=a*y+o*E+l*U,r[3]=a*f+o*S+l*R,r[6]=a*u+o*w+l*T,r[1]=c*y+h*E+d*U,r[4]=c*f+h*S+d*R,r[7]=c*u+h*w+d*T,r[2]=p*y+m*E+g*U,r[5]=p*f+m*S+g*R,r[8]=p*u+m*w+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,p=o*l-h*r,m=c*r-a*l,g=e*d+n*p+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=d*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=p*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=m*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ea.makeScale(t,e)),this}rotate(t){return this.premultiply(ea.makeRotation(-t)),this}translate(t,e){return this.premultiply(ea.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ea=new Dt;function Ph(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zd(){let i=fr("canvas");return i.style.display="block",i}var vc={};function hs(i){i in vc||(vc[i]=!0,console.warn(i))}function Vd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Hd(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Gd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Wt={enabled:!0,workingColorSpace:Hi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Kt&&(i.r=xn(i.r),i.g=xn(i.g),i.b=xn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Kt&&(i.r=Ii(i.r),i.g=Ii(i.g),i.b=Ii(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Nn?Or:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ii(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _c=[.64,.33,.3,.6,.15,.06],xc=[.2126,.7152,.0722],bc=[.3127,.329],wc=new Dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mc=new Dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Wt.define({[Hi]:{primaries:_c,whitePoint:bc,transfer:Or,toXYZ:wc,fromXYZ:Mc,luminanceCoefficients:xc,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:_c,whitePoint:bc,transfer:Kt,toXYZ:wc,fromXYZ:Mc,luminanceCoefficients:xc,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}});var fi,go=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{fi===void 0&&(fi=fr("canvas")),fi.width=t.width,fi.height=t.height;let n=fi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=fi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=xn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xn(e[n]/255)*255):e[n]=xn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Wd=0,mr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Gi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(na(s[a].image)):r.push(na(s[a]))}else r=na(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function na(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?go.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Xd=0,De=class i extends Bn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ni,s=ni,r=nn,a=ii,o=Ke,l=bn,c=i.DEFAULT_ANISOTROPY,h=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Gi(),this.name="",this.source=new mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case za:t.x=t.x-Math.floor(t.x);break;case ni:t.x=t.x<0?0:1;break;case Va:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case za:t.y=t.y-Math.floor(t.y);break;case ni:t.y=t.y<0?0:1;break;case Va:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};De.DEFAULT_IMAGE=null;De.DEFAULT_MAPPING=vh;De.DEFAULT_ANISOTROPY=1;var $t=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],p=l[1],m=l[5],g=l[9],y=l[2],f=l[6],u=l[10];if(Math.abs(h-p)<.01&&Math.abs(d-y)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+y)<.1&&Math.abs(g+f)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,w=(m+1)/2,U=(u+1)/2,R=(h+p)/4,T=(d+y)/4,C=(g+f)/4;return S>w&&S>U?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=R/n,r=T/n):w>U?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=R/s,r=C/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=T/r,s=C/r),this.set(n,s,r,e),this}let E=Math.sqrt((f-g)*(f-g)+(d-y)*(d-y)+(p-h)*(p-h));return Math.abs(E)<.001&&(E=1),this.x=(f-g)/E,this.y=(d-y)/E,this.z=(p-h)/E,this.w=Math.acos((c+m+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yo=class extends Bn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new $t(0,0,t,e),this.scissorTest=!1,this.viewport=new $t(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new De(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new mr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends yo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},gr=class extends De{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vo=class extends De{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],p=r[a+0],m=r[a+1],g=r[a+2],y=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=p,t[e+1]=m,t[e+2]=g,t[e+3]=y;return}if(d!==y||l!==p||c!==m||h!==g){let f=1-o,u=l*p+c*m+h*g+d*y,E=u>=0?1:-1,S=1-u*u;if(S>Number.EPSILON){let U=Math.sqrt(S),R=Math.atan2(U,u*E);f=Math.sin(f*R)/U,o=Math.sin(o*R)/U}let w=o*E;if(l=l*f+p*w,c=c*f+m*w,h=h*f+g*w,d=d*f+y*w,f===1-o){let U=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=U,c*=U,h*=U,d*=U}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],p=r[a+1],m=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*m-c*p,t[e+1]=l*g+h*p+c*d-o*m,t[e+2]=c*g+h*m+o*p-l*d,t[e+3]=h*g-o*d-l*p-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),p=l(n/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=p*h*d+c*m*g,this._y=c*m*d-p*h*g,this._z=c*h*g+p*m*d,this._w=c*h*d-p*m*g;break;case"YXZ":this._x=p*h*d+c*m*g,this._y=c*m*d-p*h*g,this._z=c*h*g-p*m*d,this._w=c*h*d+p*m*g;break;case"ZXY":this._x=p*h*d-c*m*g,this._y=c*m*d+p*h*g,this._z=c*h*g+p*m*d,this._w=c*h*d-p*m*g;break;case"ZYX":this._x=p*h*d-c*m*g,this._y=c*m*d+p*h*g,this._z=c*h*g-p*m*d,this._w=c*h*d+p*m*g;break;case"YZX":this._x=p*h*d+c*m*g,this._y=c*m*d+p*h*g,this._z=c*h*g-p*m*d,this._w=c*h*d-p*m*g;break;case"XZY":this._x=p*h*d-c*m*g,this._y=c*m*d-p*h*g,this._z=c*h*g+p*m*d,this._w=c*h*d+p*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],p=n+o+d;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=a*d+this._w*p,this._x=n*d+this._x*p,this._y=s*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ia.copy(this).projectOnVector(t),this.sub(ia)}reflect(t){return this.sub(ia.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ia=new O,Sc=new zn,ri=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ye.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ye.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ye.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ye):Ye.fromBufferAttribute(r,a),Ye.applyMatrix4(t.matrixWorld),this.expandByPoint(Ye);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ks.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ks.copy(n.boundingBox)),ks.applyMatrix4(t.matrixWorld),this.union(ks)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ye),Ye.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(rs),Bs.subVectors(this.max,rs),mi.subVectors(t.a,rs),gi.subVectors(t.b,rs),yi.subVectors(t.c,rs),Cn.subVectors(gi,mi),Rn.subVectors(yi,gi),qn.subVectors(mi,yi);let e=[0,-Cn.z,Cn.y,0,-Rn.z,Rn.y,0,-qn.z,qn.y,Cn.z,0,-Cn.x,Rn.z,0,-Rn.x,qn.z,0,-qn.x,-Cn.y,Cn.x,0,-Rn.y,Rn.x,0,-qn.y,qn.x,0];return!sa(e,mi,gi,yi,Bs)||(e=[1,0,0,0,1,0,0,0,1],!sa(e,mi,gi,yi,Bs))?!1:(zs.crossVectors(Cn,Rn),e=[zs.x,zs.y,zs.z],sa(e,mi,gi,yi,Bs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ye).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ye).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},hn=[new O,new O,new O,new O,new O,new O,new O,new O],Ye=new O,ks=new ri,mi=new O,gi=new O,yi=new O,Cn=new O,Rn=new O,qn=new O,rs=new O,Bs=new O,zs=new O,Yn=new O;function sa(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Yn.fromArray(i,r);let o=s.x*Math.abs(Yn.x)+s.y*Math.abs(Yn.y)+s.z*Math.abs(Yn.z),l=t.dot(Yn),c=e.dot(Yn),h=n.dot(Yn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var qd=new ri,as=new O,ra=new O,Fi=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):qd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;as.subVectors(t,this.center);let e=as.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(as,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ra.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(as.copy(t.center).add(ra)),this.expandByPoint(as.copy(t.center).sub(ra))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},un=new O,aa=new O,Vs=new O,In=new O,oa=new O,Hs=new O,la=new O,vs=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(un.copy(this.origin).addScaledVector(this.direction,e),un.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){aa.copy(t).add(e).multiplyScalar(.5),Vs.copy(e).sub(t).normalize(),In.copy(this.origin).sub(aa);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Vs),o=In.dot(this.direction),l=-In.dot(Vs),c=In.lengthSq(),h=Math.abs(1-a*a),d,p,m,g;if(h>0)if(d=a*l-o,p=a*o-l,g=r*h,d>=0)if(p>=-g)if(p<=g){let y=1/h;d*=y,p*=y,m=d*(d+a*p+2*o)+p*(a*d+p+2*l)+c}else p=r,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*l)+c;else p=-r,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*l)+c;else p<=-g?(d=Math.max(0,-(-a*r+o)),p=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+p*(p+2*l)+c):p<=g?(d=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(d=Math.max(0,-(a*r+o)),p=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+p*(p+2*l)+c);else p=a>0?-r:r,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(aa).addScaledVector(Vs,p),m}intersectSphere(t,e){un.subVectors(t.center,this.origin);let n=un.dot(this.direction),s=un.dot(un)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(o=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,un)!==null}intersectTriangle(t,e,n,s,r){oa.subVectors(e,t),Hs.subVectors(n,t),la.crossVectors(oa,Hs);let a=this.direction.dot(la),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;In.subVectors(this.origin,t);let l=o*this.direction.dot(Hs.crossVectors(In,Hs));if(l<0)return null;let c=o*this.direction.dot(oa.cross(In));if(c<0||l+c>a)return null;let h=-o*In.dot(la);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oe=class i{constructor(t,e,n,s,r,a,o,l,c,h,d,p,m,g,y,f){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,p,m,g,y,f)}set(t,e,n,s,r,a,o,l,c,h,d,p,m,g,y,f){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=p,u[3]=m,u[7]=g,u[11]=y,u[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/vi.setFromMatrixColumn(t,0).length(),r=1/vi.setFromMatrixColumn(t,1).length(),a=1/vi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=a*h,m=a*d,g=o*h,y=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=m+g*c,e[5]=p-y*c,e[9]=-o*l,e[2]=y-p*c,e[6]=g+m*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,m=l*d,g=c*h,y=c*d;e[0]=p+y*o,e[4]=g*o-m,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=m*o-g,e[6]=y+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,m=l*d,g=c*h,y=c*d;e[0]=p-y*o,e[4]=-a*d,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*h,e[9]=y-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,m=a*d,g=o*h,y=o*d;e[0]=l*h,e[4]=g*c-m,e[8]=p*c+y,e[1]=l*d,e[5]=y*c+p,e[9]=m*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,m=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=y-p*d,e[8]=g*d+m,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*d+g,e[10]=p-y*d}else if(t.order==="XZY"){let p=a*l,m=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=p*d+y,e[5]=a*h,e[9]=m*d-g,e[2]=g*d-m,e[6]=o*h,e[10]=y*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yd,t,jd)}lookAt(t,e,n){let s=this.elements;return Pe.subVectors(t,e),Pe.lengthSq()===0&&(Pe.z=1),Pe.normalize(),Pn.crossVectors(n,Pe),Pn.lengthSq()===0&&(Math.abs(n.z)===1?Pe.x+=1e-4:Pe.z+=1e-4,Pe.normalize(),Pn.crossVectors(n,Pe)),Pn.normalize(),Gs.crossVectors(Pe,Pn),s[0]=Pn.x,s[4]=Gs.x,s[8]=Pe.x,s[1]=Pn.y,s[5]=Gs.y,s[9]=Pe.y,s[2]=Pn.z,s[6]=Gs.z,s[10]=Pe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],p=n[9],m=n[13],g=n[2],y=n[6],f=n[10],u=n[14],E=n[3],S=n[7],w=n[11],U=n[15],R=s[0],T=s[4],C=s[8],b=s[12],_=s[1],A=s[5],H=s[9],F=s[13],V=s[2],Y=s[6],G=s[10],tt=s[14],D=s[3],j=s[7],et=s[11],rt=s[15];return r[0]=a*R+o*_+l*V+c*D,r[4]=a*T+o*A+l*Y+c*j,r[8]=a*C+o*H+l*G+c*et,r[12]=a*b+o*F+l*tt+c*rt,r[1]=h*R+d*_+p*V+m*D,r[5]=h*T+d*A+p*Y+m*j,r[9]=h*C+d*H+p*G+m*et,r[13]=h*b+d*F+p*tt+m*rt,r[2]=g*R+y*_+f*V+u*D,r[6]=g*T+y*A+f*Y+u*j,r[10]=g*C+y*H+f*G+u*et,r[14]=g*b+y*F+f*tt+u*rt,r[3]=E*R+S*_+w*V+U*D,r[7]=E*T+S*A+w*Y+U*j,r[11]=E*C+S*H+w*G+U*et,r[15]=E*b+S*F+w*tt+U*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],p=t[10],m=t[14],g=t[3],y=t[7],f=t[11],u=t[15];return g*(+r*l*d-s*c*d-r*o*p+n*c*p+s*o*m-n*l*m)+y*(+e*l*m-e*c*p+r*a*p-s*a*m+s*c*h-r*l*h)+f*(+e*c*d-e*o*m-r*a*d+n*a*m+r*o*h-n*c*h)+u*(-s*o*h-e*l*d+e*o*p+s*a*d-n*a*p+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],p=t[10],m=t[11],g=t[12],y=t[13],f=t[14],u=t[15],E=d*f*c-y*p*c+y*l*m-o*f*m-d*l*u+o*p*u,S=g*p*c-h*f*c-g*l*m+a*f*m+h*l*u-a*p*u,w=h*y*c-g*d*c+g*o*m-a*y*m-h*o*u+a*d*u,U=g*d*l-h*y*l-g*o*p+a*y*p+h*o*f-a*d*f,R=e*E+n*S+s*w+r*U;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/R;return t[0]=E*T,t[1]=(y*p*r-d*f*r-y*s*m+n*f*m+d*s*u-n*p*u)*T,t[2]=(o*f*r-y*l*r+y*s*c-n*f*c-o*s*u+n*l*u)*T,t[3]=(d*l*r-o*p*r-d*s*c+n*p*c+o*s*m-n*l*m)*T,t[4]=S*T,t[5]=(h*f*r-g*p*r+g*s*m-e*f*m-h*s*u+e*p*u)*T,t[6]=(g*l*r-a*f*r-g*s*c+e*f*c+a*s*u-e*l*u)*T,t[7]=(a*p*r-h*l*r+h*s*c-e*p*c-a*s*m+e*l*m)*T,t[8]=w*T,t[9]=(g*d*r-h*y*r-g*n*m+e*y*m+h*n*u-e*d*u)*T,t[10]=(a*y*r-g*o*r+g*n*c-e*y*c-a*n*u+e*o*u)*T,t[11]=(h*o*r-a*d*r-h*n*c+e*d*c+a*n*m-e*o*m)*T,t[12]=U*T,t[13]=(h*y*s-g*d*s+g*n*p-e*y*p-h*n*f+e*d*f)*T,t[14]=(g*o*s-a*y*s-g*n*l+e*y*l+a*n*f-e*o*f)*T,t[15]=(a*d*s-h*o*s+h*n*l-e*d*l-a*n*p+e*o*p)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,p=r*c,m=r*h,g=r*d,y=a*h,f=a*d,u=o*d,E=l*c,S=l*h,w=l*d,U=n.x,R=n.y,T=n.z;return s[0]=(1-(y+u))*U,s[1]=(m+w)*U,s[2]=(g-S)*U,s[3]=0,s[4]=(m-w)*R,s[5]=(1-(p+u))*R,s[6]=(f+E)*R,s[7]=0,s[8]=(g+S)*T,s[9]=(f-E)*T,s[10]=(1-(p+y))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=vi.set(s[0],s[1],s[2]).length(),a=vi.set(s[4],s[5],s[6]).length(),o=vi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],je.copy(this);let c=1/r,h=1/a,d=1/o;return je.elements[0]*=c,je.elements[1]*=c,je.elements[2]*=c,je.elements[4]*=h,je.elements[5]*=h,je.elements[6]*=h,je.elements[8]*=d,je.elements[9]*=d,je.elements[10]*=d,e.setFromRotationMatrix(je),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=vn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),m,g;if(o===vn)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===pr)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=vn){let l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(a-r),p=(e+t)*c,m=(n+s)*h,g,y;if(o===vn)g=(a+r)*d,y=-2*d;else if(o===pr)g=r*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},vi=new O,je=new oe,Yd=new O(0,0,0),jd=new O(1,1,1),Pn=new O,Gs=new O,Pe=new O,Ec=new oe,Ac=new zn,sn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-we(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(we(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-we(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(we(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ec.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ec,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ac.setFromEuler(this),this.setFromQuaternion(Ac,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var _s=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jd=0,Tc=new O,_i=new zn,dn=new oe,Ws=new O,os=new O,Zd=new O,Kd=new zn,Cc=new O(1,0,0),Rc=new O(0,1,0),Ic=new O(0,0,1),Pc={type:"added"},$d={type:"removed"},xi={type:"childadded",child:null},ca={type:"childremoved",child:null},Ne=class i extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new sn,n=new zn,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new Dt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _i.setFromAxisAngle(t,e),this.quaternion.multiply(_i),this}rotateOnWorldAxis(t,e){return _i.setFromAxisAngle(t,e),this.quaternion.premultiply(_i),this}rotateX(t){return this.rotateOnAxis(Cc,t)}rotateY(t){return this.rotateOnAxis(Rc,t)}rotateZ(t){return this.rotateOnAxis(Ic,t)}translateOnAxis(t,e){return Tc.copy(t).applyQuaternion(this.quaternion),this.position.add(Tc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cc,t)}translateY(t){return this.translateOnAxis(Rc,t)}translateZ(t){return this.translateOnAxis(Ic,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(dn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ws.copy(t):Ws.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dn.lookAt(os,Ws,this.up):dn.lookAt(Ws,os,this.up),this.quaternion.setFromRotationMatrix(dn),s&&(dn.extractRotation(s.matrixWorld),_i.setFromRotationMatrix(dn),this.quaternion.premultiply(_i.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pc),xi.child=t,this.dispatchEvent(xi),xi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($d),ca.child=t,this.dispatchEvent(ca),ca.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(dn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pc),xi.child=t,this.dispatchEvent(xi),xi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,t,Zd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,Kd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),p=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ne.DEFAULT_UP=new O(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Je=new O,pn=new O,ha=new O,fn=new O,bi=new O,wi=new O,Lc=new O,ua=new O,da=new O,pa=new O,fa=new $t,ma=new $t,ga=new $t,ti=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Je.subVectors(t,e),s.cross(Je);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Je.subVectors(s,e),pn.subVectors(n,e),ha.subVectors(t,e);let a=Je.dot(Je),o=Je.dot(pn),l=Je.dot(ha),c=pn.dot(pn),h=pn.dot(ha),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let p=1/d,m=(c*l-o*h)*p,g=(a*h-o*l)*p;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fn)===null?!1:fn.x>=0&&fn.y>=0&&fn.x+fn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fn.x),l.addScaledVector(a,fn.y),l.addScaledVector(o,fn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return fa.setScalar(0),ma.setScalar(0),ga.setScalar(0),fa.fromBufferAttribute(t,e),ma.fromBufferAttribute(t,n),ga.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(fa,r.x),a.addScaledVector(ma,r.y),a.addScaledVector(ga,r.z),a}static isFrontFacing(t,e,n,s){return Je.subVectors(n,e),pn.subVectors(t,e),Je.cross(pn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Je.subVectors(this.c,this.b),pn.subVectors(this.a,this.b),Je.cross(pn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;bi.subVectors(s,n),wi.subVectors(r,n),ua.subVectors(t,n);let l=bi.dot(ua),c=wi.dot(ua);if(l<=0&&c<=0)return e.copy(n);da.subVectors(t,s);let h=bi.dot(da),d=wi.dot(da);if(h>=0&&d<=h)return e.copy(s);let p=l*d-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(bi,a);pa.subVectors(t,r);let m=bi.dot(pa),g=wi.dot(pa);if(g>=0&&m<=g)return e.copy(r);let y=m*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(wi,o);let f=h*g-m*d;if(f<=0&&d-h>=0&&m-g>=0)return Lc.subVectors(r,s),o=(d-h)/(d-h+(m-g)),e.copy(s).addScaledVector(Lc,o);let u=1/(f+y+p);return a=y*u,o=p*u,e.copy(n).addScaledVector(bi,a).addScaledVector(wi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Lh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ln={h:0,s:0,l:0},Xs={h:0,s:0,l:0};function ya(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ht=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Wt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Wt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Wt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Wt.workingColorSpace){if(t=tl(t,1),e=we(e,0,1),n=we(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ya(a,r,t+1/3),this.g=ya(a,r,t),this.b=ya(a,r,t-1/3)}return Wt.toWorkingColorSpace(this,s),this}setStyle(t,e=Be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let n=Lh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xn(t.r),this.g=xn(t.g),this.b=xn(t.b),this}copyLinearToSRGB(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return Wt.fromWorkingColorSpace(ve.copy(this),t),Math.round(we(ve.r*255,0,255))*65536+Math.round(we(ve.g*255,0,255))*256+Math.round(we(ve.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Wt.workingColorSpace){Wt.fromWorkingColorSpace(ve.copy(this),e);let n=ve.r,s=ve.g,r=ve.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Wt.workingColorSpace){return Wt.fromWorkingColorSpace(ve.copy(this),e),t.r=ve.r,t.g=ve.g,t.b=ve.b,t}getStyle(t=Be){Wt.fromWorkingColorSpace(ve.copy(this),t);let e=ve.r,n=ve.g,s=ve.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ln),this.setHSL(Ln.h+t,Ln.s+e,Ln.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ln),t.getHSL(Xs);let n=ps(Ln.h,Xs.h,e),s=ps(Ln.s,Xs.s,e),r=ps(Ln.l,Xs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ve=new Ht;Ht.NAMES=Lh;var Qd=0,Vn=class extends Bn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Gi(),this.name="",this.blending=Un,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ra,this.blendDst=Ia,this.blendEquation=Qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=Li,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pi,this.stencilZFail=pi,this.stencilZPass=pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Un&&(n.blending=this.blending),this.side!==kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ra&&(n.blendSrc=this.blendSrc),this.blendDst!==Ia&&(n.blendDst=this.blendDst),this.blendEquation!==Qn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Li&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ki=class extends Vn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ue=new O,qs=new Xt,Me=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=mc,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qs.fromBufferAttribute(this,e),qs.applyMatrix3(t),this.setXY(e,qs.x,qs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix3(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix4(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyNormalMatrix(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.transformDirection(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ti(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ti(e,this.array)),e}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ti(e,this.array)),e}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ti(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ti(e,this.array)),e}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),s=xe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),s=xe(s,this.array),r=xe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==mc&&(t.usage=this.usage),t}};var yr=class extends Me{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var vr=class extends Me{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ze=class extends Me{constructor(t,e,n){super(new Float32Array(t),e,n)}},tp=0,ke=new oe,va=new Ne,Mi=new O,Le=new ri,ls=new ri,fe=new O,Ve=class i extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ph(t)?vr:yr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Dt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ke.makeRotationFromQuaternion(t),this.applyMatrix4(ke),this}rotateX(t){return ke.makeRotationX(t),this.applyMatrix4(ke),this}rotateY(t){return ke.makeRotationY(t),this.applyMatrix4(ke),this}rotateZ(t){return ke.makeRotationZ(t),this.applyMatrix4(ke),this}translate(t,e,n){return ke.makeTranslation(t,e,n),this.applyMatrix4(ke),this}scale(t,e,n){return ke.makeScale(t,e,n),this.applyMatrix4(ke),this}lookAt(t){return va.lookAt(t),va.updateMatrix(),this.applyMatrix4(va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mi).negate(),this.translate(Mi.x,Mi.y,Mi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ze(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Le.setFromBufferAttribute(r),this.morphTargetsRelative?(fe.addVectors(this.boundingBox.min,Le.min),this.boundingBox.expandByPoint(fe),fe.addVectors(this.boundingBox.max,Le.max),this.boundingBox.expandByPoint(fe)):(this.boundingBox.expandByPoint(Le.min),this.boundingBox.expandByPoint(Le.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Le.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ls.setFromBufferAttribute(o),this.morphTargetsRelative?(fe.addVectors(Le.min,ls.min),Le.expandByPoint(fe),fe.addVectors(Le.max,ls.max),Le.expandByPoint(fe)):(Le.expandByPoint(ls.min),Le.expandByPoint(ls.max))}Le.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)fe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(fe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)fe.fromBufferAttribute(o,c),l&&(Mi.fromBufferAttribute(t,c),fe.add(Mi)),s=Math.max(s,n.distanceToSquared(fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Me(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new O,l[C]=new O;let c=new O,h=new O,d=new O,p=new Xt,m=new Xt,g=new Xt,y=new O,f=new O;function u(C,b,_){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,_),p.fromBufferAttribute(r,C),m.fromBufferAttribute(r,b),g.fromBufferAttribute(r,_),h.sub(c),d.sub(c),m.sub(p),g.sub(p);let A=1/(m.x*g.y-g.x*m.y);isFinite(A)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(A),f.copy(d).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(A),o[C].add(y),o[b].add(y),o[_].add(y),l[C].add(f),l[b].add(f),l[_].add(f))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let C=0,b=E.length;C<b;++C){let _=E[C],A=_.start,H=_.count;for(let F=A,V=A+H;F<V;F+=3)u(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let S=new O,w=new O,U=new O,R=new O;function T(C){U.fromBufferAttribute(s,C),R.copy(U);let b=o[C];S.copy(b),S.sub(U.multiplyScalar(U.dot(b))).normalize(),w.crossVectors(R,b);let A=w.dot(l[C])<0?-1:1;a.setXYZW(C,S.x,S.y,S.z,A)}for(let C=0,b=E.length;C<b;++C){let _=E[C],A=_.start,H=_.count;for(let F=A,V=A+H;F<V;F+=3)T(t.getX(F+0)),T(t.getX(F+1)),T(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,d=new O;if(t)for(let p=0,m=t.count;p<m;p+=3){let g=t.getX(p+0),y=t.getX(p+1),f=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,f),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let p=0,m=e.count;p<m;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)fe.fromBufferAttribute(t,e),fe.normalize(),t.setXYZ(e,fe.x,fe.y,fe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,p=new c.constructor(l.length*h),m=0,g=0;for(let y=0,f=l.length;y<f;y++){o.isInterleavedBufferAttribute?m=l[y]*o.data.stride+o.offset:m=l[y]*h;for(let u=0;u<h;u++)p[g++]=c[m++]}return new Me(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let p=c[h],m=t(p,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,p=c.length;d<p;d++){let m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let p=0,m=d.length;p<m;p++)h.push(d[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dc=new oe,jn=new vs,Ys=new Fi,Nc=new O,js=new O,Js=new O,Zs=new O,_a=new O,Ks=new O,Oc=new O,$s=new O,Ce=class extends Ne{constructor(t=new Ve,e=new ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ks.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(_a.fromBufferAttribute(d,t),a?Ks.addScaledVector(_a,h):Ks.addScaledVector(_a.sub(e),h))}e.add(Ks)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ys.copy(n.boundingSphere),Ys.applyMatrix4(r),jn.copy(t.ray).recast(t.near),!(Ys.containsPoint(jn.origin)===!1&&(jn.intersectSphere(Ys,Nc)===null||jn.origin.distanceToSquared(Nc)>(t.far-t.near)**2))&&(Dc.copy(r).invert(),jn.copy(t.ray).applyMatrix4(Dc),!(n.boundingBox!==null&&jn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,jn)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,p=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=p.length;g<y;g++){let f=p[g],u=a[f.materialIndex],E=Math.max(f.start,m.start),S=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let w=E,U=S;w<U;w+=3){let R=o.getX(w),T=o.getX(w+1),C=o.getX(w+2);s=Qs(this,u,t,n,c,h,d,R,T,C),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),y=Math.min(o.count,m.start+m.count);for(let f=g,u=y;f<u;f+=3){let E=o.getX(f),S=o.getX(f+1),w=o.getX(f+2);s=Qs(this,a,t,n,c,h,d,E,S,w),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=p.length;g<y;g++){let f=p[g],u=a[f.materialIndex],E=Math.max(f.start,m.start),S=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let w=E,U=S;w<U;w+=3){let R=w,T=w+1,C=w+2;s=Qs(this,u,t,n,c,h,d,R,T,C),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let f=g,u=y;f<u;f+=3){let E=f,S=f+1,w=f+2;s=Qs(this,a,t,n,c,h,d,E,S,w),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function ep(i,t,e,n,s,r,a,o){let l;if(t.side===Re?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===kn,o),l===null)return null;$s.copy(o),$s.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo($s);return c<e.near||c>e.far?null:{distance:c,point:$s.clone(),object:i}}function Qs(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,js),i.getVertexPosition(l,Js),i.getVertexPosition(c,Zs);let h=ep(i,t,e,n,js,Js,Zs,Oc);if(h){let d=new O;ti.getBarycoord(Oc,js,Js,Zs,d),s&&(h.uv=ti.getInterpolatedAttribute(s,o,l,c,d,new Xt)),r&&(h.uv1=ti.getInterpolatedAttribute(r,o,l,c,d,new Xt)),a&&(h.normal=ti.getInterpolatedAttribute(a,o,l,c,d,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new O,materialIndex:0};ti.getNormal(js,Js,Zs,p.normal),h.face=p,h.barycoord=d}return h}var xs=class i extends Ve{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],p=0,m=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(h,3)),this.setAttribute("uv",new ze(d,2));function g(y,f,u,E,S,w,U,R,T,C,b){let _=w/T,A=U/C,H=w/2,F=U/2,V=R/2,Y=T+1,G=C+1,tt=0,D=0,j=new O;for(let et=0;et<G;et++){let rt=et*A-F;for(let At=0;At<Y;At++){let Ft=At*_-H;j[y]=Ft*E,j[f]=rt*S,j[u]=V,c.push(j.x,j.y,j.z),j[y]=0,j[f]=0,j[u]=R>0?1:-1,h.push(j.x,j.y,j.z),d.push(At/T),d.push(1-et/C),tt+=1}}for(let et=0;et<C;et++)for(let rt=0;rt<T;rt++){let At=p+rt+Y*et,Ft=p+rt+Y*(et+1),X=p+(rt+1)+Y*(et+1),nt=p+(rt+1)+Y*et;l.push(At,Ft,nt),l.push(Ft,X,nt),D+=6}o.addGroup(m,D,b),m+=D,p+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Bi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function be(i){let t={};for(let e=0;e<i.length;e++){let n=Bi(i[e]);for(let s in n)t[s]=n[s]}return t}function np(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Dh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Wt.workingColorSpace}var ip={clone:Bi,merge:be},sp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends Vn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sp,this.fragmentShader=rp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bi(t.uniforms),this.uniformsGroups=np(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},_r=class extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=vn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Dn=new O,Uc=new Xt,Fc=new Xt,_e=class extends _r{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ys*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ds*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ys*2*Math.atan(Math.tan(ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Dn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Dn.x,Dn.y).multiplyScalar(-t/Dn.z),Dn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Dn.x,Dn.y).multiplyScalar(-t/Dn.z)}getViewSize(t,e){return this.getViewBounds(t,Uc,Fc),e.subVectors(Fc,Uc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ds*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Si=-90,Ei=1,_o=class extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _e(Si,Ei,t,e);s.layers=this.layers,this.add(s);let r=new _e(Si,Ei,t,e);r.layers=this.layers,this.add(r);let a=new _e(Si,Ei,t,e);a.layers=this.layers,this.add(a);let o=new _e(Si,Ei,t,e);o.layers=this.layers,this.add(o);let l=new _e(Si,Ei,t,e);l.layers=this.layers,this.add(l);let c=new _e(Si,Ei,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,p,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},xr=class extends De{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Di,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xo=class extends wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new xr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:nn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new xs(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:Bi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Re,blending:On});r.uniforms.tEquirect.value=e;let a=new Ce(s,r),o=e.minFilter;return e.minFilter===ii&&(e.minFilter=nn),new _o(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},xa=new O,ap=new O,op=new Dt,gn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=xa.subVectors(n,e).cross(ap.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(xa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||op.getNormalMatrix(t),s=this.coplanarPoint(xa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Jn=new Fi,tr=new O,bs=class{constructor(t=new gn,e=new gn,n=new gn,s=new gn,r=new gn,a=new gn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],p=s[7],m=s[8],g=s[9],y=s[10],f=s[11],u=s[12],E=s[13],S=s[14],w=s[15];if(n[0].setComponents(l-r,p-c,f-m,w-u).normalize(),n[1].setComponents(l+r,p+c,f+m,w+u).normalize(),n[2].setComponents(l+a,p+h,f+g,w+E).normalize(),n[3].setComponents(l-a,p-h,f-g,w-E).normalize(),n[4].setComponents(l-o,p-d,f-y,w-S).normalize(),e===vn)n[5].setComponents(l+o,p+d,f+y,w+S).normalize();else if(e===pr)n[5].setComponents(o,d,y,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Jn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Jn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Jn)}intersectsSprite(t){return Jn.center.set(0,0,0),Jn.radius=.7071067811865476,Jn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Jn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(tr.x=s.normal.x>0?t.max.x:t.min.x,tr.y=s.normal.y>0?t.max.y:t.min.y,tr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(tr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Nh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function lp(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((m,g)=>m.start-g.start);let p=0;for(let m=1;m<d.length;m++){let g=d[p],y=d[m];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++p,d[p]=y)}d.length=p+1;for(let m=0,g=d.length;m<g;m++){let y=d[m];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var br=class i extends Ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,p=e/l,m=[],g=[],y=[],f=[];for(let u=0;u<h;u++){let E=u*p-a;for(let S=0;S<c;S++){let w=S*d-r;g.push(w,-E,0),y.push(0,0,1),f.push(S/o),f.push(1-u/l)}}for(let u=0;u<l;u++)for(let E=0;E<o;E++){let S=E+c*u,w=E+c*(u+1),U=E+1+c*(u+1),R=E+1+c*u;m.push(S,w,R),m.push(w,U,R)}this.setIndex(m),this.setAttribute("position",new ze(g,3)),this.setAttribute("normal",new ze(y,3)),this.setAttribute("uv",new ze(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},cp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,up=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,gp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,vp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_p=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,wp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Mp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Lp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Dp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Np=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Op=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Up=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bp="gl_FragColor = linearToOutputTexel( gl_FragColor );",zp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Gp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Wp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,qp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Kp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,ef=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,nf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,af=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,of=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,cf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,hf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,uf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,df=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ff=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,_f=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ef=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Af=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Cf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Rf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,If=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Df=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Of=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ff=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Bf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,qf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Yf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,jf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Jf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zf=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Kf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$f=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Qf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,em=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,im=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,sm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,lm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,gm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ym=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,vm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Mm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Sm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Em=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Am=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Cm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Im=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Pm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Nm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Om=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Um=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,km=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Vm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Hm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ut={alphahash_fragment:cp,alphahash_pars_fragment:hp,alphamap_fragment:up,alphamap_pars_fragment:dp,alphatest_fragment:pp,alphatest_pars_fragment:fp,aomap_fragment:mp,aomap_pars_fragment:gp,batching_pars_vertex:yp,batching_vertex:vp,begin_vertex:_p,beginnormal_vertex:xp,bsdfs:bp,iridescence_fragment:wp,bumpmap_pars_fragment:Mp,clipping_planes_fragment:Sp,clipping_planes_pars_fragment:Ep,clipping_planes_pars_vertex:Ap,clipping_planes_vertex:Tp,color_fragment:Cp,color_pars_fragment:Rp,color_pars_vertex:Ip,color_vertex:Pp,common:Lp,cube_uv_reflection_fragment:Dp,defaultnormal_vertex:Np,displacementmap_pars_vertex:Op,displacementmap_vertex:Up,emissivemap_fragment:Fp,emissivemap_pars_fragment:kp,colorspace_fragment:Bp,colorspace_pars_fragment:zp,envmap_fragment:Vp,envmap_common_pars_fragment:Hp,envmap_pars_fragment:Gp,envmap_pars_vertex:Wp,envmap_physical_pars_fragment:ef,envmap_vertex:Xp,fog_vertex:qp,fog_pars_vertex:Yp,fog_fragment:jp,fog_pars_fragment:Jp,gradientmap_pars_fragment:Zp,lightmap_pars_fragment:Kp,lights_lambert_fragment:$p,lights_lambert_pars_fragment:Qp,lights_pars_begin:tf,lights_toon_fragment:nf,lights_toon_pars_fragment:sf,lights_phong_fragment:rf,lights_phong_pars_fragment:af,lights_physical_fragment:of,lights_physical_pars_fragment:lf,lights_fragment_begin:cf,lights_fragment_maps:hf,lights_fragment_end:uf,logdepthbuf_fragment:df,logdepthbuf_pars_fragment:pf,logdepthbuf_pars_vertex:ff,logdepthbuf_vertex:mf,map_fragment:gf,map_pars_fragment:yf,map_particle_fragment:vf,map_particle_pars_fragment:_f,metalnessmap_fragment:xf,metalnessmap_pars_fragment:bf,morphinstance_vertex:wf,morphcolor_vertex:Mf,morphnormal_vertex:Sf,morphtarget_pars_vertex:Ef,morphtarget_vertex:Af,normal_fragment_begin:Tf,normal_fragment_maps:Cf,normal_pars_fragment:Rf,normal_pars_vertex:If,normal_vertex:Pf,normalmap_pars_fragment:Lf,clearcoat_normal_fragment_begin:Df,clearcoat_normal_fragment_maps:Nf,clearcoat_pars_fragment:Of,iridescence_pars_fragment:Uf,opaque_fragment:Ff,packing:kf,premultiplied_alpha_fragment:Bf,project_vertex:zf,dithering_fragment:Vf,dithering_pars_fragment:Hf,roughnessmap_fragment:Gf,roughnessmap_pars_fragment:Wf,shadowmap_pars_fragment:Xf,shadowmap_pars_vertex:qf,shadowmap_vertex:Yf,shadowmask_pars_fragment:jf,skinbase_vertex:Jf,skinning_pars_vertex:Zf,skinning_vertex:Kf,skinnormal_vertex:$f,specularmap_fragment:Qf,specularmap_pars_fragment:tm,tonemapping_fragment:em,tonemapping_pars_fragment:nm,transmission_fragment:im,transmission_pars_fragment:sm,uv_pars_fragment:rm,uv_pars_vertex:am,uv_vertex:om,worldpos_vertex:lm,background_vert:cm,background_frag:hm,backgroundCube_vert:um,backgroundCube_frag:dm,cube_vert:pm,cube_frag:fm,depth_vert:mm,depth_frag:gm,distanceRGBA_vert:ym,distanceRGBA_frag:vm,equirect_vert:_m,equirect_frag:xm,linedashed_vert:bm,linedashed_frag:wm,meshbasic_vert:Mm,meshbasic_frag:Sm,meshlambert_vert:Em,meshlambert_frag:Am,meshmatcap_vert:Tm,meshmatcap_frag:Cm,meshnormal_vert:Rm,meshnormal_frag:Im,meshphong_vert:Pm,meshphong_frag:Lm,meshphysical_vert:Dm,meshphysical_frag:Nm,meshtoon_vert:Om,meshtoon_frag:Um,points_vert:Fm,points_frag:km,shadow_vert:Bm,shadow_frag:zm,sprite_vert:Vm,sprite_frag:Hm},at={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Dt}},envmap:{envMap:{value:null},envMapRotation:{value:new Dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Dt},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0},uvTransform:{value:new Dt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}}},en={basic:{uniforms:be([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Ut.meshbasic_vert,fragmentShader:Ut.meshbasic_frag},lambert:{uniforms:be([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Ut.meshlambert_vert,fragmentShader:Ut.meshlambert_frag},phong:{uniforms:be([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:Ut.meshphong_vert,fragmentShader:Ut.meshphong_frag},standard:{uniforms:be([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag},toon:{uniforms:be([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Ut.meshtoon_vert,fragmentShader:Ut.meshtoon_frag},matcap:{uniforms:be([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Ut.meshmatcap_vert,fragmentShader:Ut.meshmatcap_frag},points:{uniforms:be([at.points,at.fog]),vertexShader:Ut.points_vert,fragmentShader:Ut.points_frag},dashed:{uniforms:be([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ut.linedashed_vert,fragmentShader:Ut.linedashed_frag},depth:{uniforms:be([at.common,at.displacementmap]),vertexShader:Ut.depth_vert,fragmentShader:Ut.depth_frag},normal:{uniforms:be([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Ut.meshnormal_vert,fragmentShader:Ut.meshnormal_frag},sprite:{uniforms:be([at.sprite,at.fog]),vertexShader:Ut.sprite_vert,fragmentShader:Ut.sprite_frag},background:{uniforms:{uvTransform:{value:new Dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ut.background_vert,fragmentShader:Ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Dt}},vertexShader:Ut.backgroundCube_vert,fragmentShader:Ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ut.cube_vert,fragmentShader:Ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ut.equirect_vert,fragmentShader:Ut.equirect_frag},distanceRGBA:{uniforms:be([at.common,at.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ut.distanceRGBA_vert,fragmentShader:Ut.distanceRGBA_frag},shadow:{uniforms:be([at.lights,at.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:Ut.shadow_vert,fragmentShader:Ut.shadow_frag}};en.physical={uniforms:be([en.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Dt},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Dt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Dt},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Dt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Dt},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Dt}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag};var er={r:0,b:0,g:0},Zn=new sn,Gm=new oe;function Wm(i,t,e,n,s,r,a){let o=new Ht(0),l=r===!0?0:1,c,h,d=null,p=0,m=null;function g(E){let S=E.isScene===!0?E.background:null;return S&&S.isTexture&&(S=(E.backgroundBlurriness>0?e:t).get(S)),S}function y(E){let S=!1,w=g(E);w===null?u(o,l):w&&w.isColor&&(u(w,1),S=!0);let U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,a):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(E,S){let w=g(S);w&&(w.isCubeTexture||w.mapping===Nr)?(h===void 0&&(h=new Ce(new xs(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Bi(en.backgroundCube.uniforms),vertexShader:en.backgroundCube.vertexShader,fragmentShader:en.backgroundCube.fragmentShader,side:Re,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,R,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Zn.copy(S.backgroundRotation),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Gm.makeRotationFromEuler(Zn)),h.material.toneMapped=Wt.getTransfer(w.colorSpace)!==Kt,(d!==w||p!==w.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=w,p=w.version,m=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Ce(new br(2,2),new rn({name:"BackgroundMaterial",uniforms:Bi(en.background.uniforms),vertexShader:en.background.vertexShader,fragmentShader:en.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Wt.getTransfer(w.colorSpace)!==Kt,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||p!==w.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,d=w,p=w.version,m=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function u(E,S){E.getRGB(er,Dh(i)),n.buffers.color.setClear(er.r,er.g,er.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(E,S=1){o.set(E),l=S,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,u(o,l)},render:y,addToRenderList:f}}function Xm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(_,A,H,F,V){let Y=!1,G=d(F,H,A);r!==G&&(r=G,c(r.object)),Y=m(_,F,H,V),Y&&g(_,F,H,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,w(_,A,H,F),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function d(_,A,H){let F=H.wireframe===!0,V=n[_.id];V===void 0&&(V={},n[_.id]=V);let Y=V[A.id];Y===void 0&&(Y={},V[A.id]=Y);let G=Y[F];return G===void 0&&(G=p(l()),Y[F]=G),G}function p(_){let A=[],H=[],F=[];for(let V=0;V<e;V++)A[V]=0,H[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:H,attributeDivisors:F,object:_,attributes:{},index:null}}function m(_,A,H,F){let V=r.attributes,Y=A.attributes,G=0,tt=H.getAttributes();for(let D in tt)if(tt[D].location>=0){let et=V[D],rt=Y[D];if(rt===void 0&&(D==="instanceMatrix"&&_.instanceMatrix&&(rt=_.instanceMatrix),D==="instanceColor"&&_.instanceColor&&(rt=_.instanceColor)),et===void 0||et.attribute!==rt||rt&&et.data!==rt.data)return!0;G++}return r.attributesNum!==G||r.index!==F}function g(_,A,H,F){let V={},Y=A.attributes,G=0,tt=H.getAttributes();for(let D in tt)if(tt[D].location>=0){let et=Y[D];et===void 0&&(D==="instanceMatrix"&&_.instanceMatrix&&(et=_.instanceMatrix),D==="instanceColor"&&_.instanceColor&&(et=_.instanceColor));let rt={};rt.attribute=et,et&&et.data&&(rt.data=et.data),V[D]=rt,G++}r.attributes=V,r.attributesNum=G,r.index=F}function y(){let _=r.newAttributes;for(let A=0,H=_.length;A<H;A++)_[A]=0}function f(_){u(_,0)}function u(_,A){let H=r.newAttributes,F=r.enabledAttributes,V=r.attributeDivisors;H[_]=1,F[_]===0&&(i.enableVertexAttribArray(_),F[_]=1),V[_]!==A&&(i.vertexAttribDivisor(_,A),V[_]=A)}function E(){let _=r.newAttributes,A=r.enabledAttributes;for(let H=0,F=A.length;H<F;H++)A[H]!==_[H]&&(i.disableVertexAttribArray(H),A[H]=0)}function S(_,A,H,F,V,Y,G){G===!0?i.vertexAttribIPointer(_,A,H,V,Y):i.vertexAttribPointer(_,A,H,F,V,Y)}function w(_,A,H,F){y();let V=F.attributes,Y=H.getAttributes(),G=A.defaultAttributeValues;for(let tt in Y){let D=Y[tt];if(D.location>=0){let j=V[tt];if(j===void 0&&(tt==="instanceMatrix"&&_.instanceMatrix&&(j=_.instanceMatrix),tt==="instanceColor"&&_.instanceColor&&(j=_.instanceColor)),j!==void 0){let et=j.normalized,rt=j.itemSize,At=t.get(j);if(At===void 0)continue;let Ft=At.buffer,X=At.type,nt=At.bytesPerElement,yt=X===i.INT||X===i.UNSIGNED_INT||j.gpuType===jo;if(j.isInterleavedBufferAttribute){let ot=j.data,Q=ot.stride,pt=j.offset;if(ot.isInstancedInterleavedBuffer){for(let Mt=0;Mt<D.locationSize;Mt++)u(D.location+Mt,ot.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Mt=0;Mt<D.locationSize;Mt++)f(D.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,Ft);for(let Mt=0;Mt<D.locationSize;Mt++)S(D.location+Mt,rt/D.locationSize,X,et,Q*nt,(pt+rt/D.locationSize*Mt)*nt,yt)}else{if(j.isInstancedBufferAttribute){for(let ot=0;ot<D.locationSize;ot++)u(D.location+ot,j.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ot=0;ot<D.locationSize;ot++)f(D.location+ot);i.bindBuffer(i.ARRAY_BUFFER,Ft);for(let ot=0;ot<D.locationSize;ot++)S(D.location+ot,rt/D.locationSize,X,et,rt*nt,rt/D.locationSize*ot*nt,yt)}}else if(G!==void 0){let et=G[tt];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(D.location,et);break;case 3:i.vertexAttrib3fv(D.location,et);break;case 4:i.vertexAttrib4fv(D.location,et);break;default:i.vertexAttrib1fv(D.location,et)}}}}E()}function U(){C();for(let _ in n){let A=n[_];for(let H in A){let F=A[H];for(let V in F)h(F[V].object),delete F[V];delete A[H]}delete n[_]}}function R(_){if(n[_.id]===void 0)return;let A=n[_.id];for(let H in A){let F=A[H];for(let V in F)h(F[V].object),delete F[V];delete A[H]}delete n[_.id]}function T(_){for(let A in n){let H=n[A];if(H[_.id]===void 0)continue;let F=H[_.id];for(let V in F)h(F[V].object),delete F[V];delete H[_.id]}}function C(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:b,dispose:U,releaseStatesOfGeometry:R,releaseStatesOfProgram:T,initAttributes:y,enableAttribute:f,disableUnusedAttributes:E}}function qm(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let m=0;for(let g=0;g<d;g++)m+=h[g];e.update(m,n,1)}function l(c,h,d,p){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)a(c[g],h[g],p[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,d);let g=0;for(let y=0;y<d;y++)g+=h[y]*p[y];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ym(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==Ke&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let C=T===Ms&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==bn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==yn&&!C)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:f,maxAttributes:u,maxVertexUniforms:E,maxVaryings:S,maxFragmentUniforms:w,vertexTextures:U,maxSamples:R}}function jm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new gn,o=new Dt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let m=d.length!==0||p||n!==0||s;return s=p,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=h(d,p,0)},this.setState=function(d,p,m){let g=d.clippingPlanes,y=d.clipIntersection,f=d.clipShadows,u=i.get(d);if(!s||g===null||g.length===0||r&&!f)r?h(null):c();else{let E=r?0:n,S=E*4,w=u.clippingState||null;l.value=w,w=h(g,p,S,m);for(let U=0;U!==S;++U)w[U]=e[U];u.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,p,m,g){let y=d!==null?d.length:0,f=null;if(y!==0){if(f=l.value,g!==!0||f===null){let u=m+y*4,E=p.matrixWorldInverse;o.getNormalMatrix(E),(f===null||f.length<u)&&(f=new Float32Array(u));for(let S=0,w=m;S!==y;++S,w+=4)a.copy(d[S]).applyMatrix4(E,o),a.normal.toArray(f,w),f[w+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,f}}function Jm(i){let t=new WeakMap;function e(a,o){return o===ka?a.mapping=Di:o===Ba&&(a.mapping=Ni),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===ka||o===Ba)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new xo(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var bo=class extends _r{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ci=4,kc=[.125,.215,.35,.446,.526,.582],ei=20,ba=new bo,Bc=new Ht,wa=null,Ma=0,Sa=0,Ea=!1,$n=(1+Math.sqrt(5))/2,Ai=1/$n,zc=[new O(-$n,Ai,0),new O($n,Ai,0),new O(-Ai,0,$n),new O(Ai,0,$n),new O(0,$n,-Ai),new O(0,$n,Ai),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],wr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){wa=this._renderer.getRenderTarget(),Ma=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel(),Ea=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(wa,Ma,Sa),this._renderer.xr.enabled=Ea,t.scissorTest=!1,nr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Di||t.mapping===Ni?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),wa=this._renderer.getRenderTarget(),Ma=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel(),Ea=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:Ms,format:Ke,colorSpace:Hi,depthBuffer:!1},s=Vc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zm(r)),this._blurMaterial=Km(r,t,e)}return s}_compileMaterial(t){let e=new Ce(this._lodPlanes[0],t);this._renderer.compile(e,ba)}_sceneToCubeUV(t,e,n,s){let o=new _e(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(Bc),h.toneMapping=Fn,h.autoClear=!1;let m=new ki({name:"PMREM.Background",side:Re,depthWrite:!1,depthTest:!1}),g=new Ce(new xs,m),y=!1,f=t.background;f?f.isColor&&(m.color.copy(f),t.background=null,y=!0):(m.color.copy(Bc),y=!0);for(let u=0;u<6;u++){let E=u%3;E===0?(o.up.set(0,l[u],0),o.lookAt(c[u],0,0)):E===1?(o.up.set(0,0,l[u]),o.lookAt(0,c[u],0)):(o.up.set(0,l[u],0),o.lookAt(0,0,c[u]));let S=this._cubeSize;nr(s,E*S,u>2?S:0,S,S),h.setRenderTarget(s),y&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=p,h.autoClear=d,t.background=f}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Di||t.mapping===Ni;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ce(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;nr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,ba)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=zc[(s-r-1)%zc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Ce(this._lodPlanes[s],c),p=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ei-1),y=r/g,f=isFinite(r)?1+Math.floor(h*y):ei;f>ei&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${ei}`);let u=[],E=0;for(let T=0;T<ei;++T){let C=T/y,b=Math.exp(-C*C/2);u.push(b),T===0?E+=b:T<f&&(E+=2*b)}for(let T=0;T<u.length;T++)u[T]=u[T]/E;p.envMap.value=t.texture,p.samples.value=f,p.weights.value=u,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:S}=this;p.dTheta.value=g,p.mipInt.value=S-n;let w=this._sizeLods[s],U=3*w*(s>S-Ci?s-S+Ci:0),R=4*(this._cubeSize-w);nr(e,U,R,3*w,2*w),l.setRenderTarget(e),l.render(d,ba)}};function Zm(i){let t=[],e=[],n=[],s=i,r=i-Ci+1+kc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Ci?l=kc[a-i+Ci-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,d=1+c,p=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,g=6,y=3,f=2,u=1,E=new Float32Array(y*g*m),S=new Float32Array(f*g*m),w=new Float32Array(u*g*m);for(let R=0;R<m;R++){let T=R%3*2/3-1,C=R>2?0:-1,b=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];E.set(b,y*g*R),S.set(p,f*g*R);let _=[R,R,R,R,R,R];w.set(_,u*g*R)}let U=new Ve;U.setAttribute("position",new Me(E,y)),U.setAttribute("uv",new Me(S,f)),U.setAttribute("faceIndex",new Me(w,u)),t.push(U),s>Ci&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Vc(i,t,e){let n=new wn(i,t,e);return n.texture.mapping=Nr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function nr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Km(i,t,e){let n=new Float32Array(ei),s=new O(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:ei,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:On,depthTest:!1,depthWrite:!1})}function Hc(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:On,depthTest:!1,depthWrite:!1})}function Gc(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:On,depthTest:!1,depthWrite:!1})}function nl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function $m(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===ka||l===Ba,h=l===Di||l===Ni;if(c||h){let d=t.get(o),p=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new wr(i)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let m=o.image;return c&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new wr(i)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Qm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&hs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function tg(i,t,e,n){let s={},r=new WeakMap;function a(d){let p=d.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);for(let g in p.morphAttributes){let y=p.morphAttributes[g];for(let f=0,u=y.length;f<u;f++)t.remove(y[f])}p.removeEventListener("dispose",a),delete s[p.id];let m=r.get(p);m&&(t.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(d,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function l(d){let p=d.attributes;for(let g in p)t.update(p[g],i.ARRAY_BUFFER);let m=d.morphAttributes;for(let g in m){let y=m[g];for(let f=0,u=y.length;f<u;f++)t.update(y[f],i.ARRAY_BUFFER)}}function c(d){let p=[],m=d.index,g=d.attributes.position,y=0;if(m!==null){let E=m.array;y=m.version;for(let S=0,w=E.length;S<w;S+=3){let U=E[S+0],R=E[S+1],T=E[S+2];p.push(U,R,R,T,T,U)}}else if(g!==void 0){let E=g.array;y=g.version;for(let S=0,w=E.length/3-1;S<w;S+=3){let U=S+0,R=S+1,T=S+2;p.push(U,R,R,T,T,U)}}else return;let f=new(Ph(p)?vr:yr)(p,1);f.version=y;let u=r.get(d);u&&t.remove(u),r.set(d,f)}function h(d){let p=r.get(d);if(p){let m=d.index;m!==null&&p.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function eg(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,m){i.drawElements(n,m,r,p*a),e.update(m,n,1)}function c(p,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,p*a,g),e.update(m,n,g))}function h(p,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,g);let f=0;for(let u=0;u<g;u++)f+=m[u];e.update(f,n,1)}function d(p,m,g,y){if(g===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let u=0;u<p.length;u++)c(p[u]/a,m[u],y[u]);else{f.multiDrawElementsInstancedWEBGL(n,m,0,r,p,0,y,0,g);let u=0;for(let E=0;E<g;E++)u+=m[E]*y[E];e.update(u,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function ng(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ig(i,t,e){let n=new WeakMap,s=new $t;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==d){let b=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",b)};p!==void 0&&p.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],S=0;m===!0&&(S=1),g===!0&&(S=2),y===!0&&(S=3);let w=o.attributes.position.count*S,U=1;w>t.maxTextureSize&&(U=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let R=new Float32Array(w*U*4*d),T=new gr(R,w,U,d);T.type=yn,T.needsUpdate=!0;let C=S*4;for(let _=0;_<d;_++){let A=f[_],H=u[_],F=E[_],V=w*U*4*_;for(let Y=0;Y<A.count;Y++){let G=Y*C;m===!0&&(s.fromBufferAttribute(A,Y),R[V+G+0]=s.x,R[V+G+1]=s.y,R[V+G+2]=s.z,R[V+G+3]=0),g===!0&&(s.fromBufferAttribute(H,Y),R[V+G+4]=s.x,R[V+G+5]=s.y,R[V+G+6]=s.z,R[V+G+7]=0),y===!0&&(s.fromBufferAttribute(F,Y),R[V+G+8]=s.x,R[V+G+9]=s.y,R[V+G+10]=s.z,R[V+G+11]=F.itemSize===4?s.w:1)}}p={count:d,texture:T,size:new Xt(w,U)},n.set(o,p),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let y=0;y<c.length;y++)m+=c[y];let g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function sg(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Mr=class extends De{constructor(t,e,n,s,r,a,o,l,c,h=Ri){if(h!==Ri&&h!==Ui)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ri&&(n=si),n===void 0&&h===Ui&&(n=Oi),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:$e,this.minFilter=l!==void 0?l:$e,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Oh=new De,Wc=new Mr(1,1),Uh=new gr,Fh=new vo,kh=new xr,Xc=[],qc=[],Yc=new Float32Array(16),jc=new Float32Array(9),Jc=new Float32Array(4);function Wi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Xc[s];if(r===void 0&&(r=new Float32Array(s),Xc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function de(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function pe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ur(i,t){let e=qc[t];e===void 0&&(e=new Int32Array(t),qc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function rg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;i.uniform2fv(this.addr,t),pe(e,t)}}function og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(de(e,t))return;i.uniform3fv(this.addr,t),pe(e,t)}}function lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;i.uniform4fv(this.addr,t),pe(e,t)}}function cg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(de(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),pe(e,t)}else{if(de(e,n))return;Jc.set(n),i.uniformMatrix2fv(this.addr,!1,Jc),pe(e,n)}}function hg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(de(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),pe(e,t)}else{if(de(e,n))return;jc.set(n),i.uniformMatrix3fv(this.addr,!1,jc),pe(e,n)}}function ug(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(de(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),pe(e,t)}else{if(de(e,n))return;Yc.set(n),i.uniformMatrix4fv(this.addr,!1,Yc),pe(e,n)}}function dg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;i.uniform2iv(this.addr,t),pe(e,t)}}function fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(de(e,t))return;i.uniform3iv(this.addr,t),pe(e,t)}}function mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;i.uniform4iv(this.addr,t),pe(e,t)}}function gg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;i.uniform2uiv(this.addr,t),pe(e,t)}}function vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(de(e,t))return;i.uniform3uiv(this.addr,t),pe(e,t)}}function _g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;i.uniform4uiv(this.addr,t),pe(e,t)}}function xg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Wc.compareFunction=Ih,r=Wc):r=Oh,e.setTexture2D(t||r,s)}function bg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Fh,s)}function wg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||kh,s)}function Mg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Uh,s)}function Sg(i){switch(i){case 5126:return rg;case 35664:return ag;case 35665:return og;case 35666:return lg;case 35674:return cg;case 35675:return hg;case 35676:return ug;case 5124:case 35670:return dg;case 35667:case 35671:return pg;case 35668:case 35672:return fg;case 35669:case 35673:return mg;case 5125:return gg;case 36294:return yg;case 36295:return vg;case 36296:return _g;case 35678:case 36198:case 36298:case 36306:case 35682:return xg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return Mg}}function Eg(i,t){i.uniform1fv(this.addr,t)}function Ag(i,t){let e=Wi(t,this.size,2);i.uniform2fv(this.addr,e)}function Tg(i,t){let e=Wi(t,this.size,3);i.uniform3fv(this.addr,e)}function Cg(i,t){let e=Wi(t,this.size,4);i.uniform4fv(this.addr,e)}function Rg(i,t){let e=Wi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ig(i,t){let e=Wi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Pg(i,t){let e=Wi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Lg(i,t){i.uniform1iv(this.addr,t)}function Dg(i,t){i.uniform2iv(this.addr,t)}function Ng(i,t){i.uniform3iv(this.addr,t)}function Og(i,t){i.uniform4iv(this.addr,t)}function Ug(i,t){i.uniform1uiv(this.addr,t)}function Fg(i,t){i.uniform2uiv(this.addr,t)}function kg(i,t){i.uniform3uiv(this.addr,t)}function Bg(i,t){i.uniform4uiv(this.addr,t)}function zg(i,t,e){let n=this.cache,s=t.length,r=Ur(e,s);de(n,r)||(i.uniform1iv(this.addr,r),pe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Oh,r[a])}function Vg(i,t,e){let n=this.cache,s=t.length,r=Ur(e,s);de(n,r)||(i.uniform1iv(this.addr,r),pe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Fh,r[a])}function Hg(i,t,e){let n=this.cache,s=t.length,r=Ur(e,s);de(n,r)||(i.uniform1iv(this.addr,r),pe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||kh,r[a])}function Gg(i,t,e){let n=this.cache,s=t.length,r=Ur(e,s);de(n,r)||(i.uniform1iv(this.addr,r),pe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Uh,r[a])}function Wg(i){switch(i){case 5126:return Eg;case 35664:return Ag;case 35665:return Tg;case 35666:return Cg;case 35674:return Rg;case 35675:return Ig;case 35676:return Pg;case 5124:case 35670:return Lg;case 35667:case 35671:return Dg;case 35668:case 35672:return Ng;case 35669:case 35673:return Og;case 5125:return Ug;case 36294:return Fg;case 36295:return kg;case 36296:return Bg;case 35678:case 36198:case 36298:case 36306:case 35682:return zg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Gg}}var wo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Sg(e.type)}},Mo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wg(e.type)}},So=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Aa=/(\w+)(\])?(\[|\.)?/g;function Zc(i,t){i.seq.push(t),i.map[t.id]=t}function Xg(i,t,e){let n=i.name,s=n.length;for(Aa.lastIndex=0;;){let r=Aa.exec(n),a=Aa.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Zc(e,c===void 0?new wo(o,i,t):new Mo(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new So(o),Zc(e,d)),e=d}}}var Pi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Xg(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Kc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var qg=37297,Yg=0;function jg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var $c=new Dt;function Jg(i){Wt._getMatrix($c,Wt.workingColorSpace,i);let t=`mat3( ${$c.elements.map(e=>e.toFixed(4))} )`;switch(Wt.getTransfer(i)){case Or:return[t,"LinearTransferOETF"];case Kt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Qc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+jg(i.getShaderSource(t),a)}else return s}function Zg(i,t){let e=Jg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Kg(i,t){let e;switch(t){case ad:e="Linear";break;case od:e="Reinhard";break;case ld:e="Cineon";break;case cd:e="ACESFilmic";break;case ud:e="AgX";break;case dd:e="Neutral";break;case hd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ir=new O;function $g(){Wt.getLuminanceCoefficients(ir);let i=ir.x.toFixed(4),t=ir.y.toFixed(4),e=ir.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(us).join(`
`)}function t0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function e0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function us(i){return i!==""}function th(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function eh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var n0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eo(i){return i.replace(n0,s0)}var i0=new Map;function s0(i,t){let e=Ut[t];if(e===void 0){let n=i0.get(t);if(n!==void 0)e=Ut[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Eo(e)}var r0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nh(i){return i.replace(r0,a0)}function a0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ih(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function o0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===gh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Bu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===mn&&(t="SHADOWMAP_TYPE_VSM"),t}function l0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Di:case Ni:t="ENVMAP_TYPE_CUBE";break;case Nr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function c0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ni:t="ENVMAP_MODE_REFRACTION";break}return t}function h0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case yh:t="ENVMAP_BLENDING_MULTIPLY";break;case sd:t="ENVMAP_BLENDING_MIX";break;case rd:t="ENVMAP_BLENDING_ADD";break}return t}function u0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function d0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=o0(e),c=l0(e),h=c0(e),d=h0(e),p=u0(e),m=Qg(e),g=t0(r),y=s.createProgram(),f,u,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(us).join(`
`),f.length>0&&(f+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(us).join(`
`),u.length>0&&(u+=`
`)):(f=[ih(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(us).join(`
`),u=[ih(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fn?"#define TONE_MAPPING":"",e.toneMapping!==Fn?Ut.tonemapping_pars_fragment:"",e.toneMapping!==Fn?Kg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ut.colorspace_pars_fragment,Zg("linearToOutputTexel",e.outputColorSpace),$g(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(us).join(`
`)),a=Eo(a),a=th(a,e),a=eh(a,e),o=Eo(o),o=th(o,e),o=eh(o,e),a=nh(a),o=nh(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,u=["#define varying in",e.glslVersion===gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let S=E+f+a,w=E+u+o,U=Kc(s,s.VERTEX_SHADER,S),R=Kc(s,s.FRAGMENT_SHADER,w);s.attachShader(y,U),s.attachShader(y,R),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function T(A){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(y).trim(),F=s.getShaderInfoLog(U).trim(),V=s.getShaderInfoLog(R).trim(),Y=!0,G=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,U,R);else{let tt=Qc(s,U,"vertex"),D=Qc(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+H+`
`+tt+`
`+D)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(F===""||V==="")&&(G=!1);G&&(A.diagnostics={runnable:Y,programLog:H,vertexShader:{log:F,prefix:f},fragmentShader:{log:V,prefix:u}})}s.deleteShader(U),s.deleteShader(R),C=new Pi(s,y),b=e0(s,y)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(y,qg)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Yg++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=U,this.fragmentShader=R,this}var p0=0,Ao=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new To(t),e.set(t,n)),n}},To=class{constructor(t){this.id=p0++,this.code=t,this.usedTimes=0}};function f0(i,t,e,n,s,r,a){let o=new _s,l=new Ao,c=new Set,h=[],d=s.logarithmicDepthBuffer,p=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){return c.add(b),b===0?"uv":`uv${b}`}function f(b,_,A,H,F){let V=H.fog,Y=F.geometry,G=b.isMeshStandardMaterial?H.environment:null,tt=(b.isMeshStandardMaterial?e:t).get(b.envMap||G),D=tt&&tt.mapping===Nr?tt.image.height:null,j=g[b.type];b.precision!==null&&(m=s.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));let et=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,rt=et!==void 0?et.length:0,At=0;Y.morphAttributes.position!==void 0&&(At=1),Y.morphAttributes.normal!==void 0&&(At=2),Y.morphAttributes.color!==void 0&&(At=3);let Ft,X,nt,yt;if(j){let Jt=en[j];Ft=Jt.vertexShader,X=Jt.fragmentShader}else Ft=b.vertexShader,X=b.fragmentShader,l.update(b),nt=l.getVertexShaderID(b),yt=l.getFragmentShaderID(b);let ot=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),pt=F.isInstancedMesh===!0,Mt=F.isBatchedMesh===!0,kt=!!b.map,It=!!b.matcap,ne=!!tt,N=!!b.aoMap,Oe=!!b.lightMap,Bt=!!b.bumpMap,zt=!!b.normalMap,Et=!!b.displacementMap,ie=!!b.emissiveMap,St=!!b.metalnessMap,M=!!b.roughnessMap,v=b.anisotropy>0,k=b.clearcoat>0,J=b.dispersion>0,$=b.iridescence>0,q=b.sheen>0,bt=b.transmission>0,ct=v&&!!b.anisotropyMap,ft=k&&!!b.clearcoatMap,Gt=k&&!!b.clearcoatNormalMap,it=k&&!!b.clearcoatRoughnessMap,mt=$&&!!b.iridescenceMap,Tt=$&&!!b.iridescenceThicknessMap,Ct=q&&!!b.sheenColorMap,gt=q&&!!b.sheenRoughnessMap,Vt=!!b.specularMap,Nt=!!b.specularColorMap,Qt=!!b.specularIntensityMap,I=bt&&!!b.transmissionMap,lt=bt&&!!b.thicknessMap,W=!!b.gradientMap,Z=!!b.alphaMap,dt=b.alphaTest>0,ht=!!b.alphaHash,Pt=!!b.extensions,ce=Fn;b.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(ce=i.toneMapping);let me={shaderID:j,shaderType:b.type,shaderName:b.name,vertexShader:Ft,fragmentShader:X,defines:b.defines,customVertexShaderID:nt,customFragmentShaderID:yt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:Mt,batchingColor:Mt&&F._colorsTexture!==null,instancing:pt,instancingColor:pt&&F.instanceColor!==null,instancingMorph:pt&&F.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Hi,alphaToCoverage:!!b.alphaToCoverage,map:kt,matcap:It,envMap:ne,envMapMode:ne&&tt.mapping,envMapCubeUVHeight:D,aoMap:N,lightMap:Oe,bumpMap:Bt,normalMap:zt,displacementMap:p&&Et,emissiveMap:ie,normalMapObjectSpace:zt&&b.normalMapType===gd,normalMapTangentSpace:zt&&b.normalMapType===Rh,metalnessMap:St,roughnessMap:M,anisotropy:v,anisotropyMap:ct,clearcoat:k,clearcoatMap:ft,clearcoatNormalMap:Gt,clearcoatRoughnessMap:it,dispersion:J,iridescence:$,iridescenceMap:mt,iridescenceThicknessMap:Tt,sheen:q,sheenColorMap:Ct,sheenRoughnessMap:gt,specularMap:Vt,specularColorMap:Nt,specularIntensityMap:Qt,transmission:bt,transmissionMap:I,thicknessMap:lt,gradientMap:W,opaque:b.transparent===!1&&b.blending===Un&&b.alphaToCoverage===!1,alphaMap:Z,alphaTest:dt,alphaHash:ht,combine:b.combine,mapUv:kt&&y(b.map.channel),aoMapUv:N&&y(b.aoMap.channel),lightMapUv:Oe&&y(b.lightMap.channel),bumpMapUv:Bt&&y(b.bumpMap.channel),normalMapUv:zt&&y(b.normalMap.channel),displacementMapUv:Et&&y(b.displacementMap.channel),emissiveMapUv:ie&&y(b.emissiveMap.channel),metalnessMapUv:St&&y(b.metalnessMap.channel),roughnessMapUv:M&&y(b.roughnessMap.channel),anisotropyMapUv:ct&&y(b.anisotropyMap.channel),clearcoatMapUv:ft&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:Gt&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:gt&&y(b.sheenRoughnessMap.channel),specularMapUv:Vt&&y(b.specularMap.channel),specularColorMapUv:Nt&&y(b.specularColorMap.channel),specularIntensityMapUv:Qt&&y(b.specularIntensityMap.channel),transmissionMapUv:I&&y(b.transmissionMap.channel),thicknessMapUv:lt&&y(b.thicknessMap.channel),alphaMapUv:Z&&y(b.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(zt||v),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!Y.attributes.uv&&(kt||Z),fog:!!V,useFog:b.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Q,skinning:F.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:At,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:kt&&b.map.isVideoTexture===!0&&Wt.getTransfer(b.map.colorSpace)===Kt,decodeVideoTextureEmissive:ie&&b.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(b.emissiveMap.colorSpace)===Kt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ze,flipSided:b.side===Re,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Pt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&b.extensions.multiDraw===!0||Mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return me.vertexUv1s=c.has(1),me.vertexUv2s=c.has(2),me.vertexUv3s=c.has(3),c.clear(),me}function u(b){let _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(let A in b.defines)_.push(A),_.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(E(_,b),S(_,b),_.push(i.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function E(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function S(b,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),b.push(o.mask)}function w(b){let _=g[b.type],A;if(_){let H=en[_];A=ip.clone(H.uniforms)}else A=b.uniforms;return A}function U(b,_){let A;for(let H=0,F=h.length;H<F;H++){let V=h[H];if(V.cacheKey===_){A=V,++A.usedTimes;break}}return A===void 0&&(A=new d0(i,_,b,r),h.push(A)),A}function R(b){if(--b.usedTimes===0){let _=h.indexOf(b);h[_]=h[h.length-1],h.pop(),b.destroy()}}function T(b){l.remove(b)}function C(){l.dispose()}return{getParameters:f,getProgramCacheKey:u,getUniforms:w,acquireProgram:U,releaseProgram:R,releaseShaderCache:T,programs:h,dispose:C}}function m0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function g0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function sh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function rh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,p,m,g,y,f){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:p,material:m,groupOrder:g,renderOrder:d.renderOrder,z:y,group:f},i[t]=u):(u.id=d.id,u.object=d,u.geometry=p,u.material=m,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=y,u.group=f),t++,u}function o(d,p,m,g,y,f){let u=a(d,p,m,g,y,f);m.transmission>0?n.push(u):m.transparent===!0?s.push(u):e.push(u)}function l(d,p,m,g,y,f){let u=a(d,p,m,g,y,f);m.transmission>0?n.unshift(u):m.transparent===!0?s.unshift(u):e.unshift(u)}function c(d,p){e.length>1&&e.sort(d||g0),n.length>1&&n.sort(p||sh),s.length>1&&s.sort(p||sh)}function h(){for(let d=t,p=i.length;d<p;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function y0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new rh,i.set(n,[a])):s>=r.length?(a=new rh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function v0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Ht};break;case"SpotLight":e={position:new O,direction:new O,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function _0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var x0=0;function b0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function w0(i){let t=new v0,e=_0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new oe,a=new oe;function o(c){let h=0,d=0,p=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let m=0,g=0,y=0,f=0,u=0,E=0,S=0,w=0,U=0,R=0,T=0;c.sort(b0);for(let b=0,_=c.length;b<_;b++){let A=c[b],H=A.color,F=A.intensity,V=A.distance,Y=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=H.r*F,d+=H.g*F,p+=H.b*F;else if(A.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(A.sh.coefficients[G],F);T++}else if(A.isDirectionalLight){let G=t.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let tt=A.shadow,D=e.get(A);D.shadowIntensity=tt.intensity,D.shadowBias=tt.bias,D.shadowNormalBias=tt.normalBias,D.shadowRadius=tt.radius,D.shadowMapSize=tt.mapSize,n.directionalShadow[m]=D,n.directionalShadowMap[m]=Y,n.directionalShadowMatrix[m]=A.shadow.matrix,E++}n.directional[m]=G,m++}else if(A.isSpotLight){let G=t.get(A);G.position.setFromMatrixPosition(A.matrixWorld),G.color.copy(H).multiplyScalar(F),G.distance=V,G.coneCos=Math.cos(A.angle),G.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),G.decay=A.decay,n.spot[y]=G;let tt=A.shadow;if(A.map&&(n.spotLightMap[U]=A.map,U++,tt.updateMatrices(A),A.castShadow&&R++),n.spotLightMatrix[y]=tt.matrix,A.castShadow){let D=e.get(A);D.shadowIntensity=tt.intensity,D.shadowBias=tt.bias,D.shadowNormalBias=tt.normalBias,D.shadowRadius=tt.radius,D.shadowMapSize=tt.mapSize,n.spotShadow[y]=D,n.spotShadowMap[y]=Y,w++}y++}else if(A.isRectAreaLight){let G=t.get(A);G.color.copy(H).multiplyScalar(F),G.halfWidth.set(A.width*.5,0,0),G.halfHeight.set(0,A.height*.5,0),n.rectArea[f]=G,f++}else if(A.isPointLight){let G=t.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),G.distance=A.distance,G.decay=A.decay,A.castShadow){let tt=A.shadow,D=e.get(A);D.shadowIntensity=tt.intensity,D.shadowBias=tt.bias,D.shadowNormalBias=tt.normalBias,D.shadowRadius=tt.radius,D.shadowMapSize=tt.mapSize,D.shadowCameraNear=tt.camera.near,D.shadowCameraFar=tt.camera.far,n.pointShadow[g]=D,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=A.shadow.matrix,S++}n.point[g]=G,g++}else if(A.isHemisphereLight){let G=t.get(A);G.skyColor.copy(A.color).multiplyScalar(F),G.groundColor.copy(A.groundColor).multiplyScalar(F),n.hemi[u]=G,u++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=p;let C=n.hash;(C.directionalLength!==m||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==f||C.hemiLength!==u||C.numDirectionalShadows!==E||C.numPointShadows!==S||C.numSpotShadows!==w||C.numSpotMaps!==U||C.numLightProbes!==T)&&(n.directional.length=m,n.spot.length=y,n.rectArea.length=f,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=w+U-R,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=T,C.directionalLength=m,C.pointLength=g,C.spotLength=y,C.rectAreaLength=f,C.hemiLength=u,C.numDirectionalShadows=E,C.numPointShadows=S,C.numSpotShadows=w,C.numSpotMaps=U,C.numLightProbes=T,n.version=x0++)}function l(c,h){let d=0,p=0,m=0,g=0,y=0,f=h.matrixWorldInverse;for(let u=0,E=c.length;u<E;u++){let S=c[u];if(S.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),d++}else if(S.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),m++}else if(S.isRectAreaLight){let w=n.rectArea[g];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(f),a.identity(),r.copy(S.matrixWorld),r.premultiply(f),a.extractRotation(r),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let w=n.point[p];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(f),p++}else if(S.isHemisphereLight){let w=n.hemi[y];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(f),y++}}}return{setup:o,setupView:l,state:n}}function ah(i){let t=new w0(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function M0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ah(i),t.set(s,[o])):r>=a.length?(o=new ah(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Co=class extends Vn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ro=class extends Vn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},S0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function A0(i,t,e){let n=new bs,s=new Xt,r=new Xt,a=new $t,o=new Co({depthPacking:md}),l=new Ro,c={},h=e.maxTextureSize,d={[kn]:Re,[Re]:kn,[Ze]:Ze},p=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:S0,fragmentShader:E0}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new Ve;g.setAttribute("position",new Me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ce(g,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gh;let u=this.type;this.render=function(R,T,C){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||R.length===0)return;let b=i.getRenderTarget(),_=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),H=i.state;H.setBlending(On),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let F=u!==mn&&this.type===mn,V=u===mn&&this.type!==mn;for(let Y=0,G=R.length;Y<G;Y++){let tt=R[Y],D=tt.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let j=D.getFrameExtents();if(s.multiply(j),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,D.mapSize.y=r.y)),D.map===null||F===!0||V===!0){let rt=this.type!==mn?{minFilter:$e,magFilter:$e}:{};D.map!==null&&D.map.dispose(),D.map=new wn(s.x,s.y,rt),D.map.texture.name=tt.name+".shadowMap",D.camera.updateProjectionMatrix()}i.setRenderTarget(D.map),i.clear();let et=D.getViewportCount();for(let rt=0;rt<et;rt++){let At=D.getViewport(rt);a.set(r.x*At.x,r.y*At.y,r.x*At.z,r.y*At.w),H.viewport(a),D.updateMatrices(tt,rt),n=D.getFrustum(),w(T,C,D.camera,tt,this.type)}D.isPointLightShadow!==!0&&this.type===mn&&E(D,C),D.needsUpdate=!1}u=this.type,f.needsUpdate=!1,i.setRenderTarget(b,_,A)};function E(R,T){let C=t.update(y);p.defines.VSM_SAMPLES!==R.blurSamples&&(p.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new wn(s.x,s.y)),p.uniforms.shadow_pass.value=R.map.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(T,null,C,p,y,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(T,null,C,m,y,null)}function S(R,T,C,b){let _=null,A=C.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(A!==void 0)_=A;else if(_=C.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let H=_.uuid,F=T.uuid,V=c[H];V===void 0&&(V={},c[H]=V);let Y=V[F];Y===void 0&&(Y=_.clone(),V[F]=Y,T.addEventListener("dispose",U)),_=Y}if(_.visible=T.visible,_.wireframe=T.wireframe,b===mn?_.side=T.shadowSide!==null?T.shadowSide:T.side:_.side=T.shadowSide!==null?T.shadowSide:d[T.side],_.alphaMap=T.alphaMap,_.alphaTest=T.alphaTest,_.map=T.map,_.clipShadows=T.clipShadows,_.clippingPlanes=T.clippingPlanes,_.clipIntersection=T.clipIntersection,_.displacementMap=T.displacementMap,_.displacementScale=T.displacementScale,_.displacementBias=T.displacementBias,_.wireframeLinewidth=T.wireframeLinewidth,_.linewidth=T.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let H=i.properties.get(_);H.light=C}return _}function w(R,T,C,b,_){if(R.visible===!1)return;if(R.layers.test(T.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&_===mn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,R.matrixWorld);let F=t.update(R),V=R.material;if(Array.isArray(V)){let Y=F.groups;for(let G=0,tt=Y.length;G<tt;G++){let D=Y[G],j=V[D.materialIndex];if(j&&j.visible){let et=S(R,j,b,_);R.onBeforeShadow(i,R,T,C,F,et,D),i.renderBufferDirect(C,null,F,et,R,D),R.onAfterShadow(i,R,T,C,F,et,D)}}}else if(V.visible){let Y=S(R,V,b,_);R.onBeforeShadow(i,R,T,C,F,Y,null),i.renderBufferDirect(C,null,F,Y,R,null),R.onAfterShadow(i,R,T,C,F,Y,null)}}let H=R.children;for(let F=0,V=H.length;F<V;F++)w(H[F],T,C,b,_)}function U(R){R.target.removeEventListener("dispose",U);for(let C in c){let b=c[C],_=R.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}var T0={[Pa]:La,[Da]:Ua,[Na]:Fa,[Li]:Oa,[La]:Pa,[Ua]:Da,[Fa]:Na,[Oa]:Li};function C0(i,t){function e(){let I=!1,lt=new $t,W=null,Z=new $t(0,0,0,0);return{setMask:function(dt){W!==dt&&!I&&(i.colorMask(dt,dt,dt,dt),W=dt)},setLocked:function(dt){I=dt},setClear:function(dt,ht,Pt,ce,me){me===!0&&(dt*=ce,ht*=ce,Pt*=ce),lt.set(dt,ht,Pt,ce),Z.equals(lt)===!1&&(i.clearColor(dt,ht,Pt,ce),Z.copy(lt))},reset:function(){I=!1,W=null,Z.set(-1,0,0,0)}}}function n(){let I=!1,lt=!1,W=null,Z=null,dt=null;return{setReversed:function(ht){if(lt!==ht){let Pt=t.get("EXT_clip_control");lt?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT);let ce=dt;dt=null,this.setClear(ce)}lt=ht},getReversed:function(){return lt},setTest:function(ht){ht?ot(i.DEPTH_TEST):Q(i.DEPTH_TEST)},setMask:function(ht){W!==ht&&!I&&(i.depthMask(ht),W=ht)},setFunc:function(ht){if(lt&&(ht=T0[ht]),Z!==ht){switch(ht){case Pa:i.depthFunc(i.NEVER);break;case La:i.depthFunc(i.ALWAYS);break;case Da:i.depthFunc(i.LESS);break;case Li:i.depthFunc(i.LEQUAL);break;case Na:i.depthFunc(i.EQUAL);break;case Oa:i.depthFunc(i.GEQUAL);break;case Ua:i.depthFunc(i.GREATER);break;case Fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=ht}},setLocked:function(ht){I=ht},setClear:function(ht){dt!==ht&&(lt&&(ht=1-ht),i.clearDepth(ht),dt=ht)},reset:function(){I=!1,W=null,Z=null,dt=null,lt=!1}}}function s(){let I=!1,lt=null,W=null,Z=null,dt=null,ht=null,Pt=null,ce=null,me=null;return{setTest:function(Jt){I||(Jt?ot(i.STENCIL_TEST):Q(i.STENCIL_TEST))},setMask:function(Jt){lt!==Jt&&!I&&(i.stencilMask(Jt),lt=Jt)},setFunc:function(Jt,He,an){(W!==Jt||Z!==He||dt!==an)&&(i.stencilFunc(Jt,He,an),W=Jt,Z=He,dt=an)},setOp:function(Jt,He,an){(ht!==Jt||Pt!==He||ce!==an)&&(i.stencilOp(Jt,He,an),ht=Jt,Pt=He,ce=an)},setLocked:function(Jt){I=Jt},setClear:function(Jt){me!==Jt&&(i.clearStencil(Jt),me=Jt)},reset:function(){I=!1,lt=null,W=null,Z=null,dt=null,ht=null,Pt=null,ce=null,me=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},d={},p=new WeakMap,m=[],g=null,y=!1,f=null,u=null,E=null,S=null,w=null,U=null,R=null,T=new Ht(0,0,0),C=0,b=!1,_=null,A=null,H=null,F=null,V=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,tt=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(D)[1]),G=tt>=1):D.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),G=tt>=2);let j=null,et={},rt=i.getParameter(i.SCISSOR_BOX),At=i.getParameter(i.VIEWPORT),Ft=new $t().fromArray(rt),X=new $t().fromArray(At);function nt(I,lt,W,Z){let dt=new Uint8Array(4),ht=i.createTexture();i.bindTexture(I,ht),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<W;Pt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(lt+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return ht}let yt={};yt[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),yt[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),yt[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ot(i.DEPTH_TEST),a.setFunc(Li),Bt(!1),zt(lc),ot(i.CULL_FACE),N(On);function ot(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Q(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function pt(I,lt){return d[I]!==lt?(i.bindFramebuffer(I,lt),d[I]=lt,I===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=lt),I===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function Mt(I,lt){let W=m,Z=!1;if(I){W=p.get(lt),W===void 0&&(W=[],p.set(lt,W));let dt=I.textures;if(W.length!==dt.length||W[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Pt=dt.length;ht<Pt;ht++)W[ht]=i.COLOR_ATTACHMENT0+ht;W.length=dt.length,Z=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,Z=!0);Z&&i.drawBuffers(W)}function kt(I){return g!==I?(i.useProgram(I),g=I,!0):!1}let It={[Qn]:i.FUNC_ADD,[Vu]:i.FUNC_SUBTRACT,[Hu]:i.FUNC_REVERSE_SUBTRACT};It[Gu]=i.MIN,It[Wu]=i.MAX;let ne={[Xu]:i.ZERO,[qu]:i.ONE,[Yu]:i.SRC_COLOR,[Ra]:i.SRC_ALPHA,[Qu]:i.SRC_ALPHA_SATURATE,[Ku]:i.DST_COLOR,[Ju]:i.DST_ALPHA,[ju]:i.ONE_MINUS_SRC_COLOR,[Ia]:i.ONE_MINUS_SRC_ALPHA,[$u]:i.ONE_MINUS_DST_COLOR,[Zu]:i.ONE_MINUS_DST_ALPHA,[td]:i.CONSTANT_COLOR,[ed]:i.ONE_MINUS_CONSTANT_COLOR,[nd]:i.CONSTANT_ALPHA,[id]:i.ONE_MINUS_CONSTANT_ALPHA};function N(I,lt,W,Z,dt,ht,Pt,ce,me,Jt){if(I===On){y===!0&&(Q(i.BLEND),y=!1);return}if(y===!1&&(ot(i.BLEND),y=!0),I!==zu){if(I!==f||Jt!==b){if((u!==Qn||w!==Qn)&&(i.blendEquation(i.FUNC_ADD),u=Qn,w=Qn),Jt)switch(I){case Un:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ms:i.blendFunc(i.ONE,i.ONE);break;case cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Un:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ms:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}E=null,S=null,U=null,R=null,T.set(0,0,0),C=0,f=I,b=Jt}return}dt=dt||lt,ht=ht||W,Pt=Pt||Z,(lt!==u||dt!==w)&&(i.blendEquationSeparate(It[lt],It[dt]),u=lt,w=dt),(W!==E||Z!==S||ht!==U||Pt!==R)&&(i.blendFuncSeparate(ne[W],ne[Z],ne[ht],ne[Pt]),E=W,S=Z,U=ht,R=Pt),(ce.equals(T)===!1||me!==C)&&(i.blendColor(ce.r,ce.g,ce.b,me),T.copy(ce),C=me),f=I,b=!1}function Oe(I,lt){I.side===Ze?Q(i.CULL_FACE):ot(i.CULL_FACE);let W=I.side===Re;lt&&(W=!W),Bt(W),I.blending===Un&&I.transparent===!1?N(On):N(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let Z=I.stencilWrite;o.setTest(Z),Z&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ie(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):Q(i.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(I){_!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),_=I)}function zt(I){I!==Fu?(ot(i.CULL_FACE),I!==A&&(I===lc?i.cullFace(i.BACK):I===ku?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Q(i.CULL_FACE),A=I}function Et(I){I!==H&&(G&&i.lineWidth(I),H=I)}function ie(I,lt,W){I?(ot(i.POLYGON_OFFSET_FILL),(F!==lt||V!==W)&&(i.polygonOffset(lt,W),F=lt,V=W)):Q(i.POLYGON_OFFSET_FILL)}function St(I){I?ot(i.SCISSOR_TEST):Q(i.SCISSOR_TEST)}function M(I){I===void 0&&(I=i.TEXTURE0+Y-1),j!==I&&(i.activeTexture(I),j=I)}function v(I,lt,W){W===void 0&&(j===null?W=i.TEXTURE0+Y-1:W=j);let Z=et[W];Z===void 0&&(Z={type:void 0,texture:void 0},et[W]=Z),(Z.type!==I||Z.texture!==lt)&&(j!==W&&(i.activeTexture(W),j=W),i.bindTexture(I,lt||yt[I]),Z.type=I,Z.texture=lt)}function k(){let I=et[j];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function $(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function q(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function bt(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ct(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ft(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Gt(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function it(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function mt(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Tt(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ct(I){Ft.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Ft.copy(I))}function gt(I){X.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),X.copy(I))}function Vt(I,lt){let W=c.get(lt);W===void 0&&(W=new WeakMap,c.set(lt,W));let Z=W.get(I);Z===void 0&&(Z=i.getUniformBlockIndex(lt,I.name),W.set(I,Z))}function Nt(I,lt){let Z=c.get(lt).get(I);l.get(lt)!==Z&&(i.uniformBlockBinding(lt,Z,I.__bindingPointIndex),l.set(lt,Z))}function Qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},j=null,et={},d={},p=new WeakMap,m=[],g=null,y=!1,f=null,u=null,E=null,S=null,w=null,U=null,R=null,T=new Ht(0,0,0),C=0,b=!1,_=null,A=null,H=null,F=null,V=null,Ft.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ot,disable:Q,bindFramebuffer:pt,drawBuffers:Mt,useProgram:kt,setBlending:N,setMaterial:Oe,setFlipSided:Bt,setCullFace:zt,setLineWidth:Et,setPolygonOffset:ie,setScissorTest:St,activeTexture:M,bindTexture:v,unbindTexture:k,compressedTexImage2D:J,compressedTexImage3D:$,texImage2D:mt,texImage3D:Tt,updateUBOMapping:Vt,uniformBlockBinding:Nt,texStorage2D:Gt,texStorage3D:it,texSubImage2D:q,texSubImage3D:bt,compressedTexSubImage2D:ct,compressedTexSubImage3D:ft,scissor:Ct,viewport:gt,reset:Qt}}function oh(i,t,e,n){let s=R0(n);switch(e){case wh:return i*t;case Sh:return i*t;case Eh:return i*t*2;case Ah:return i*t/s.components*s.byteLength;case Ko:return i*t/s.components*s.byteLength;case Th:return i*t*2/s.components*s.byteLength;case $o:return i*t*2/s.components*s.byteLength;case Mh:return i*t*3/s.components*s.byteLength;case Ke:return i*t*4/s.components*s.byteLength;case Qo:return i*t*4/s.components*s.byteLength;case or:case lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case cr:case hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ga:case Xa:return Math.max(i,16)*Math.max(t,8)/4;case Ha:case Wa:return Math.max(i,8)*Math.max(t,8)/2;case qa:case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $a:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case to:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case eo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case no:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case io:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case so:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ro:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ao:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case oo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case lo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ur:case co:case ho:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ch:case uo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case po:case fo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function R0(i){switch(i){case bn:case _h:return{byteLength:1,components:1};case gs:case xh:case Ms:return{byteLength:2,components:1};case Jo:case Zo:return{byteLength:2,components:4};case si:case jo:case yn:return{byteLength:4,components:1};case bh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function I0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xt,h=new WeakMap,d,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(M,v){return m?new OffscreenCanvas(M,v):fr("canvas")}function y(M,v,k){let J=1,$=St(M);if(($.width>k||$.height>k)&&(J=k/Math.max($.width,$.height)),J<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let q=Math.floor(J*$.width),bt=Math.floor(J*$.height);d===void 0&&(d=g(q,bt));let ct=v?g(q,bt):d;return ct.width=q,ct.height=bt,ct.getContext("2d").drawImage(M,0,0,q,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+q+"x"+bt+")."),ct}else return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),M;return M}function f(M){return M.generateMipmaps}function u(M){i.generateMipmap(M)}function E(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(M,v,k,J,$=!1){if(M!==null){if(i[M]!==void 0)return i[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let q=v;if(v===i.RED&&(k===i.FLOAT&&(q=i.R32F),k===i.HALF_FLOAT&&(q=i.R16F),k===i.UNSIGNED_BYTE&&(q=i.R8)),v===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.R8UI),k===i.UNSIGNED_SHORT&&(q=i.R16UI),k===i.UNSIGNED_INT&&(q=i.R32UI),k===i.BYTE&&(q=i.R8I),k===i.SHORT&&(q=i.R16I),k===i.INT&&(q=i.R32I)),v===i.RG&&(k===i.FLOAT&&(q=i.RG32F),k===i.HALF_FLOAT&&(q=i.RG16F),k===i.UNSIGNED_BYTE&&(q=i.RG8)),v===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.RG8UI),k===i.UNSIGNED_SHORT&&(q=i.RG16UI),k===i.UNSIGNED_INT&&(q=i.RG32UI),k===i.BYTE&&(q=i.RG8I),k===i.SHORT&&(q=i.RG16I),k===i.INT&&(q=i.RG32I)),v===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.RGB8UI),k===i.UNSIGNED_SHORT&&(q=i.RGB16UI),k===i.UNSIGNED_INT&&(q=i.RGB32UI),k===i.BYTE&&(q=i.RGB8I),k===i.SHORT&&(q=i.RGB16I),k===i.INT&&(q=i.RGB32I)),v===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),k===i.UNSIGNED_INT&&(q=i.RGBA32UI),k===i.BYTE&&(q=i.RGBA8I),k===i.SHORT&&(q=i.RGBA16I),k===i.INT&&(q=i.RGBA32I)),v===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),v===i.RGBA){let bt=$?Or:Wt.getTransfer(J);k===i.FLOAT&&(q=i.RGBA32F),k===i.HALF_FLOAT&&(q=i.RGBA16F),k===i.UNSIGNED_BYTE&&(q=bt===Kt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function w(M,v){let k;return M?v===null||v===si||v===Oi?k=i.DEPTH24_STENCIL8:v===yn?k=i.DEPTH32F_STENCIL8:v===gs&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===si||v===Oi?k=i.DEPTH_COMPONENT24:v===yn?k=i.DEPTH_COMPONENT32F:v===gs&&(k=i.DEPTH_COMPONENT16),k}function U(M,v){return f(M)===!0||M.isFramebufferTexture&&M.minFilter!==$e&&M.minFilter!==nn?Math.log2(Math.max(v.width,v.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?v.mipmaps.length:1}function R(M){let v=M.target;v.removeEventListener("dispose",R),C(v),v.isVideoTexture&&h.delete(v)}function T(M){let v=M.target;v.removeEventListener("dispose",T),_(v)}function C(M){let v=n.get(M);if(v.__webglInit===void 0)return;let k=M.source,J=p.get(k);if(J){let $=J[v.__cacheKey];$.usedTimes--,$.usedTimes===0&&b(M),Object.keys(J).length===0&&p.delete(k)}n.remove(M)}function b(M){let v=n.get(M);i.deleteTexture(v.__webglTexture);let k=M.source,J=p.get(k);delete J[v.__cacheKey],a.memory.textures--}function _(M){let v=n.get(M);if(M.depthTexture&&(M.depthTexture.dispose(),n.remove(M.depthTexture)),M.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(v.__webglFramebuffer[J]))for(let $=0;$<v.__webglFramebuffer[J].length;$++)i.deleteFramebuffer(v.__webglFramebuffer[J][$]);else i.deleteFramebuffer(v.__webglFramebuffer[J]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[J])}else{if(Array.isArray(v.__webglFramebuffer))for(let J=0;J<v.__webglFramebuffer.length;J++)i.deleteFramebuffer(v.__webglFramebuffer[J]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let J=0;J<v.__webglColorRenderbuffer.length;J++)v.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[J]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let k=M.textures;for(let J=0,$=k.length;J<$;J++){let q=n.get(k[J]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(k[J])}n.remove(M)}let A=0;function H(){A=0}function F(){let M=A;return M>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+s.maxTextures),A+=1,M}function V(M){let v=[];return v.push(M.wrapS),v.push(M.wrapT),v.push(M.wrapR||0),v.push(M.magFilter),v.push(M.minFilter),v.push(M.anisotropy),v.push(M.internalFormat),v.push(M.format),v.push(M.type),v.push(M.generateMipmaps),v.push(M.premultiplyAlpha),v.push(M.flipY),v.push(M.unpackAlignment),v.push(M.colorSpace),v.join()}function Y(M,v){let k=n.get(M);if(M.isVideoTexture&&Et(M),M.isRenderTargetTexture===!1&&M.version>0&&k.__version!==M.version){let J=M.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(k,M,v);return}}e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+v)}function G(M,v){let k=n.get(M);if(M.version>0&&k.__version!==M.version){X(k,M,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+v)}function tt(M,v){let k=n.get(M);if(M.version>0&&k.__version!==M.version){X(k,M,v);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+v)}function D(M,v){let k=n.get(M);if(M.version>0&&k.__version!==M.version){nt(k,M,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+v)}let j={[za]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[Va]:i.MIRRORED_REPEAT},et={[$e]:i.NEAREST,[pd]:i.NEAREST_MIPMAP_NEAREST,[Fs]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[Qr]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},rt={[yd]:i.NEVER,[Md]:i.ALWAYS,[vd]:i.LESS,[Ih]:i.LEQUAL,[_d]:i.EQUAL,[wd]:i.GEQUAL,[xd]:i.GREATER,[bd]:i.NOTEQUAL};function At(M,v){if(v.type===yn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===nn||v.magFilter===Qr||v.magFilter===Fs||v.magFilter===ii||v.minFilter===nn||v.minFilter===Qr||v.minFilter===Fs||v.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(M,i.TEXTURE_WRAP_S,j[v.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,j[v.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,j[v.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,et[v.magFilter]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,et[v.minFilter]),v.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,rt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===$e||v.minFilter!==Fs&&v.minFilter!==ii||v.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(M,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Ft(M,v){let k=!1;M.__webglInit===void 0&&(M.__webglInit=!0,v.addEventListener("dispose",R));let J=v.source,$=p.get(J);$===void 0&&($={},p.set(J,$));let q=V(v);if(q!==M.__cacheKey){$[q]===void 0&&($[q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),$[q].usedTimes++;let bt=$[M.__cacheKey];bt!==void 0&&($[M.__cacheKey].usedTimes--,bt.usedTimes===0&&b(v)),M.__cacheKey=q,M.__webglTexture=$[q].texture}return k}function X(M,v,k){let J=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(J=i.TEXTURE_3D);let $=Ft(M,v),q=v.source;e.bindTexture(J,M.__webglTexture,i.TEXTURE0+k);let bt=n.get(q);if(q.version!==bt.__version||$===!0){e.activeTexture(i.TEXTURE0+k);let ct=Wt.getPrimaries(Wt.workingColorSpace),ft=v.colorSpace===Nn?null:Wt.getPrimaries(v.colorSpace),Gt=v.colorSpace===Nn||ct===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);let it=y(v.image,!1,s.maxTextureSize);it=ie(v,it);let mt=r.convert(v.format,v.colorSpace),Tt=r.convert(v.type),Ct=S(v.internalFormat,mt,Tt,v.colorSpace,v.isVideoTexture);At(J,v);let gt,Vt=v.mipmaps,Nt=v.isVideoTexture!==!0,Qt=bt.__version===void 0||$===!0,I=q.dataReady,lt=U(v,it);if(v.isDepthTexture)Ct=w(v.format===Ui,v.type),Qt&&(Nt?e.texStorage2D(i.TEXTURE_2D,1,Ct,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,Ct,it.width,it.height,0,mt,Tt,null));else if(v.isDataTexture)if(Vt.length>0){Nt&&Qt&&e.texStorage2D(i.TEXTURE_2D,lt,Ct,Vt[0].width,Vt[0].height);for(let W=0,Z=Vt.length;W<Z;W++)gt=Vt[W],Nt?I&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,gt.width,gt.height,mt,Tt,gt.data):e.texImage2D(i.TEXTURE_2D,W,Ct,gt.width,gt.height,0,mt,Tt,gt.data);v.generateMipmaps=!1}else Nt?(Qt&&e.texStorage2D(i.TEXTURE_2D,lt,Ct,it.width,it.height),I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,it.width,it.height,mt,Tt,it.data)):e.texImage2D(i.TEXTURE_2D,0,Ct,it.width,it.height,0,mt,Tt,it.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Nt&&Qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,Ct,Vt[0].width,Vt[0].height,it.depth);for(let W=0,Z=Vt.length;W<Z;W++)if(gt=Vt[W],v.format!==Ke)if(mt!==null)if(Nt){if(I)if(v.layerUpdates.size>0){let dt=oh(gt.width,gt.height,v.format,v.type);for(let ht of v.layerUpdates){let Pt=gt.data.subarray(ht*dt/gt.data.BYTES_PER_ELEMENT,(ht+1)*dt/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,ht,gt.width,gt.height,1,mt,Pt)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,gt.width,gt.height,it.depth,mt,gt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,Ct,gt.width,gt.height,it.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?I&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,gt.width,gt.height,it.depth,mt,Tt,gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,W,Ct,gt.width,gt.height,it.depth,0,mt,Tt,gt.data)}else{Nt&&Qt&&e.texStorage2D(i.TEXTURE_2D,lt,Ct,Vt[0].width,Vt[0].height);for(let W=0,Z=Vt.length;W<Z;W++)gt=Vt[W],v.format!==Ke?mt!==null?Nt?I&&e.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,gt.width,gt.height,mt,gt.data):e.compressedTexImage2D(i.TEXTURE_2D,W,Ct,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?I&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,gt.width,gt.height,mt,Tt,gt.data):e.texImage2D(i.TEXTURE_2D,W,Ct,gt.width,gt.height,0,mt,Tt,gt.data)}else if(v.isDataArrayTexture)if(Nt){if(Qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,Ct,it.width,it.height,it.depth),I)if(v.layerUpdates.size>0){let W=oh(it.width,it.height,v.format,v.type);for(let Z of v.layerUpdates){let dt=it.data.subarray(Z*W/it.data.BYTES_PER_ELEMENT,(Z+1)*W/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,it.width,it.height,1,mt,Tt,dt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,mt,Tt,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ct,it.width,it.height,it.depth,0,mt,Tt,it.data);else if(v.isData3DTexture)Nt?(Qt&&e.texStorage3D(i.TEXTURE_3D,lt,Ct,it.width,it.height,it.depth),I&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,mt,Tt,it.data)):e.texImage3D(i.TEXTURE_3D,0,Ct,it.width,it.height,it.depth,0,mt,Tt,it.data);else if(v.isFramebufferTexture){if(Qt)if(Nt)e.texStorage2D(i.TEXTURE_2D,lt,Ct,it.width,it.height);else{let W=it.width,Z=it.height;for(let dt=0;dt<lt;dt++)e.texImage2D(i.TEXTURE_2D,dt,Ct,W,Z,0,mt,Tt,null),W>>=1,Z>>=1}}else if(Vt.length>0){if(Nt&&Qt){let W=St(Vt[0]);e.texStorage2D(i.TEXTURE_2D,lt,Ct,W.width,W.height)}for(let W=0,Z=Vt.length;W<Z;W++)gt=Vt[W],Nt?I&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,mt,Tt,gt):e.texImage2D(i.TEXTURE_2D,W,Ct,mt,Tt,gt);v.generateMipmaps=!1}else if(Nt){if(Qt){let W=St(it);e.texStorage2D(i.TEXTURE_2D,lt,Ct,W.width,W.height)}I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,Tt,it)}else e.texImage2D(i.TEXTURE_2D,0,Ct,mt,Tt,it);f(v)&&u(J),bt.__version=q.version,v.onUpdate&&v.onUpdate(v)}M.__version=v.version}function nt(M,v,k){if(v.image.length!==6)return;let J=Ft(M,v),$=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+k);let q=n.get($);if($.version!==q.__version||J===!0){e.activeTexture(i.TEXTURE0+k);let bt=Wt.getPrimaries(Wt.workingColorSpace),ct=v.colorSpace===Nn?null:Wt.getPrimaries(v.colorSpace),ft=v.colorSpace===Nn||bt===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let Gt=v.isCompressedTexture||v.image[0].isCompressedTexture,it=v.image[0]&&v.image[0].isDataTexture,mt=[];for(let Z=0;Z<6;Z++)!Gt&&!it?mt[Z]=y(v.image[Z],!0,s.maxCubemapSize):mt[Z]=it?v.image[Z].image:v.image[Z],mt[Z]=ie(v,mt[Z]);let Tt=mt[0],Ct=r.convert(v.format,v.colorSpace),gt=r.convert(v.type),Vt=S(v.internalFormat,Ct,gt,v.colorSpace),Nt=v.isVideoTexture!==!0,Qt=q.__version===void 0||J===!0,I=$.dataReady,lt=U(v,Tt);At(i.TEXTURE_CUBE_MAP,v);let W;if(Gt){Nt&&Qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Vt,Tt.width,Tt.height);for(let Z=0;Z<6;Z++){W=mt[Z].mipmaps;for(let dt=0;dt<W.length;dt++){let ht=W[dt];v.format!==Ke?Ct!==null?Nt?I&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt,0,0,ht.width,ht.height,Ct,ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt,Vt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt,0,0,ht.width,ht.height,Ct,gt,ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt,Vt,ht.width,ht.height,0,Ct,gt,ht.data)}}}else{if(W=v.mipmaps,Nt&&Qt){W.length>0&&lt++;let Z=St(mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Vt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(it){Nt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,mt[Z].width,mt[Z].height,Ct,gt,mt[Z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Vt,mt[Z].width,mt[Z].height,0,Ct,gt,mt[Z].data);for(let dt=0;dt<W.length;dt++){let Pt=W[dt].image[Z].image;Nt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt+1,0,0,Pt.width,Pt.height,Ct,gt,Pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt+1,Vt,Pt.width,Pt.height,0,Ct,gt,Pt.data)}}else{Nt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Ct,gt,mt[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Vt,Ct,gt,mt[Z]);for(let dt=0;dt<W.length;dt++){let ht=W[dt];Nt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt+1,0,0,Ct,gt,ht.image[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt+1,Vt,Ct,gt,ht.image[Z])}}}f(v)&&u(i.TEXTURE_CUBE_MAP),q.__version=$.version,v.onUpdate&&v.onUpdate(v)}M.__version=v.version}function yt(M,v,k,J,$,q){let bt=r.convert(k.format,k.colorSpace),ct=r.convert(k.type),ft=S(k.internalFormat,bt,ct,k.colorSpace),Gt=n.get(v),it=n.get(k);if(it.__renderTarget=v,!Gt.__hasExternalTextures){let mt=Math.max(1,v.width>>q),Tt=Math.max(1,v.height>>q);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,q,ft,mt,Tt,v.depth,0,bt,ct,null):e.texImage2D($,q,ft,mt,Tt,0,bt,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,M),zt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,$,it.__webglTexture,0,Bt(v)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,$,it.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(M,v,k){if(i.bindRenderbuffer(i.RENDERBUFFER,M),v.depthBuffer){let J=v.depthTexture,$=J&&J.isDepthTexture?J.type:null,q=w(v.stencilBuffer,$),bt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=Bt(v);zt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,q,v.width,v.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,q,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,q,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,M)}else{let J=v.textures;for(let $=0;$<J.length;$++){let q=J[$],bt=r.convert(q.format,q.colorSpace),ct=r.convert(q.type),ft=S(q.internalFormat,bt,ct,q.colorSpace),Gt=Bt(v);k&&zt(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,ft,v.width,v.height):zt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt,ft,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ft,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Q(M,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,M),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(v.depthTexture);J.__renderTarget=v,(!J.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Y(v.depthTexture,0);let $=J.__webglTexture,q=Bt(v);if(v.depthTexture.format===Ri)zt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0);else if(v.depthTexture.format===Ui)zt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function pt(M){let v=n.get(M),k=M.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==M.depthTexture){let J=M.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),J){let $=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,J.removeEventListener("dispose",$)};J.addEventListener("dispose",$),v.__depthDisposeCallback=$}v.__boundDepthTexture=J}if(M.depthTexture&&!v.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Q(v.__webglFramebuffer,M)}else if(k){v.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[J]),v.__webglDepthbuffer[J]===void 0)v.__webglDepthbuffer[J]=i.createRenderbuffer(),ot(v.__webglDepthbuffer[J],M,!1);else{let $=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=v.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),ot(v.__webglDepthbuffer,M,!1);else{let J=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,$)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(M,v,k){let J=n.get(M);v!==void 0&&yt(J.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&pt(M)}function kt(M){let v=M.texture,k=n.get(M),J=n.get(v);M.addEventListener("dispose",T);let $=M.textures,q=M.isWebGLCubeRenderTarget===!0,bt=$.length>1;if(bt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=v.version,a.memory.textures++),q){k.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer[ct]=[];for(let ft=0;ft<v.mipmaps.length;ft++)k.__webglFramebuffer[ct][ft]=i.createFramebuffer()}else k.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer=[];for(let ct=0;ct<v.mipmaps.length;ct++)k.__webglFramebuffer[ct]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(bt)for(let ct=0,ft=$.length;ct<ft;ct++){let Gt=n.get($[ct]);Gt.__webglTexture===void 0&&(Gt.__webglTexture=i.createTexture(),a.memory.textures++)}if(M.samples>0&&zt(M)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ct=0;ct<$.length;ct++){let ft=$[ct];k.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ct]);let Gt=r.convert(ft.format,ft.colorSpace),it=r.convert(ft.type),mt=S(ft.internalFormat,Gt,it,ft.colorSpace,M.isXRRenderTarget===!0),Tt=Bt(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,mt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,k.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),ot(k.__webglDepthRenderbuffer,M,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),At(i.TEXTURE_CUBE_MAP,v);for(let ct=0;ct<6;ct++)if(v.mipmaps&&v.mipmaps.length>0)for(let ft=0;ft<v.mipmaps.length;ft++)yt(k.__webglFramebuffer[ct][ft],M,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,ft);else yt(k.__webglFramebuffer[ct],M,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);f(v)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let ct=0,ft=$.length;ct<ft;ct++){let Gt=$[ct],it=n.get(Gt);e.bindTexture(i.TEXTURE_2D,it.__webglTexture),At(i.TEXTURE_2D,Gt),yt(k.__webglFramebuffer,M,Gt,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,0),f(Gt)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(ct=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,J.__webglTexture),At(ct,v),v.mipmaps&&v.mipmaps.length>0)for(let ft=0;ft<v.mipmaps.length;ft++)yt(k.__webglFramebuffer[ft],M,v,i.COLOR_ATTACHMENT0,ct,ft);else yt(k.__webglFramebuffer,M,v,i.COLOR_ATTACHMENT0,ct,0);f(v)&&u(ct),e.unbindTexture()}M.depthBuffer&&pt(M)}function It(M){let v=M.textures;for(let k=0,J=v.length;k<J;k++){let $=v[k];if(f($)){let q=E(M),bt=n.get($).__webglTexture;e.bindTexture(q,bt),u(q),e.unbindTexture()}}}let ne=[],N=[];function Oe(M){if(M.samples>0){if(zt(M)===!1){let v=M.textures,k=M.width,J=M.height,$=i.COLOR_BUFFER_BIT,q=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(M),ct=v.length>1;if(ct)for(let ft=0;ft<v.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let ft=0;ft<v.length;ft++){if(M.resolveDepthBuffer&&(M.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[ft]);let Gt=n.get(v[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Gt,0)}i.blitFramebuffer(0,0,k,J,0,0,k,J,$,i.NEAREST),l===!0&&(ne.length=0,N.length=0,ne.push(i.COLOR_ATTACHMENT0+ft),M.depthBuffer&&M.resolveDepthBuffer===!1&&(ne.push(q),N.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ne))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let ft=0;ft<v.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,bt.__webglColorRenderbuffer[ft]);let Gt=n.get(v[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,Gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.resolveDepthBuffer===!1&&l){let v=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Bt(M){return Math.min(s.maxSamples,M.samples)}function zt(M){let v=n.get(M);return M.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Et(M){let v=a.render.frame;h.get(M)!==v&&(h.set(M,v),M.update())}function ie(M,v){let k=M.colorSpace,J=M.format,$=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||k!==Hi&&k!==Nn&&(Wt.getTransfer(k)===Kt?(J!==Ke||$!==bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),v}function St(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(c.width=M.naturalWidth||M.width,c.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(c.width=M.displayWidth,c.height=M.displayHeight):(c.width=M.width,c.height=M.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=H,this.setTexture2D=Y,this.setTexture2DArray=G,this.setTexture3D=tt,this.setTextureCube=D,this.rebindTextures=Mt,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=It,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=zt}function P0(i,t){function e(n,s=Nn){let r,a=Wt.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===Jo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_h)return i.BYTE;if(n===xh)return i.SHORT;if(n===gs)return i.UNSIGNED_SHORT;if(n===jo)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===Ms)return i.HALF_FLOAT;if(n===wh)return i.ALPHA;if(n===Mh)return i.RGB;if(n===Ke)return i.RGBA;if(n===Sh)return i.LUMINANCE;if(n===Eh)return i.LUMINANCE_ALPHA;if(n===Ri)return i.DEPTH_COMPONENT;if(n===Ui)return i.DEPTH_STENCIL;if(n===Ah)return i.RED;if(n===Ko)return i.RED_INTEGER;if(n===Th)return i.RG;if(n===$o)return i.RG_INTEGER;if(n===Qo)return i.RGBA_INTEGER;if(n===or||n===lr||n===cr||n===hr)if(a===Kt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ha||n===Ga||n===Wa||n===Xa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qa||n===Ya||n===ja)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qa||n===Ya)return a===Kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ja)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ja||n===Za||n===Ka||n===$a||n===Qa||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ja)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Za)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ka)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$a)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qa)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===to)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===eo)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===no)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===io)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===so)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ro)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ao)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oo)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lo)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ur||n===co||n===ho)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ur)return a===Kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===co)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ho)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ch||n===uo||n===po||n===fo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ur)return r.COMPRESSED_RED_RGTC1_EXT;if(n===uo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===po)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Oi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Io=class extends _e{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},_n=class extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}},L0={type:"move"},fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let f=e.getJointPose(y,n),u=this._getHandJoint(c,y);f!==null&&(u.matrix.fromArray(f.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=f.radius),u.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=h.position.distanceTo(d.position),m=.02,g=.005;c.inputState.pinching&&p>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(L0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _n;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},D0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Po=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new De,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new rn({vertexShader:D0,fragmentShader:N0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new br(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lo=class extends Bn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,p=null,m=null,g=null,y=new Po,f=e.getContextAttributes(),u=null,E=null,S=[],w=[],U=new Xt,R=null,T=new _e;T.viewport=new $t;let C=new _e;C.viewport=new $t;let b=[T,C],_=new Io,A=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let nt=S[X];return nt===void 0&&(nt=new fs,S[X]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(X){let nt=S[X];return nt===void 0&&(nt=new fs,S[X]=nt),nt.getGripSpace()},this.getHand=function(X){let nt=S[X];return nt===void 0&&(nt=new fs,S[X]=nt),nt.getHandSpace()};function F(X){let nt=w.indexOf(X.inputSource);if(nt===-1)return;let yt=S[nt];yt!==void 0&&(yt.update(X.inputSource,X.frame,c||a),yt.dispatchEvent({type:X.type,data:X.inputSource}))}function V(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Y);for(let X=0;X<S.length;X++){let nt=w[X];nt!==null&&(w[X]=null,S[X].disconnect(nt))}A=null,H=null,y.reset(),t.setRenderTarget(u),m=null,p=null,d=null,s=null,E=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Y),f.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(U),s.renderState.layers===void 0){let nt={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new wn(m.framebufferWidth,m.framebufferHeight,{format:Ke,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil})}else{let nt=null,yt=null,ot=null;f.depth&&(ot=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=f.stencil?Ui:Ri,yt=f.stencil?Oi:si);let Q={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};d=new XRWebGLBinding(s,e),p=d.createProjectionLayer(Q),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),E=new wn(p.textureWidth,p.textureHeight,{format:Ke,type:bn,depthTexture:new Mr(p.textureWidth,p.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ft.setContext(s),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function Y(X){for(let nt=0;nt<X.removed.length;nt++){let yt=X.removed[nt],ot=w.indexOf(yt);ot>=0&&(w[ot]=null,S[ot].disconnect(yt))}for(let nt=0;nt<X.added.length;nt++){let yt=X.added[nt],ot=w.indexOf(yt);if(ot===-1){for(let pt=0;pt<S.length;pt++)if(pt>=w.length){w.push(yt),ot=pt;break}else if(w[pt]===null){w[pt]=yt,ot=pt;break}if(ot===-1)break}let Q=S[ot];Q&&Q.connect(yt)}}let G=new O,tt=new O;function D(X,nt,yt){G.setFromMatrixPosition(nt.matrixWorld),tt.setFromMatrixPosition(yt.matrixWorld);let ot=G.distanceTo(tt),Q=nt.projectionMatrix.elements,pt=yt.projectionMatrix.elements,Mt=Q[14]/(Q[10]-1),kt=Q[14]/(Q[10]+1),It=(Q[9]+1)/Q[5],ne=(Q[9]-1)/Q[5],N=(Q[8]-1)/Q[0],Oe=(pt[8]+1)/pt[0],Bt=Mt*N,zt=Mt*Oe,Et=ot/(-N+Oe),ie=Et*-N;if(nt.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ie),X.translateZ(Et),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Q[10]===-1)X.projectionMatrix.copy(nt.projectionMatrix),X.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let St=Mt+Et,M=kt+Et,v=Bt-ie,k=zt+(ot-ie),J=It*kt/M*St,$=ne*kt/M*St;X.projectionMatrix.makePerspective(v,k,J,$,St,M),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function j(X,nt){nt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(nt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let nt=X.near,yt=X.far;y.texture!==null&&(y.depthNear>0&&(nt=y.depthNear),y.depthFar>0&&(yt=y.depthFar)),_.near=C.near=T.near=nt,_.far=C.far=T.far=yt,(A!==_.near||H!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),A=_.near,H=_.far),T.layers.mask=X.layers.mask|2,C.layers.mask=X.layers.mask|4,_.layers.mask=T.layers.mask|C.layers.mask;let ot=X.parent,Q=_.cameras;j(_,ot);for(let pt=0;pt<Q.length;pt++)j(Q[pt],ot);Q.length===2?D(_,T,C):_.projectionMatrix.copy(T.projectionMatrix),et(X,_,ot)};function et(X,nt,yt){yt===null?X.matrix.copy(nt.matrixWorld):(X.matrix.copy(yt.matrixWorld),X.matrix.invert(),X.matrix.multiply(nt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(nt.projectionMatrix),X.projectionMatrixInverse.copy(nt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ys*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(X){l=X,p!==null&&(p.fixedFoveation=X),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=X)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(_)};let rt=null;function At(X,nt){if(h=nt.getViewerPose(c||a),g=nt,h!==null){let yt=h.views;m!==null&&(t.setRenderTargetFramebuffer(E,m.framebuffer),t.setRenderTarget(E));let ot=!1;yt.length!==_.cameras.length&&(_.cameras.length=0,ot=!0);for(let pt=0;pt<yt.length;pt++){let Mt=yt[pt],kt=null;if(m!==null)kt=m.getViewport(Mt);else{let ne=d.getViewSubImage(p,Mt);kt=ne.viewport,pt===0&&(t.setRenderTargetTextures(E,ne.colorTexture,p.ignoreDepthValues?void 0:ne.depthStencilTexture),t.setRenderTarget(E))}let It=b[pt];It===void 0&&(It=new _e,It.layers.enable(pt),It.viewport=new $t,b[pt]=It),It.matrix.fromArray(Mt.transform.matrix),It.matrix.decompose(It.position,It.quaternion,It.scale),It.projectionMatrix.fromArray(Mt.projectionMatrix),It.projectionMatrixInverse.copy(It.projectionMatrix).invert(),It.viewport.set(kt.x,kt.y,kt.width,kt.height),pt===0&&(_.matrix.copy(It.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ot===!0&&_.cameras.push(It)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")){let pt=d.getDepthInformation(yt[0]);pt&&pt.isValid&&pt.texture&&y.init(t,pt,s.renderState)}}for(let yt=0;yt<S.length;yt++){let ot=w[yt],Q=S[yt];ot!==null&&Q!==void 0&&Q.update(ot,nt,c||a)}rt&&rt(X,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}let Ft=new Nh;Ft.setAnimationLoop(At),this.setAnimationLoop=function(X){rt=X},this.dispose=function(){}}},Kn=new sn,O0=new oe;function U0(i,t){function e(f,u){f.matrixAutoUpdate===!0&&f.updateMatrix(),u.value.copy(f.matrix)}function n(f,u){u.color.getRGB(f.fogColor.value,Dh(i)),u.isFog?(f.fogNear.value=u.near,f.fogFar.value=u.far):u.isFogExp2&&(f.fogDensity.value=u.density)}function s(f,u,E,S,w){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(f,u):u.isMeshToonMaterial?(r(f,u),d(f,u)):u.isMeshPhongMaterial?(r(f,u),h(f,u)):u.isMeshStandardMaterial?(r(f,u),p(f,u),u.isMeshPhysicalMaterial&&m(f,u,w)):u.isMeshMatcapMaterial?(r(f,u),g(f,u)):u.isMeshDepthMaterial?r(f,u):u.isMeshDistanceMaterial?(r(f,u),y(f,u)):u.isMeshNormalMaterial?r(f,u):u.isLineBasicMaterial?(a(f,u),u.isLineDashedMaterial&&o(f,u)):u.isPointsMaterial?l(f,u,E,S):u.isSpriteMaterial?c(f,u):u.isShadowMaterial?(f.color.value.copy(u.color),f.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(f,u){f.opacity.value=u.opacity,u.color&&f.diffuse.value.copy(u.color),u.emissive&&f.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(f.map.value=u.map,e(u.map,f.mapTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,e(u.alphaMap,f.alphaMapTransform)),u.bumpMap&&(f.bumpMap.value=u.bumpMap,e(u.bumpMap,f.bumpMapTransform),f.bumpScale.value=u.bumpScale,u.side===Re&&(f.bumpScale.value*=-1)),u.normalMap&&(f.normalMap.value=u.normalMap,e(u.normalMap,f.normalMapTransform),f.normalScale.value.copy(u.normalScale),u.side===Re&&f.normalScale.value.negate()),u.displacementMap&&(f.displacementMap.value=u.displacementMap,e(u.displacementMap,f.displacementMapTransform),f.displacementScale.value=u.displacementScale,f.displacementBias.value=u.displacementBias),u.emissiveMap&&(f.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,f.emissiveMapTransform)),u.specularMap&&(f.specularMap.value=u.specularMap,e(u.specularMap,f.specularMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest);let E=t.get(u),S=E.envMap,w=E.envMapRotation;S&&(f.envMap.value=S,Kn.copy(w),Kn.x*=-1,Kn.y*=-1,Kn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Kn.y*=-1,Kn.z*=-1),f.envMapRotation.value.setFromMatrix4(O0.makeRotationFromEuler(Kn)),f.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=u.reflectivity,f.ior.value=u.ior,f.refractionRatio.value=u.refractionRatio),u.lightMap&&(f.lightMap.value=u.lightMap,f.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,f.lightMapTransform)),u.aoMap&&(f.aoMap.value=u.aoMap,f.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,f.aoMapTransform))}function a(f,u){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,u.map&&(f.map.value=u.map,e(u.map,f.mapTransform))}function o(f,u){f.dashSize.value=u.dashSize,f.totalSize.value=u.dashSize+u.gapSize,f.scale.value=u.scale}function l(f,u,E,S){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,f.size.value=u.size*E,f.scale.value=S*.5,u.map&&(f.map.value=u.map,e(u.map,f.uvTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,e(u.alphaMap,f.alphaMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest)}function c(f,u){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,f.rotation.value=u.rotation,u.map&&(f.map.value=u.map,e(u.map,f.mapTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,e(u.alphaMap,f.alphaMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest)}function h(f,u){f.specular.value.copy(u.specular),f.shininess.value=Math.max(u.shininess,1e-4)}function d(f,u){u.gradientMap&&(f.gradientMap.value=u.gradientMap)}function p(f,u){f.metalness.value=u.metalness,u.metalnessMap&&(f.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,f.metalnessMapTransform)),f.roughness.value=u.roughness,u.roughnessMap&&(f.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,f.roughnessMapTransform)),u.envMap&&(f.envMapIntensity.value=u.envMapIntensity)}function m(f,u,E){f.ior.value=u.ior,u.sheen>0&&(f.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),f.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(f.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,f.sheenColorMapTransform)),u.sheenRoughnessMap&&(f.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,f.sheenRoughnessMapTransform))),u.clearcoat>0&&(f.clearcoat.value=u.clearcoat,f.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(f.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,f.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(f.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Re&&f.clearcoatNormalScale.value.negate())),u.dispersion>0&&(f.dispersion.value=u.dispersion),u.iridescence>0&&(f.iridescence.value=u.iridescence,f.iridescenceIOR.value=u.iridescenceIOR,f.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(f.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,f.iridescenceMapTransform)),u.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),u.transmission>0&&(f.transmission.value=u.transmission,f.transmissionSamplerMap.value=E.texture,f.transmissionSamplerSize.value.set(E.width,E.height),u.transmissionMap&&(f.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,f.transmissionMapTransform)),f.thickness.value=u.thickness,u.thicknessMap&&(f.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=u.attenuationDistance,f.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(f.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(f.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=u.specularIntensity,f.specularColor.value.copy(u.specularColor),u.specularColorMap&&(f.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,f.specularColorMapTransform)),u.specularIntensityMap&&(f.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,u){u.matcap&&(f.matcap.value=u.matcap)}function y(f,u){let E=t.get(u).light;f.referencePosition.value.setFromMatrixPosition(E.matrixWorld),f.nearDistance.value=E.shadow.camera.near,f.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function F0(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,S){let w=S.program;n.uniformBlockBinding(E,w)}function c(E,S){let w=s[E.id];w===void 0&&(g(E),w=h(E),s[E.id]=w,E.addEventListener("dispose",f));let U=S.program;n.updateUBOMapping(E,U);let R=t.render.frame;r[E.id]!==R&&(p(E),r[E.id]=R)}function h(E){let S=d();E.__bindingPointIndex=S;let w=i.createBuffer(),U=E.__size,R=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,U,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,w),w}function d(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(E){let S=s[E.id],w=E.uniforms,U=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let R=0,T=w.length;R<T;R++){let C=Array.isArray(w[R])?w[R]:[w[R]];for(let b=0,_=C.length;b<_;b++){let A=C[b];if(m(A,R,b,U)===!0){let H=A.__offset,F=Array.isArray(A.value)?A.value:[A.value],V=0;for(let Y=0;Y<F.length;Y++){let G=F[Y],tt=y(G);typeof G=="number"||typeof G=="boolean"?(A.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,H+V,A.__data)):G.isMatrix3?(A.__data[0]=G.elements[0],A.__data[1]=G.elements[1],A.__data[2]=G.elements[2],A.__data[3]=0,A.__data[4]=G.elements[3],A.__data[5]=G.elements[4],A.__data[6]=G.elements[5],A.__data[7]=0,A.__data[8]=G.elements[6],A.__data[9]=G.elements[7],A.__data[10]=G.elements[8],A.__data[11]=0):(G.toArray(A.__data,V),V+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(E,S,w,U){let R=E.value,T=S+"_"+w;if(U[T]===void 0)return typeof R=="number"||typeof R=="boolean"?U[T]=R:U[T]=R.clone(),!0;{let C=U[T];if(typeof R=="number"||typeof R=="boolean"){if(C!==R)return U[T]=R,!0}else if(C.equals(R)===!1)return C.copy(R),!0}return!1}function g(E){let S=E.uniforms,w=0,U=16;for(let T=0,C=S.length;T<C;T++){let b=Array.isArray(S[T])?S[T]:[S[T]];for(let _=0,A=b.length;_<A;_++){let H=b[_],F=Array.isArray(H.value)?H.value:[H.value];for(let V=0,Y=F.length;V<Y;V++){let G=F[V],tt=y(G),D=w%U,j=D%tt.boundary,et=D+j;w+=j,et!==0&&U-et<tt.storage&&(w+=U-et),H.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=w,w+=tt.storage}}}let R=w%U;return R>0&&(w+=U-R),E.__size=w,E.__cache={},this}function y(E){let S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=48,S.storage=48):E.isMatrix4?(S.boundary=64,S.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),S}function f(E){let S=E.target;S.removeEventListener("dispose",f);let w=a.indexOf(S.__bindingPointIndex);a.splice(w,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function u(){for(let E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:l,update:c,dispose:u}}var Sr=class{constructor(t={}){let{canvas:e=zd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let g=new Uint32Array(4),y=new Int32Array(4),f=null,u=null,E=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Be,this.toneMapping=Fn,this.toneMappingExposure=1;let w=this,U=!1,R=0,T=0,C=null,b=-1,_=null,A=new $t,H=new $t,F=null,V=new Ht(0),Y=0,G=e.width,tt=e.height,D=1,j=null,et=null,rt=new $t(0,0,G,tt),At=new $t(0,0,G,tt),Ft=!1,X=new bs,nt=!1,yt=!1,ot=new oe,Q=new oe,pt=new O,Mt=new $t,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},It=!1;function ne(){return C===null?D:1}let N=n;function Oe(x,P){return e.getContext(x,P)}try{let x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Yo}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",ht,!1),N===null){let P="webgl2";if(N=Oe(P,x),N===null)throw Oe(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let Bt,zt,Et,ie,St,M,v,k,J,$,q,bt,ct,ft,Gt,it,mt,Tt,Ct,gt,Vt,Nt,Qt,I;function lt(){Bt=new Qm(N),Bt.init(),Nt=new P0(N,Bt),zt=new Ym(N,Bt,t,Nt),Et=new C0(N,Bt),zt.reverseDepthBuffer&&p&&Et.buffers.depth.setReversed(!0),ie=new ng(N),St=new m0,M=new I0(N,Bt,Et,St,zt,Nt,ie),v=new Jm(w),k=new $m(w),J=new lp(N),Qt=new Xm(N,J),$=new tg(N,J,ie,Qt),q=new sg(N,$,J,ie),Ct=new ig(N,zt,M),it=new jm(St),bt=new f0(w,v,k,Bt,zt,Qt,it),ct=new U0(w,St),ft=new y0,Gt=new M0(Bt),Tt=new Wm(w,v,k,Et,q,m,l),mt=new A0(w,q,zt),I=new F0(N,ie,zt,Et),gt=new qm(N,Bt,ie),Vt=new eg(N,Bt,ie),ie.programs=bt.programs,w.capabilities=zt,w.extensions=Bt,w.properties=St,w.renderLists=ft,w.shadowMap=mt,w.state=Et,w.info=ie}lt();let W=new Lo(w,N);this.xr=W,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let x=Bt.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=Bt.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(x){x!==void 0&&(D=x,this.setSize(G,tt,!1))},this.getSize=function(x){return x.set(G,tt)},this.setSize=function(x,P,B=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=x,tt=P,e.width=Math.floor(x*D),e.height=Math.floor(P*D),B===!0&&(e.style.width=x+"px",e.style.height=P+"px"),this.setViewport(0,0,x,P)},this.getDrawingBufferSize=function(x){return x.set(G*D,tt*D).floor()},this.setDrawingBufferSize=function(x,P,B){G=x,tt=P,D=B,e.width=Math.floor(x*B),e.height=Math.floor(P*B),this.setViewport(0,0,x,P)},this.getCurrentViewport=function(x){return x.copy(A)},this.getViewport=function(x){return x.copy(rt)},this.setViewport=function(x,P,B,z){x.isVector4?rt.set(x.x,x.y,x.z,x.w):rt.set(x,P,B,z),Et.viewport(A.copy(rt).multiplyScalar(D).round())},this.getScissor=function(x){return x.copy(At)},this.setScissor=function(x,P,B,z){x.isVector4?At.set(x.x,x.y,x.z,x.w):At.set(x,P,B,z),Et.scissor(H.copy(At).multiplyScalar(D).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(x){Et.setScissorTest(Ft=x)},this.setOpaqueSort=function(x){j=x},this.setTransparentSort=function(x){et=x},this.getClearColor=function(x){return x.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor.apply(Tt,arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha.apply(Tt,arguments)},this.clear=function(x=!0,P=!0,B=!0){let z=0;if(x){let L=!1;if(C!==null){let st=C.texture.format;L=st===Qo||st===$o||st===Ko}if(L){let st=C.texture.type,ut=st===bn||st===si||st===gs||st===Oi||st===Jo||st===Zo,vt=Tt.getClearColor(),_t=Tt.getClearAlpha(),Rt=vt.r,Lt=vt.g,xt=vt.b;ut?(g[0]=Rt,g[1]=Lt,g[2]=xt,g[3]=_t,N.clearBufferuiv(N.COLOR,0,g)):(y[0]=Rt,y[1]=Lt,y[2]=xt,y[3]=_t,N.clearBufferiv(N.COLOR,0,y))}else z|=N.COLOR_BUFFER_BIT}P&&(z|=N.DEPTH_BUFFER_BIT),B&&(z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),ft.dispose(),Gt.dispose(),St.dispose(),v.dispose(),k.dispose(),q.dispose(),Qt.dispose(),I.dispose(),bt.dispose(),W.dispose(),W.removeEventListener("sessionstart",ll),W.removeEventListener("sessionend",cl),Gn.stop()};function Z(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;let x=ie.autoReset,P=mt.enabled,B=mt.autoUpdate,z=mt.needsUpdate,L=mt.type;lt(),ie.autoReset=x,mt.enabled=P,mt.autoUpdate=B,mt.needsUpdate=z,mt.type=L}function ht(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Pt(x){let P=x.target;P.removeEventListener("dispose",Pt),ce(P)}function ce(x){me(x),St.remove(x)}function me(x){let P=St.get(x).programs;P!==void 0&&(P.forEach(function(B){bt.releaseProgram(B)}),x.isShaderMaterial&&bt.releaseShaderCache(x))}this.renderBufferDirect=function(x,P,B,z,L,st){P===null&&(P=kt);let ut=L.isMesh&&L.matrixWorld.determinant()<0,vt=Yh(x,P,B,z,L);Et.setMaterial(z,ut);let _t=B.index,Rt=1;if(z.wireframe===!0){if(_t=$.getWireframeAttribute(B),_t===void 0)return;Rt=2}let Lt=B.drawRange,xt=B.attributes.position,qt=Lt.start*Rt,te=(Lt.start+Lt.count)*Rt;st!==null&&(qt=Math.max(qt,st.start*Rt),te=Math.min(te,(st.start+st.count)*Rt)),_t!==null?(qt=Math.max(qt,0),te=Math.min(te,_t.count)):xt!=null&&(qt=Math.max(qt,0),te=Math.min(te,xt.count));let se=te-qt;if(se<0||se===1/0)return;Qt.setup(L,z,vt,B,_t);let Se,Yt=gt;if(_t!==null&&(Se=J.get(_t),Yt=Vt,Yt.setIndex(Se)),L.isMesh)z.wireframe===!0?(Et.setLineWidth(z.wireframeLinewidth*ne()),Yt.setMode(N.LINES)):Yt.setMode(N.TRIANGLES);else if(L.isLine){let wt=z.linewidth;wt===void 0&&(wt=1),Et.setLineWidth(wt*ne()),L.isLineSegments?Yt.setMode(N.LINES):L.isLineLoop?Yt.setMode(N.LINE_LOOP):Yt.setMode(N.LINE_STRIP)}else L.isPoints?Yt.setMode(N.POINTS):L.isSprite&&Yt.setMode(N.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)Yt.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))Yt.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{let wt=L._multiDrawStarts,on=L._multiDrawCounts,jt=L._multiDrawCount,Ge=_t?J.get(_t).bytesPerElement:1,ci=St.get(z).currentProgram.getUniforms();for(let Ie=0;Ie<jt;Ie++)ci.setValue(N,"_gl_DrawID",Ie),Yt.render(wt[Ie]/Ge,on[Ie])}else if(L.isInstancedMesh)Yt.renderInstances(qt,se,L.count);else if(B.isInstancedBufferGeometry){let wt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,on=Math.min(B.instanceCount,wt);Yt.renderInstances(qt,se,on)}else Yt.render(qt,se)};function Jt(x,P,B){x.transparent===!0&&x.side===Ze&&x.forceSinglePass===!1?(x.side=Re,x.needsUpdate=!0,Es(x,P,B),x.side=kn,x.needsUpdate=!0,Es(x,P,B),x.side=Ze):Es(x,P,B)}this.compile=function(x,P,B=null){B===null&&(B=x),u=Gt.get(B),u.init(P),S.push(u),B.traverseVisible(function(L){L.isLight&&L.layers.test(P.layers)&&(u.pushLight(L),L.castShadow&&u.pushShadow(L))}),x!==B&&x.traverseVisible(function(L){L.isLight&&L.layers.test(P.layers)&&(u.pushLight(L),L.castShadow&&u.pushShadow(L))}),u.setupLights();let z=new Set;return x.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;let st=L.material;if(st)if(Array.isArray(st))for(let ut=0;ut<st.length;ut++){let vt=st[ut];Jt(vt,B,L),z.add(vt)}else Jt(st,B,L),z.add(st)}),S.pop(),u=null,z},this.compileAsync=function(x,P,B=null){let z=this.compile(x,P,B);return new Promise(L=>{function st(){if(z.forEach(function(ut){St.get(ut).currentProgram.isReady()&&z.delete(ut)}),z.size===0){L(x);return}setTimeout(st,10)}Bt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let He=null;function an(x){He&&He(x)}function ll(){Gn.stop()}function cl(){Gn.start()}let Gn=new Nh;Gn.setAnimationLoop(an),typeof self<"u"&&Gn.setContext(self),this.setAnimationLoop=function(x){He=x,W.setAnimationLoop(x),x===null?Gn.stop():Gn.start()},W.addEventListener("sessionstart",ll),W.addEventListener("sessionend",cl),this.render=function(x,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(P),P=W.getCamera()),x.isScene===!0&&x.onBeforeRender(w,x,P,C),u=Gt.get(x,S.length),u.init(P),S.push(u),Q.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),X.setFromProjectionMatrix(Q),yt=this.localClippingEnabled,nt=it.init(this.clippingPlanes,yt),f=ft.get(x,E.length),f.init(),E.push(f),W.enabled===!0&&W.isPresenting===!0){let st=w.xr.getDepthSensingMesh();st!==null&&Fr(st,P,-1/0,w.sortObjects)}Fr(x,P,0,w.sortObjects),f.finish(),w.sortObjects===!0&&f.sort(j,et),It=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,It&&Tt.addToRenderList(f,x),this.info.render.frame++,nt===!0&&it.beginShadows();let B=u.state.shadowsArray;mt.render(B,x,P),nt===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=f.opaque,L=f.transmissive;if(u.setupLights(),P.isArrayCamera){let st=P.cameras;if(L.length>0)for(let ut=0,vt=st.length;ut<vt;ut++){let _t=st[ut];ul(z,L,x,_t)}It&&Tt.render(x);for(let ut=0,vt=st.length;ut<vt;ut++){let _t=st[ut];hl(f,x,_t,_t.viewport)}}else L.length>0&&ul(z,L,x,P),It&&Tt.render(x),hl(f,x,P);C!==null&&(M.updateMultisampleRenderTarget(C),M.updateRenderTargetMipmap(C)),x.isScene===!0&&x.onAfterRender(w,x,P),Qt.resetDefaultState(),b=-1,_=null,S.pop(),S.length>0?(u=S[S.length-1],nt===!0&&it.setGlobalState(w.clippingPlanes,u.state.camera)):u=null,E.pop(),E.length>0?f=E[E.length-1]:f=null};function Fr(x,P,B,z){if(x.visible===!1)return;if(x.layers.test(P.layers)){if(x.isGroup)B=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(P);else if(x.isLight)u.pushLight(x),x.castShadow&&u.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||X.intersectsSprite(x)){z&&Mt.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Q);let ut=q.update(x),vt=x.material;vt.visible&&f.push(x,ut,vt,B,Mt.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||X.intersectsObject(x))){let ut=q.update(x),vt=x.material;if(z&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Mt.copy(x.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Mt.copy(ut.boundingSphere.center)),Mt.applyMatrix4(x.matrixWorld).applyMatrix4(Q)),Array.isArray(vt)){let _t=ut.groups;for(let Rt=0,Lt=_t.length;Rt<Lt;Rt++){let xt=_t[Rt],qt=vt[xt.materialIndex];qt&&qt.visible&&f.push(x,ut,qt,B,Mt.z,xt)}}else vt.visible&&f.push(x,ut,vt,B,Mt.z,null)}}let st=x.children;for(let ut=0,vt=st.length;ut<vt;ut++)Fr(st[ut],P,B,z)}function hl(x,P,B,z){let L=x.opaque,st=x.transmissive,ut=x.transparent;u.setupLightsView(B),nt===!0&&it.setGlobalState(w.clippingPlanes,B),z&&Et.viewport(A.copy(z)),L.length>0&&Ss(L,P,B),st.length>0&&Ss(st,P,B),ut.length>0&&Ss(ut,P,B),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function ul(x,P,B,z){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[z.id]===void 0&&(u.state.transmissionRenderTarget[z.id]=new wn(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?Ms:bn,minFilter:ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Wt.workingColorSpace}));let st=u.state.transmissionRenderTarget[z.id],ut=z.viewport||A;st.setSize(ut.z,ut.w);let vt=w.getRenderTarget();w.setRenderTarget(st),w.getClearColor(V),Y=w.getClearAlpha(),Y<1&&w.setClearColor(16777215,.5),w.clear(),It&&Tt.render(B);let _t=w.toneMapping;w.toneMapping=Fn;let Rt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),u.setupLightsView(z),nt===!0&&it.setGlobalState(w.clippingPlanes,z),Ss(x,B,z),M.updateMultisampleRenderTarget(st),M.updateRenderTargetMipmap(st),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let xt=0,qt=P.length;xt<qt;xt++){let te=P[xt],se=te.object,Se=te.geometry,Yt=te.material,wt=te.group;if(Yt.side===Ze&&se.layers.test(z.layers)){let on=Yt.side;Yt.side=Re,Yt.needsUpdate=!0,dl(se,B,z,Se,Yt,wt),Yt.side=on,Yt.needsUpdate=!0,Lt=!0}}Lt===!0&&(M.updateMultisampleRenderTarget(st),M.updateRenderTargetMipmap(st))}w.setRenderTarget(vt),w.setClearColor(V,Y),Rt!==void 0&&(z.viewport=Rt),w.toneMapping=_t}function Ss(x,P,B){let z=P.isScene===!0?P.overrideMaterial:null;for(let L=0,st=x.length;L<st;L++){let ut=x[L],vt=ut.object,_t=ut.geometry,Rt=z===null?ut.material:z,Lt=ut.group;vt.layers.test(B.layers)&&dl(vt,P,B,_t,Rt,Lt)}}function dl(x,P,B,z,L,st){x.onBeforeRender(w,P,B,z,L,st),x.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),L.onBeforeRender(w,P,B,z,x,st),L.transparent===!0&&L.side===Ze&&L.forceSinglePass===!1?(L.side=Re,L.needsUpdate=!0,w.renderBufferDirect(B,P,z,L,x,st),L.side=kn,L.needsUpdate=!0,w.renderBufferDirect(B,P,z,L,x,st),L.side=Ze):w.renderBufferDirect(B,P,z,L,x,st),x.onAfterRender(w,P,B,z,L,st)}function Es(x,P,B){P.isScene!==!0&&(P=kt);let z=St.get(x),L=u.state.lights,st=u.state.shadowsArray,ut=L.state.version,vt=bt.getParameters(x,L.state,st,P,B),_t=bt.getProgramCacheKey(vt),Rt=z.programs;z.environment=x.isMeshStandardMaterial?P.environment:null,z.fog=P.fog,z.envMap=(x.isMeshStandardMaterial?k:v).get(x.envMap||z.environment),z.envMapRotation=z.environment!==null&&x.envMap===null?P.environmentRotation:x.envMapRotation,Rt===void 0&&(x.addEventListener("dispose",Pt),Rt=new Map,z.programs=Rt);let Lt=Rt.get(_t);if(Lt!==void 0){if(z.currentProgram===Lt&&z.lightsStateVersion===ut)return fl(x,vt),Lt}else vt.uniforms=bt.getUniforms(x),x.onBeforeCompile(vt,w),Lt=bt.acquireProgram(vt,_t),Rt.set(_t,Lt),z.uniforms=vt.uniforms;let xt=z.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(xt.clippingPlanes=it.uniform),fl(x,vt),z.needsLights=Jh(x),z.lightsStateVersion=ut,z.needsLights&&(xt.ambientLightColor.value=L.state.ambient,xt.lightProbe.value=L.state.probe,xt.directionalLights.value=L.state.directional,xt.directionalLightShadows.value=L.state.directionalShadow,xt.spotLights.value=L.state.spot,xt.spotLightShadows.value=L.state.spotShadow,xt.rectAreaLights.value=L.state.rectArea,xt.ltc_1.value=L.state.rectAreaLTC1,xt.ltc_2.value=L.state.rectAreaLTC2,xt.pointLights.value=L.state.point,xt.pointLightShadows.value=L.state.pointShadow,xt.hemisphereLights.value=L.state.hemi,xt.directionalShadowMap.value=L.state.directionalShadowMap,xt.directionalShadowMatrix.value=L.state.directionalShadowMatrix,xt.spotShadowMap.value=L.state.spotShadowMap,xt.spotLightMatrix.value=L.state.spotLightMatrix,xt.spotLightMap.value=L.state.spotLightMap,xt.pointShadowMap.value=L.state.pointShadowMap,xt.pointShadowMatrix.value=L.state.pointShadowMatrix),z.currentProgram=Lt,z.uniformsList=null,Lt}function pl(x){if(x.uniformsList===null){let P=x.currentProgram.getUniforms();x.uniformsList=Pi.seqWithValue(P.seq,x.uniforms)}return x.uniformsList}function fl(x,P){let B=St.get(x);B.outputColorSpace=P.outputColorSpace,B.batching=P.batching,B.batchingColor=P.batchingColor,B.instancing=P.instancing,B.instancingColor=P.instancingColor,B.instancingMorph=P.instancingMorph,B.skinning=P.skinning,B.morphTargets=P.morphTargets,B.morphNormals=P.morphNormals,B.morphColors=P.morphColors,B.morphTargetsCount=P.morphTargetsCount,B.numClippingPlanes=P.numClippingPlanes,B.numIntersection=P.numClipIntersection,B.vertexAlphas=P.vertexAlphas,B.vertexTangents=P.vertexTangents,B.toneMapping=P.toneMapping}function Yh(x,P,B,z,L){P.isScene!==!0&&(P=kt),M.resetTextureUnits();let st=P.fog,ut=z.isMeshStandardMaterial?P.environment:null,vt=C===null?w.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Hi,_t=(z.isMeshStandardMaterial?k:v).get(z.envMap||ut),Rt=z.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Lt=!!B.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),xt=!!B.morphAttributes.position,qt=!!B.morphAttributes.normal,te=!!B.morphAttributes.color,se=Fn;z.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(se=w.toneMapping);let Se=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Yt=Se!==void 0?Se.length:0,wt=St.get(z),on=u.state.lights;if(nt===!0&&(yt===!0||x!==_)){let Ue=x===_&&z.id===b;it.setState(z,x,Ue)}let jt=!1;z.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==on.state.version||wt.outputColorSpace!==vt||L.isBatchedMesh&&wt.batching===!1||!L.isBatchedMesh&&wt.batching===!0||L.isBatchedMesh&&wt.batchingColor===!0&&L.colorTexture===null||L.isBatchedMesh&&wt.batchingColor===!1&&L.colorTexture!==null||L.isInstancedMesh&&wt.instancing===!1||!L.isInstancedMesh&&wt.instancing===!0||L.isSkinnedMesh&&wt.skinning===!1||!L.isSkinnedMesh&&wt.skinning===!0||L.isInstancedMesh&&wt.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&wt.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&wt.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&wt.instancingMorph===!1&&L.morphTexture!==null||wt.envMap!==_t||z.fog===!0&&wt.fog!==st||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==it.numPlanes||wt.numIntersection!==it.numIntersection)||wt.vertexAlphas!==Rt||wt.vertexTangents!==Lt||wt.morphTargets!==xt||wt.morphNormals!==qt||wt.morphColors!==te||wt.toneMapping!==se||wt.morphTargetsCount!==Yt)&&(jt=!0):(jt=!0,wt.__version=z.version);let Ge=wt.currentProgram;jt===!0&&(Ge=Es(z,P,L));let ci=!1,Ie=!1,qi=!1,re=Ge.getUniforms(),tn=wt.uniforms;if(Et.useProgram(Ge.program)&&(ci=!0,Ie=!0,qi=!0),z.id!==b&&(b=z.id,Ie=!0),ci||_!==x){Et.buffers.depth.getReversed()?(ot.copy(x.projectionMatrix),Hd(ot),Gd(ot),re.setValue(N,"projectionMatrix",ot)):re.setValue(N,"projectionMatrix",x.projectionMatrix),re.setValue(N,"viewMatrix",x.matrixWorldInverse);let Mn=re.map.cameraPosition;Mn!==void 0&&Mn.setValue(N,pt.setFromMatrixPosition(x.matrixWorld)),zt.logarithmicDepthBuffer&&re.setValue(N,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&re.setValue(N,"isOrthographic",x.isOrthographicCamera===!0),_!==x&&(_=x,Ie=!0,qi=!0)}if(L.isSkinnedMesh){re.setOptional(N,L,"bindMatrix"),re.setOptional(N,L,"bindMatrixInverse");let Ue=L.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),re.setValue(N,"boneTexture",Ue.boneTexture,M))}L.isBatchedMesh&&(re.setOptional(N,L,"batchingTexture"),re.setValue(N,"batchingTexture",L._matricesTexture,M),re.setOptional(N,L,"batchingIdTexture"),re.setValue(N,"batchingIdTexture",L._indirectTexture,M),re.setOptional(N,L,"batchingColorTexture"),L._colorsTexture!==null&&re.setValue(N,"batchingColorTexture",L._colorsTexture,M));let Yi=B.morphAttributes;if((Yi.position!==void 0||Yi.normal!==void 0||Yi.color!==void 0)&&Ct.update(L,B,Ge),(Ie||wt.receiveShadow!==L.receiveShadow)&&(wt.receiveShadow=L.receiveShadow,re.setValue(N,"receiveShadow",L.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(tn.envMap.value=_t,tn.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&P.environment!==null&&(tn.envMapIntensity.value=P.environmentIntensity),Ie&&(re.setValue(N,"toneMappingExposure",w.toneMappingExposure),wt.needsLights&&jh(tn,qi),st&&z.fog===!0&&ct.refreshFogUniforms(tn,st),ct.refreshMaterialUniforms(tn,z,D,tt,u.state.transmissionRenderTarget[x.id]),Pi.upload(N,pl(wt),tn,M)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Pi.upload(N,pl(wt),tn,M),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&re.setValue(N,"center",L.center),re.setValue(N,"modelViewMatrix",L.modelViewMatrix),re.setValue(N,"normalMatrix",L.normalMatrix),re.setValue(N,"modelMatrix",L.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let Ue=z.uniformsGroups;for(let Mn=0,Sn=Ue.length;Mn<Sn;Mn++){let ml=Ue[Mn];I.update(ml,Ge),I.bind(ml,Ge)}}return Ge}function jh(x,P){x.ambientLightColor.needsUpdate=P,x.lightProbe.needsUpdate=P,x.directionalLights.needsUpdate=P,x.directionalLightShadows.needsUpdate=P,x.pointLights.needsUpdate=P,x.pointLightShadows.needsUpdate=P,x.spotLights.needsUpdate=P,x.spotLightShadows.needsUpdate=P,x.rectAreaLights.needsUpdate=P,x.hemisphereLights.needsUpdate=P}function Jh(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(x,P,B){St.get(x.texture).__webglTexture=P,St.get(x.depthTexture).__webglTexture=B;let z=St.get(x);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=B===void 0,z.__autoAllocateDepthBuffer||Bt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(x,P){let B=St.get(x);B.__webglFramebuffer=P,B.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(x,P=0,B=0){C=x,R=P,T=B;let z=!0,L=null,st=!1,ut=!1;if(x){let _t=St.get(x);if(_t.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(N.FRAMEBUFFER,null),z=!1;else if(_t.__webglFramebuffer===void 0)M.setupRenderTarget(x);else if(_t.__hasExternalTextures)M.rebindTextures(x,St.get(x.texture).__webglTexture,St.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let xt=x.depthTexture;if(_t.__boundDepthTexture!==xt){if(xt!==null&&St.has(xt)&&(x.width!==xt.image.width||x.height!==xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");M.setupDepthRenderbuffer(x)}}let Rt=x.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(ut=!0);let Lt=St.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Lt[P])?L=Lt[P][B]:L=Lt[P],st=!0):x.samples>0&&M.useMultisampledRTT(x)===!1?L=St.get(x).__webglMultisampledFramebuffer:Array.isArray(Lt)?L=Lt[B]:L=Lt,A.copy(x.viewport),H.copy(x.scissor),F=x.scissorTest}else A.copy(rt).multiplyScalar(D).floor(),H.copy(At).multiplyScalar(D).floor(),F=Ft;if(Et.bindFramebuffer(N.FRAMEBUFFER,L)&&z&&Et.drawBuffers(x,L),Et.viewport(A),Et.scissor(H),Et.setScissorTest(F),st){let _t=St.get(x.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+P,_t.__webglTexture,B)}else if(ut){let _t=St.get(x.texture),Rt=P||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,_t.__webglTexture,B||0,Rt)}b=-1},this.readRenderTargetPixels=function(x,P,B,z,L,st,ut){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=St.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ut!==void 0&&(vt=vt[ut]),vt){Et.bindFramebuffer(N.FRAMEBUFFER,vt);try{let _t=x.texture,Rt=_t.format,Lt=_t.type;if(!zt.textureFormatReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!zt.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=x.width-z&&B>=0&&B<=x.height-L&&N.readPixels(P,B,z,L,Nt.convert(Rt),Nt.convert(Lt),st)}finally{let _t=C!==null?St.get(C).__webglFramebuffer:null;Et.bindFramebuffer(N.FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(x,P,B,z,L,st,ut){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=St.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ut!==void 0&&(vt=vt[ut]),vt){let _t=x.texture,Rt=_t.format,Lt=_t.type;if(!zt.textureFormatReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!zt.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(P>=0&&P<=x.width-z&&B>=0&&B<=x.height-L){Et.bindFramebuffer(N.FRAMEBUFFER,vt);let xt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,xt),N.bufferData(N.PIXEL_PACK_BUFFER,st.byteLength,N.STREAM_READ),N.readPixels(P,B,z,L,Nt.convert(Rt),Nt.convert(Lt),0);let qt=C!==null?St.get(C).__webglFramebuffer:null;Et.bindFramebuffer(N.FRAMEBUFFER,qt);let te=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Vd(N,te,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,xt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,st),N.deleteBuffer(xt),N.deleteSync(te),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(x,P=null,B=0){x.isTexture!==!0&&(hs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),P=arguments[0]||null,x=arguments[1]);let z=Math.pow(2,-B),L=Math.floor(x.image.width*z),st=Math.floor(x.image.height*z),ut=P!==null?P.x:0,vt=P!==null?P.y:0;M.setTexture2D(x,0),N.copyTexSubImage2D(N.TEXTURE_2D,B,0,0,ut,vt,L,st),Et.unbindTexture()},this.copyTextureToTexture=function(x,P,B=null,z=null,L=0){x.isTexture!==!0&&(hs("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,x=arguments[1],P=arguments[2],L=arguments[3]||0,B=null);let st,ut,vt,_t,Rt,Lt,xt,qt,te,se=x.isCompressedTexture?x.mipmaps[L]:x.image;B!==null?(st=B.max.x-B.min.x,ut=B.max.y-B.min.y,vt=B.isBox3?B.max.z-B.min.z:1,_t=B.min.x,Rt=B.min.y,Lt=B.isBox3?B.min.z:0):(st=se.width,ut=se.height,vt=se.depth||1,_t=0,Rt=0,Lt=0),z!==null?(xt=z.x,qt=z.y,te=z.z):(xt=0,qt=0,te=0);let Se=Nt.convert(P.format),Yt=Nt.convert(P.type),wt;P.isData3DTexture?(M.setTexture3D(P,0),wt=N.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(M.setTexture2DArray(P,0),wt=N.TEXTURE_2D_ARRAY):(M.setTexture2D(P,0),wt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,P.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,P.unpackAlignment);let on=N.getParameter(N.UNPACK_ROW_LENGTH),jt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Ge=N.getParameter(N.UNPACK_SKIP_PIXELS),ci=N.getParameter(N.UNPACK_SKIP_ROWS),Ie=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,se.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,se.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,_t),N.pixelStorei(N.UNPACK_SKIP_ROWS,Rt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Lt);let qi=x.isDataArrayTexture||x.isData3DTexture,re=P.isDataArrayTexture||P.isData3DTexture;if(x.isRenderTargetTexture||x.isDepthTexture){let tn=St.get(x),Yi=St.get(P),Ue=St.get(tn.__renderTarget),Mn=St.get(Yi.__renderTarget);Et.bindFramebuffer(N.READ_FRAMEBUFFER,Ue.__webglFramebuffer),Et.bindFramebuffer(N.DRAW_FRAMEBUFFER,Mn.__webglFramebuffer);for(let Sn=0;Sn<vt;Sn++)qi&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,St.get(x).__webglTexture,L,Lt+Sn),x.isDepthTexture?(re&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,St.get(P).__webglTexture,L,te+Sn),N.blitFramebuffer(_t,Rt,st,ut,xt,qt,st,ut,N.DEPTH_BUFFER_BIT,N.NEAREST)):re?N.copyTexSubImage3D(wt,L,xt,qt,te+Sn,_t,Rt,st,ut):N.copyTexSubImage2D(wt,L,xt,qt,te+Sn,_t,Rt,st,ut);Et.bindFramebuffer(N.READ_FRAMEBUFFER,null),Et.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else re?x.isDataTexture||x.isData3DTexture?N.texSubImage3D(wt,L,xt,qt,te,st,ut,vt,Se,Yt,se.data):P.isCompressedArrayTexture?N.compressedTexSubImage3D(wt,L,xt,qt,te,st,ut,vt,Se,se.data):N.texSubImage3D(wt,L,xt,qt,te,st,ut,vt,Se,Yt,se):x.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,L,xt,qt,st,ut,Se,Yt,se.data):x.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,L,xt,qt,se.width,se.height,Se,se.data):N.texSubImage2D(N.TEXTURE_2D,L,xt,qt,st,ut,Se,Yt,se);N.pixelStorei(N.UNPACK_ROW_LENGTH,on),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,jt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ge),N.pixelStorei(N.UNPACK_SKIP_ROWS,ci),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ie),L===0&&P.generateMipmaps&&N.generateMipmap(wt),Et.unbindTexture()},this.copyTextureToTexture3D=function(x,P,B=null,z=null,L=0){return x.isTexture!==!0&&(hs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,z=arguments[1]||null,x=arguments[2],P=arguments[3],L=arguments[4]||0),hs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(x,P,B,z,L)},this.initRenderTarget=function(x){St.get(x).__webglFramebuffer===void 0&&M.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?M.setTextureCube(x,0):x.isData3DTexture?M.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?M.setTexture2DArray(x,0):M.setTexture2D(x,0),Et.unbindTexture()},this.resetState=function(){R=0,T=0,C=null,Et.reset(),Qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Wt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Wt._getUnpackColorSpace()}};var Er=class extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ai=class extends Vn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},lh=new oe,Do=new vs,sr=new Fi,rr=new O,zi=class extends Ne{constructor(t=new Ve,e=new ai){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sr.copy(n.boundingSphere),sr.applyMatrix4(s),sr.radius+=r,t.ray.intersectsSphere(sr)===!1)return;lh.copy(s).invert(),Do.copy(t.ray).applyMatrix4(lh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let p=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let g=p,y=m;g<y;g++){let f=c.getX(g);rr.fromBufferAttribute(d,f),ch(rr,f,l,s,t,e,this)}}else{let p=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let g=p,y=m;g<y;g++)rr.fromBufferAttribute(d,g),ch(rr,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ch(i,t,e,n,s,r,a){let o=Do.distanceSqToPoint(i);if(o<e){let l=new O;Do.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ar=class extends De{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ws=class i extends Ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new O,p=new O,m=[],g=[],y=[],f=[];for(let u=0;u<=n;u++){let E=[],S=u/n,w=0;u===0&&a===0?w=.5/e:u===n&&l===Math.PI&&(w=-.5/e);for(let U=0;U<=e;U++){let R=U/e;d.x=-t*Math.cos(s+R*r)*Math.sin(a+S*o),d.y=t*Math.cos(a+S*o),d.z=t*Math.sin(s+R*r)*Math.sin(a+S*o),g.push(d.x,d.y,d.z),p.copy(d).normalize(),y.push(p.x,p.y,p.z),f.push(R+w,1-S),E.push(c++)}h.push(E)}for(let u=0;u<n;u++)for(let E=0;E<e;E++){let S=h[u][E+1],w=h[u][E],U=h[u+1][E],R=h[u+1][E+1];(u!==0||a>0)&&m.push(S,w,R),(u!==n-1||l<Math.PI)&&m.push(w,U,R)}this.setIndex(m),this.setAttribute("position",new ze(g,3)),this.setAttribute("normal",new ze(y,3)),this.setAttribute("uv",new ze(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Tr=class extends Vn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rh,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ar(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function k0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Vi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},No=class extends Vi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uc,endingEnd:uc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case dc:r=t,o=2*e-n;break;case pc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case dc:a=t,l=2*n-e;break;case pc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,m=this._weightNext,g=(n-e)/(s-e),y=g*g,f=y*g,u=-p*f+2*p*y-p*g,E=(1+p)*f+(-1.5-2*p)*y+(-.5+p)*g+1,S=(-1-m)*f+(1.5+m)*y+.5*g,w=m*f-m*y;for(let U=0;U!==o;++U)r[U]=u*a[h+U]+E*a[c+U]+S*a[l+U]+w*a[d+U];return r}},Oo=class extends Vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*d+a[l+p]*h;return r}},Uo=class extends Vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Qe=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ar(e,this.TimeBufferType),this.values=ar(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ar(t.times,Array),values:ar(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new No(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case dr:e=this.InterpolantFactoryMethodDiscrete;break;case mo:e=this.InterpolantFactoryMethodLinear;break;case ta:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return mo;case this.InterpolantFactoryMethodSmooth:return ta}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&k0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ta,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,p=d-n,m=d+n;for(let g=0;g!==n;++g){let y=e[d+g];if(y!==e[p+g]||y!==e[m+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,p=a*n;for(let m=0;m!==n;++m)e[p+m]=e[d+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Qe.prototype.TimeBufferType=Float32Array;Qe.prototype.ValueBufferType=Float32Array;Qe.prototype.DefaultInterpolation=mo;var oi=class extends Qe{constructor(t,e,n){super(t,e,n)}};oi.prototype.ValueTypeName="bool";oi.prototype.ValueBufferType=Array;oi.prototype.DefaultInterpolation=dr;oi.prototype.InterpolantFactoryMethodLinear=void 0;oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fo=class extends Qe{};Fo.prototype.ValueTypeName="color";var ko=class extends Qe{};ko.prototype.ValueTypeName="number";var Bo=class extends Vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)zn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Cr=class extends Qe{InterpolantFactoryMethodLinear(t){return new Bo(this.times,this.values,this.getValueSize(),t)}};Cr.prototype.ValueTypeName="quaternion";Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var li=class extends Qe{constructor(t,e,n){super(t,e,n)}};li.prototype.ValueTypeName="string";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=dr;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var zo=class extends Qe{};zo.prototype.ValueTypeName="vector";var Vo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=c.length;d<p;d+=2){let m=c[d],g=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},B0=new Vo,Ho=class{constructor(t){this.manager=t!==void 0?t:B0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ho.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rr=class extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var Ta=new oe,hh=new O,uh=new O,Go=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bs,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;hh.setFromMatrixPosition(t.matrixWorld),e.position.copy(hh),uh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(uh),e.updateMatrixWorld(),Ta.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ta),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ta)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var dh=new oe,cs=new O,Ca=new O,Wo=class extends Go{constructor(){super(new _e(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Xt(4,2),this._viewportCount=6,this._viewports=[new $t(2,1,1,1),new $t(0,1,1,1),new $t(3,1,1,1),new $t(1,1,1,1),new $t(3,0,1,1),new $t(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),cs.setFromMatrixPosition(t.matrixWorld),n.position.copy(cs),Ca.copy(n.position),Ca.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ca),n.updateMatrixWorld(),s.makeTranslation(-cs.x,-cs.y,-cs.z),dh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dh)}},Ir=class extends Rr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Wo}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}};var Pr=class extends Rr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Lr=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ph(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=ph();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function ph(){return performance.now()}var il="\\[\\]\\.:\\/",z0=new RegExp("["+il+"]","g"),sl="[^"+il+"]",V0="[^"+il.replace("\\.","")+"]",H0=/((?:WC+[\/:])*)/.source.replace("WC",sl),G0=/(WCOD+)?/.source.replace("WCOD",V0),W0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sl),X0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sl),q0=new RegExp("^"+H0+G0+W0+X0+"$"),Y0=["material","materials","bones","map"],Xo=class{constructor(t,e,n){let s=n||ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(z0,"")}static parseTrackName(t){let e=q0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Y0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ae.Composite=Xo;ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ae.prototype.GetterByBindingType=[ae.prototype._getValue_direct,ae.prototype._getValue_array,ae.prototype._getValue_arrayElement,ae.prototype._getValue_toArray];ae.prototype.SetterByBindingTypeAndVersioning=[[ae.prototype._setValue_direct,ae.prototype._setValue_direct_setNeedsUpdate,ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_array,ae.prototype._setValue_array_setNeedsUpdate,ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_arrayElement,ae.prototype._setValue_arrayElement_setNeedsUpdate,ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_fromArray,ae.prototype._setValue_fromArray_setNeedsUpdate,ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xy=new Float32Array(1);var fh=new oe,Dr=class{constructor(t,e,n=0,s=1/0){this.ray=new vs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new _s,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return fh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fh),this}intersectObject(t,e=!0,n=[]){return qo(t,this,n,e),n.sort(mh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)qo(t[s],this,n,e);return n.sort(mh),n}};function mh(i,t){return i.distance-t.distance}function qo(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)qo(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yo);function zh(){let i=new Sr({antialias:!0,alpha:!0});i.setPixelRatio(Math.min(devicePixelRatio,2)),i.setSize(innerWidth,innerHeight);let t=new Er,e=new _e(50,innerWidth/innerHeight,.1,100);e.position.z=10,t.add(new Pr("#ffffff",.6));let n=new Ir("#ffffff",1.5,0,0);n.position.set(10,10,10),t.add(n);let s=new _n;t.add(s);let r=We.map(D=>{let j=Math.round(12+D.radius*8),et=new Ce(new ws(D.radius,64,64),new Tr({color:D.color,emissive:D.color,emissiveIntensity:.4,transparent:!0,opacity:.06,side:Ze,depthWrite:!1})),rt=new Ce(new ws(D.radius,j,j),new ki({color:D.color,wireframe:!0,transparent:!0,opacity:.25,depthWrite:!1}));return et.renderOrder=rt.renderOrder=-D.radius,s.add(et,rt),{section:D,glow:et,wire:rt,offset:Math.random()*10}}),a=Z0(),o=new Float32Array(100*3);for(let D=0;D<100;D++){let j=D/100*Math.PI*2;o[D*3]=4*Math.cos(j),o[D*3+1]=4*Math.sin(j),o[D*3+2]=0}let l=new Ve;l.setAttribute("position",new Me(o,3));let c=new ai({size:.3,map:a,transparent:!0,opacity:.15,depthWrite:!1}),h=new ai({size:.08,map:a,transparent:!0,opacity:.9,depthWrite:!1}),d=gl.map((D,j)=>{let et=new _n;return et.add(new zi(l,c)),et.add(new zi(l,h)),et.rotation.x=el.degToRad(D),et.userData.speed=.1+.02*j,s.add(et),et}),p=Array.from({length:As},()=>{let D=Math.random()*Math.PI*2,j=Math.acos(2*Math.random()-1);return{dir:new O().setFromSphericalCoords(1,j,D),speed:.1+.1*Math.random(),offset:Math.random()*100}}),m=new Float32Array(As*3),g=new Ve;g.setAttribute("position",new Me(m,3));let y=new zi(g,new ai({size:.12,map:a,transparent:!0,opacity:.9,depthWrite:!1,blending:ms}));y.frustumCulled=!1,s.add(y);let f=new Dr,u=new Xt,E=new O(0,0,0),S=[...We].sort((D,j)=>D.radius-j.radius);function w(D,j){u.x=D/innerWidth*2-1,u.y=-(j/innerHeight)*2+1,f.setFromCamera(u,e);let et=f.ray.distanceToPoint(E);return S.find(rt=>rt.radius>=et)??null}let U=Cs();function R(){U=Cs();for(let D of r)D.color=ji(D.section,We),D.glow.material.color.set(D.color),D.glow.material.emissive.set(D.color);for(let D of[c,h])D.color.set(U.dots.color);c.opacity=U.dots.halo,h.opacity=U.dots.core,y.material.blending=U.additiveSparks?ms:Un,y.material.needsUpdate=!0}R(),Rs(R);function T(D){for(let{section:j,glow:et,wire:rt,offset:At,color:Ft}of r){let X=ln?1:1+.008*Math.sin(2*D+At);et.scale.setScalar(X),rt.scale.setScalar(X);let nt=j===Zt.hovered;rt.material.color.set(nt?U.hot:Ft),rt.material.opacity=U.wire[nt?1:0],et.material.opacity=U.glow[nt?1:0],et.material.emissiveIntensity=nt?1.5+.3*Math.sin(10*D):.4}}function C(D){for(let j of d)j.rotation.z=D*j.userData.speed}function b(D){let j=Zt.hovered;if(y.visible=j!==null,!!j){y.material.color.set(ji(j,We));for(let et=0;et<As;et++){let rt=p[et],At=j.radius+(D*rt.speed+rt.offset)%yl;m[et*3]=rt.dir.x*At,m[et*3+1]=rt.dir.y*At,m[et*3+2]=rt.dir.z*At}g.attributes.position.needsUpdate=!0}}let _=new O(0,0,10),A=new O,H=new O;function F(D){let j=Zt.current;if(j){let rt=j.radius*3.2+1.5,At=Math.tan(el.degToRad(e.fov/2))*rt*e.aspect,Ft=e.aspect>1?At*.5:0;_.set(Ft,0,rt),A.set(Ft,0,0)}else _.set(0,0,10),A.set(Zt.mouse.x*.5,Zt.mouse.y*.5,0);let et=1-Math.exp(-3*D);e.position.lerp(_,et),H.lerp(A,et),e.lookAt(H)}let V=new Lr,Y=ln?0:1;function G(){let D=V.getDelta(),j=V.elapsedTime;s.rotation.y=Y*.1*j+Zt.spin.y,s.rotation.x=Y*.05*j+Zt.spin.x,T(j),C(j),b(j),F(D),i.render(t,e),requestAnimationFrame(G)}function tt(){e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix(),i.setSize(innerWidth,innerHeight)}return{canvas:i.domElement,sectionAt:w,resize:tt,start:G}}function Z0(){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d"),n=64/2,s=e.createRadialGradient(n,n,0,n,n,n);return s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.3,"rgba(255,255,255,0.8)"),s.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=s,e.fillRect(0,0,64,64),new Ar(t)}function Vh(i){let t=null,e=s=>s.target.closest(_l)!==null;function n(s){Zt.mouse.x=s.clientX/innerWidth*2-1,Zt.mouse.y=-(s.clientY/innerHeight)*2+1;let r=Jl(s.target);r?Zt.hovered=r:e(s)?Zt.hovered=null:Zt.hovered=i.sectionAt(s.clientX,s.clientY),document.body.style.cursor=Zt.hovered?"pointer":""}addEventListener("pointerdown",s=>{e(s)||!s.isPrimary||(t={id:s.pointerId,lastX:s.clientX,lastY:s.clientY,moved:0},s.pointerType!=="mouse"&&n(s))}),addEventListener("pointermove",s=>{if(t&&s.pointerId===t.id){let r=s.clientX-t.lastX,a=s.clientY-t.lastY;t.lastX=s.clientX,t.lastY=s.clientY,t.moved+=Math.abs(r)+Math.abs(a),Zt.spin.y+=r*kr,Zt.spin.x+=a*kr}(s.pointerType==="mouse"||t)&&n(s)}),addEventListener("pointerup",s=>{if(!t||s.pointerId!==t.id)return;let r=t.moved<=vl*(s.pointerType==="mouse"?1:2);if(t=null,s.pointerType!=="mouse"&&(Zt.hovered=null),!r||e(s))return;let a=i.sectionAt(s.clientX,s.clientY);!a||a===Zt.current?Ns():ss(a)}),addEventListener("pointercancel",()=>{t=null,Zt.hovered=null}),i.canvas.style.touchAction="none"}var K="https://archive.org/download/musopen-chopin/",Hn=[["Allegro de concert Op. 46 in A major",K+"Allegro%20de%20Concert%20Op.%2046%20in%20A%20Major.mp3",760],["Ballade no. 1, Op. 23",K+"Ballade%20no.%201%20-%20Op.%2023.mp3",613],["Ballade no. 2, Op. 38",K+"Ballade%20no.%202%20-%20Op.%2038.mp3",494],["Ballade no. 3, Op. 47",K+"Ballade%20no.%203%20-%20Op.%2047.mp3",507],["Ballade no. 4, Op. 52",K+"Ballade%20no.%204%20-%20Op.%2052.mp3",762],["Canon in F minor",K+"Canon%20in%20F%20minor.mp3",43],["Fantasie Impromptu Op. 66",K+"Fantasie%20Impromptu%20Op.%2066.mp3",326],["Fantasy Op. 49 in F minor",K+"Fantasy%20Op.%2049%20in%20F%20minor.mp3",738],["Fugue in A minor B. 144",K+"Fugue%20in%20A%20minor%20B.%20144.mp3",160],["Grande Valse Brilliante Op. 18 in E flat major",K+"Grande%20Valse%20Brilliante%20Op.18%20In%20E%20flat%20major.mp3",319],["Impromptu no. 1, Op. 29",K+"Impromptu%20no.%201%20-%20Op.%2029.mp3",280],["Impromptu no. 2, Op. 36",K+"Impromptu%20no.%202%20-%20Op.%2036.mp3",367],["Impromptu no. 3, Op. 51",K+"Impromptu%20no.%203%20-%20Op.%2051.mp3",388],["Mazurka Op. 7 no. 3 in F minor",K+"Mazurka%20Op.%207%20no.%203%20in%20F%20minor.mp3",148],["Mazurka Op. 7 no. 4 in A flat major",K+"Mazurka%20Op.%207%20no.%204%20in%20A%20flat%20major.mp3",74],["Mazurka Op. 17 no. 3 in A flat major",K+"Mazurka%20Op.%2017%20no.%203%20in%20A%20flat%20major.mp3",246],["Mazurka Op. 17 no. 4 in A minor",K+"Mazurka%20Op.%2017%20no.%204%20in%20A%20minor.mp3",299],["Mazurka Op. 24 no. 2 in C major",K+"Mazurka%20Op.%2024%20no.%202%20in%20C%20major.mp3",132],["Mazurka Op. 24 no. 3 in A flat major",K+"Mazurka%20Op.%2024%20no.%203%20in%20A%20flat%20major.mp3",155],["Mazurka Op. 24 no. 4 in B flat minor",K+"Mazurka%20Op.%2024%20no.%204%20in%20B%20flat%20minor.mp3",288],["Mazurka Op. 50 no. 1 in G major",K+"Mazurka%20Op.%2050%20no.%201%20in%20G%20major.mp3",171],["Mazurka Op. 50 no. 2 in A flat major",K+"Mazurka%20Op.%2050%20no.%202%20in%20A%20flat%20major.mp3",198],["Mazurka Op. 50 no. 3 in C sharp minor",K+"Mazurka%20Op.%2050%20no.%203%20in%20C%20sharp%20minor.mp3",360],["Mazurka Op. 56 no. 1 in B major",K+"Mazurka%20Op.%2056%20no.%201%20in%20B%20major.mp3",317],["Mazurka Op. 56 no. 2 in C major",K+"Mazurka%20Op.%2056%20no.%202%20in%20C%20major.mp3",112],["Mazurka Op. 56 no. 3 in C minor",K+"Mazurka%20Op.%2056%20no.%203%20in%20C%20minor.mp3",374],["Mazurka Op. 59 no. 1 in A minor",K+"Mazurka%20Op.%2059%20no.%201%20in%20A%20minor.mp3",262],["Mazurka Op. 59 no. 2 in A flat major",K+"Mazurka%20Op.%2059%20no.%202%20in%20A%20flat%20major.mp3",166],["Mazurka Op. 59 no. 3 in F sharp minor",K+"Mazurka%20Op.%2059%20no.%203%20in%20F%20sharp%20minor.mp3",219],["Nocturne B. 49 in C sharp minor 'Lento con gran espressione'",K+"Nocturne%20B.%2049%20in%20C%20sharp%20minor%20%27Lento%20con%20gran%20espressione%27%20%281%29.mp3",238],["Nocturne B. 49 in C sharp minor 'Lento con gran espressione' (second recording)",K+"Nocturne%20B.%2049%20in%20C%20sharp%20minor%20%27Lento%20con%20gran%20espressione%27%20%282%29.mp3",225],["Nocturne B. 108 in C minor",K+"Nocturne%20B.%20108%20in%20C%20minor.mp3",193],["Nocturne Op. 9 no. 1 in B flat minor",K+"NocturneOp.9No.1InBFlatMinor.mp3",337],["Nocturne Op. 9 no. 2 in E flat major",K+"Nocturne%20Op.%209%20no.%202%20in%20E%20flat%20major.mp3",276],["Nocturne Op. 9 no. 2 in E flat major (second recording)",K+"NocturneOp9No2.mp3",271],["Nocturne Op. 9 no. 3",K+"NocturneOp.9No.3.mp3",417],["Nocturne Op. 15 no. 1 in F major",K+"Nocturne%20Op.%2015%20no.%201%20In%20F%20major.mp3",305],["Nocturne Op. 27 no. 1 in C sharp minor",K+"Nocturne%20Op.%2027%20no.%201%20in%20C%20sharp%20minor.mp3",352],["Nocturne Op. 27 no. 2 in D flat major",K+"NocturneOp27No2.mp3",377],["Nocturne Op. 32 no. 1 in B major",K+"Nocturne%20Op.%2032%20no.%201%20in%20B%20major.mp3",301],["Nocturne Op. 32 no. 2 in A flat major",K+"Nocturne%20Op.%2032%20no.%202%20in%20A%20flat%20major.mp3",343],["Nocturne Op. 48 no. 1 in C minor",K+"Nocturne%20Op.%2048%20no.%201%20in%20C%20minor.mp3",379],["Nocturne Op. 48 no. 2 in F sharp minor",K+"Nocturne%20Op.%2048%20no.%202%20in%20F%20sharp%20minor.mp3",496],["Nocturne Op. 55 no. 1 in F minor",K+"Nocturne%20Op.%2055%20no.%201%20in%20F%20minor.mp3",316],["Nocturne Op. 55 no. 2 in E flat major",K+"Nocturne%20Op.%2055%20no.%202%20in%20E%20flat%20major.mp3",309],["Nocturne Op. 62 no. 2 in E major",K+"Nocturne%20Op.%2062%20no.%202%20in%20E%20major.mp3",339],["Nocturne Op. 72 no. 1 in E minor",K+"NocturneOp.72No.1InEMinor.mp3",272],["Polonaise B. 1 in G minor",K+"PolonaiseB.1InGMinor.mp3",236],["Polonaise B. 5 in A flat major",K+"PolonaiseB.5InAFlatMajor.mp3",294],["Polonaise B. 6 in G sharp minor",K+"PolonaiseB.6InG-sharpMinor.mp3",421],["Polonaise B. 13 in B flat minor",K+"PolonaiseB.13InBFlatMinor.mp3",349],["Polonaise B. 36 in G flat major",K+"PolonaiseB.36InG-flatMajor.mp3",482],["Polonaise Op. 26 no. 1",K+"PolonaiseOp.26No.1.mp3",508],["Polonaise Op. 26 no. 2",K+"PolonaiseOp.26No.2.mp3",480],["Polonaise Op. 40 no. 2 in C minor",K+"Polonaise%20no.5%20-%20Op.40%20no.2_%20C-minor.mp3",290],["Polonaise Op. 53 in A flat major 'Heroic'",K+"PolonaiseOp.53InAFlatMajorheroic.mp3",438],["Polonaise Op. 71 no. 1 in D minor",K+"PolonaiseOp.71No.1InDMinor.mp3",363],["Polonaise Op. 71 no. 2 in B flat major",K+"PolonaiseOp.71No.2InBFlatMajor.mp3",502],["Prelude Op. 28 no. 1",K+"Prelude%20Op.%2028%20no.%201.mp3",40],["Prelude Op. 28 no. 3",K+"Prelude%20Op.%2028%20no.3.mp3",58],["Prelude Op. 28 no. 5",K+"Prelude%20Op.%2028%20no.%205.mp3",39],["Prelude Op. 28 no. 6",K+"Prelude%20Op.%2028%20no.%206.mp3",108],["Prelude Op. 28 no. 7",K+"Prelude%20Op.%2028%20no.%207.mp3",155],["Prelude Op. 28 no. 9",K+"Prelude%20Op.%2028%20no.%209.mp3",79],["Prelude Op. 28 no. 10",K+"Prelude%20Op.%2028%20no.%2010.mp3",32],["Prelude Op. 28 no. 11",K+"Prelude%20Op.%2028%20no.%2011.mp3",47],["Prelude Op. 28 no. 12",K+"Prelude%20Op.%2028%20no.%2012.mp3",76],["Prelude Op. 28 no. 13",K+"Prelude%20Op.%2028%20no.%2013.mp3",167],["Prelude Op. 28 no. 14",K+"Prelude%20Op.%2028%20no.%2014.mp3",32],["Prelude Op. 28 no. 15",K+"Prelude%20Op.%2028%20no.%2015.mp3",295],["Prelude Op. 28 no. 16",K+"Prelude%20Op.%2028%20no.%2016.mp3",75],["Prelude Op. 28 no. 17",K+"Prelude%20Op.%2028%20no.%2017.mp3",180],["Prelude Op. 28 no. 18",K+"Prelude%20Op.%2028%20no.%2018.mp3",77],["Prelude Op. 28 no. 19",K+"Prelude%20Op.%2028%20no.%2019.mp3",257],["Prelude Op. 28 no. 21",K+"Prelude%20Op.%2028%20no.%2021.mp3",115],["Prelude Op. 28 no. 22",K+"Prelude%20Op.%2028%20no.%2022.mp3",57],["Prelude Op. 28 no. 23",K+"Prelude%20Op.%2028%20no.%2023.mp3",61],["Prelude Op. 28 no. 24",K+"Prelude%20Op.%2028%20no.%2024.mp3",157],["Sonata for Piano and Cello in G minor, Op. 65: I. Allegro moderato",K+"Sonata%20for%20Piano%20and%20Cello%20in%20G%20Minor%2C%20Op.%2065%20-%20I.%20Allegro%20Moderato.mp3",662],["Sonata for Piano and Cello in G minor, Op. 65: II. Scherzo",K+"Sonata%20for%20Piano%20and%20Cello%20in%20G%20Minor%2C%20Op.%2065%20-%20II.%20Scherzo.mp3",281],["Sonata for Piano and Cello in G minor, Op. 65: III. Largo",K+"Sonata%20for%20Piano%20and%20Cello%20in%20G%20Minor%2C%20Op.%2065%20-%20III.%20Largo.mp3",218],["Sonata for Piano and Cello in G minor, Op. 65: IV. Finale. Allegro",K+"Sonata%20for%20Piano%20and%20Cello%20in%20G%20Minor%2C%20Op.%2065%20-%20IV.%20Finale.%20Allegro.mp3",379],["Tarantelle Op. 43",K+"TarantelleOp.43.mp3",197],["Valse",K+"Valse.mp3",130],["Valse m\xE9lancolique, 'Le Regret' (Charles Mayer Op. 332)",K+"ValseMlancoliqueleRegretcharlesMayerOp.332.mp3",153],["Variations for flute and piano",K+"Variations%20for%20flute%20and%20piano.mp3",289],["Variations in A major 'Souvenir de Paganini' B. 37",K+"VariationsInAMajorsouvenirDePaganiniB.37.mp3",208],["Waltz B. 21 in A flat major",K+"WaltzB.21InAFlatMajor.mp3",118],["Waltz B. 46 in E flat major",K+"WaltzB.46InEFlatMajor.mp3",143],["Waltz B. 56 in E minor",K+"WaltzB.56InEMinor.mp3",175],["Waltz B. 133 in E flat major",K+"Waltz%20B.%20133%20in%20E%20flat%20major.mp3",105],["Waltz no. 18 in E flat major (posth.)",K+"Waltz%20no.%2018%20-%20op.%20posth%3A%20Eb-major.mp3",105],["Waltz no. 19 in A minor (posth.)",K+"Waltz%20no.%2019%20-%20op.%20posth%3A%20A%20minor.mp3",131],["Waltz Op. 34 no. 2 in A minor",K+"WaltzOp.34No.2InAMinor.mp3",303],["Waltz Op. 34 no. 3 in F major",K+"WaltzOp.34No.3InFMajor.mp3",126],["Waltz Op. 64 no. 1 in D flat major",K+"Waltz%20Op.%2064%20no.%201%20in%20D%20flat%20major.mp3",107],["Waltz Op. 64 no. 2 in C sharp minor",K+"Waltz%20Op.%2064%20no.%202%20in%20C%20sharp%20minor.mp3",230],["Waltz Op. 64 no. 3 in A flat major",K+"Waltz%20no.8%20-%20Op.64%20no.3_%20Ab-major.mp3",184],["Waltz Op. 69 no. 1 in A flat major",K+"Waltz%20Op.%2069%20no.%201%20in%20A%20flat%20major.mp3",248],["Waltz Op. 69 no. 2 in B minor",K+"Waltz%20Op.%2069%20no.%202%20in%20B%20minor.mp3",215],["Waltz Op. 70 no. 1 in G flat major",K+"Waltz%20Op.%2070%20no.%201%20in%20G%20flat%20major.mp3",100],["Waltz Op. 70 no. 2 in F minor",K+"Waltz%20Op.%2070%20no.%202%20in%20F%20minor.mp3",185],["Waltz Op. 70 no. 3 in D flat major",K+"Waltz%20Op.%2070%20no.%203%20in%20D%20flat%20major.mp3",170],["Wiosna ('Spring')",K+"Wiosna.mp3",86]].map(([i,t,e])=>({title:i,src:t,seconds:e}));var Gh=.6,Hh=92,Wh="player-track",ol={play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg>',pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13M16 5.5v13"/></svg>'};function K0(){try{let i=localStorage.getItem(Wh),t=Number(i);return i!==null&&Number.isInteger(t)&&t>=0&&t<Hn.length?t:Hh}catch{return Hh}}function $0(i){try{localStorage.setItem(Wh,String(i))}catch{}}function Q0(i,t){i.volume=0,i.addEventListener("playing",()=>{let e=Date.now(),n=setInterval(()=>{let s=Math.min(1,(Date.now()-e)/t);i.volume=Gh*s,s===1&&clearInterval(n)},40)},{once:!0})}function Xh(){let i=document.createElement("div");i.id="player",i.innerHTML=`
    <ol class="player-list" id="player-list" hidden aria-label="Playlist"></ol>
    <div class="player-bar">
      <button type="button" class="player-btn player-play" data-act="play" aria-label="Play">${ol.play}</button>
      <button type="button" class="player-title" aria-expanded="false" aria-controls="player-list">
        <span class="player-name"></span>
      </button>
      <span class="player-progress" aria-hidden="true"><span></span></span>
    </div>`,document.body.append(i);let t=i.querySelector(".player-list"),e=i.querySelector(".player-play"),n=i.querySelector(".player-title"),s=i.querySelector(".player-name"),r=i.querySelector(".player-progress span");t.innerHTML=Hn.map((y,f)=>`<li><button type="button" data-i="${f}">${y.title}</button></li>`).join("");let a=K0(),o=null;function l(){let y=Hn[a];s.textContent=y.title,n.title=y.title,t.querySelectorAll("button").forEach(f=>f.toggleAttribute("aria-current",Number(f.dataset.i)===a))}function c(y){i.classList.toggle("playing",y),e.innerHTML=y?ol.pause:ol.play,e.setAttribute("aria-label",y?"Pause":"Play")}function h(){return o||(o=new Audio,o.preload="none",o.volume=Gh,o.addEventListener("ended",()=>d(a+1)),o.addEventListener("play",()=>c(!0)),o.addEventListener("pause",()=>{c(!1),i.classList.remove("loading")}),o.addEventListener("waiting",()=>i.classList.add("loading")),o.addEventListener("playing",()=>i.classList.remove("loading")),o.addEventListener("timeupdate",()=>{let y=o.duration||Hn[a].seconds;r.style.transform=`scaleX(${y?o.currentTime/y:0})`}),o.addEventListener("error",()=>{i.classList.remove("loading"),(!o.paused||i.classList.contains("playing"))&&d(a+1)}),o)}function d(y,f=!0){a=(y+Hn.length)%Hn.length,$0(a),l(),r.style.transform="scaleX(0)";let u=h();u.src=Hn[a].src,f&&u.play().catch(()=>c(!1))}function p(){let y=h();if(!y.src){d(a);return}y.paused?y.play().catch(()=>c(!1)):y.pause()}function m(y){t.hidden=!y,n.setAttribute("aria-expanded",String(y)),y&&t.querySelector("[aria-current]")?.scrollIntoView({block:"center"})}i.addEventListener("click",y=>{let f=y.target.closest("button");if(f){if(y.detail>0&&f.blur(),f.dataset.i){d(Number(f.dataset.i)),m(!1);return}if(f===n){m(t.hidden);return}f.dataset.act==="play"&&p()}}),document.addEventListener("keydown",y=>{y.key==="Escape"&&!t.hidden&&(m(!1),n.focus())}),document.addEventListener("keydown",y=>{y.code!=="Space"||y.repeat||y.ctrlKey||y.metaKey||y.altKey||y.target.closest?.("button, a, input, textarea, select, video, audio, [contenteditable]")||(y.preventDefault(),p())}),document.addEventListener("pointerdown",y=>{!t.hidden&&!i.contains(y.target)&&m(!1)});let g=!1;addEventListener("pointerup",y=>{g||!y.isPrimary||(g=!0,!(i.contains(y.target)||o)&&(d(a),Q0(o,2e3)))}),l()}Ul(We);document.documentElement.dataset.started="true";oc();Ml();Xh();var Xi=null;try{Xi=zh()}catch(i){console.warn("3D disabled: WebGL is not available.",i),document.body.classList.add("no-webgl")}Xi&&(document.body.prepend(Xi.canvas),Vh(Xi),addEventListener("resize",Xi.resize),Xi.start());var ty=new URLSearchParams(location.search).get("open"),qh=We.find(i=>i.name===ty);qh&&ss(qh);})();
