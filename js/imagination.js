// ================================================================
// IMAGINATION: wallpapers and photos that inspire me.
//
// Add a picture by adding one object to PIECES. They're shown in this order
// (top of the list = first on the wall), so the World Seed stays first.
//   image    path from the site root. Put the file in images/imagination/,
//            e.g. "images/imagination/world-seed.jpg"
//   title    a short name
//   alt      what's in the picture, for screen readers
//   note     why it stays with me (optional, a sentence or two)
//   threads  the ideas it carries, e.g. ["origin", "light"]. Pictures that
//            share a thread are shown as connected; that's the point of the
//            page: seeing what keeps pulling at me, not just what I saved.
//   added    "YYYY-MM-DD"
//   source   where it's from (optional link)
//
// Every picture needs a small copy in images/imagination/thumbs/ with the
// same file name (about 480px wide). The wall and the map load those; the
// full picture loads only when one is opened. Make one with:
//   sips -Z 480 images/imagination/NAME.jpg --out images/imagination/thumbs/NAME.jpg
//
// A plain script, not a module, so the pages also work opened from disk
// (file://), where browsers won't run modules. It sets window.Imagination.
//
// Pages: imagination/index.html (draft C · Field, live) and the other two
// drafts in practice/imagination/ (A · Drift, B · Threads). Add ?demo to any of them to fill the wall
// with stand-in cards and see how it flows with more pictures.
// ================================================================

(() => {
const PIECES = [
  { image: "images/imagination/world-seed.jpg", title: "The World Seed",
    alt: "Two hands holding a glowing golden egg",
    threads: ["sword art online"], added: "2026-11-28" },
  // Yours, added by hand
  { image: "images/imagination/cardinal-system-operating-aincrad-sao.jpg", title: "Cardinal System Operating Aincrad SAO", threads: ["sword art online"], added: "2026-11-28" },
  { image: "images/imagination/curse-of-the-abyss-layer1.jpg", title: "Curse of the Abyss Layer 1", threads: ["made in abyss"], added: "2026-11-28" },
  { image: "images/imagination/curse-of-the-abyss-layer2.jpg", title: "Curse of the Abyss Layer 2", threads: ["made in abyss"], added: "2026-11-28" },
  { image: "images/imagination/curse-of-the-abyss-layer4.jpg", title: "Curse of the Abyss Layer 4", threads: ["made in abyss"], added: "2026-11-28" },
  { image: "images/imagination/curse-of-the-abyss-layer5.jpg", title: "Curse of the Abyss Layer 5", threads: ["made in abyss"], added: "2026-11-28" },
  { image: "images/imagination/game-master-sao.jpg", title: "Game Master SAO", threads: ["sword art online"], added: "2026-11-28" },
  { image: "images/imagination/kayaba-akihiko.jpg", title: "Kayaba Akihiko", threads: ["sword art online"], added: "2026-11-28" },
  { image: "images/imagination/kayaba-akihiko-researcher.jpg", title: "Kayaba Akihiko Researcher", threads: ["sword art online"], added: "2026-11-28" },
  { image: "images/imagination/made-in-abyss-nanachi-childhood.jpg", title: "Made in Abyss Nanachi Childhood", threads: ["made in abyss"], added: "2026-11-28" },
  { image: "images/imagination/made-in-abyss-reg-enters-flower-field.jpg", title: "Made in Abyss Reg Enters Flower Field", threads: ["made in abyss"], added: "2026-11-28" },
  { image: "images/imagination/made-in-abyss-reg-helping-kiwi.jpg", title: "Made in Abyss Reg Helping Kiwi", threads: ["made in abyss"], added: "2026-11-28" },
  { image: "images/imagination/made-in-abyss-reg-slumbering-in-forest.jpg", title: "Made in Abyss Reg Slumbering in Forest", threads: ["made in abyss"], added: "2026-11-28" },
  { image: "images/imagination/made-in-abyss-riko-reg-see-sunrise.jpg", title: "Made in Abyss Riko Reg See Sunrise", threads: ["made in abyss"], added: "2026-11-28" },
  { image: "images/imagination/made-in-abyss-riko-says-hi-to-villager.jpg", title: "Made in Abyss Riko Says Hi to Villager", threads: ["made in abyss"], added: "2026-11-28" },
  { image: "images/imagination/made-in-abyss-shiggy-orphanage.jpg", title: "Made in Abyss Shiggy Orphanage", threads: ["made in abyss"], added: "2026-11-28" },
  { image: "images/imagination/made-in-abyss-tomorrow.jpg", title: "Made in Abyss Tomorrow", threads: ["made in abyss"], added: "2026-11-28" },
  // From x.com/feranno_, newest first. note = the post's own words
  { image: "images/imagination/shikamaru-playing-shogi.jpg", title: "Shikamaru Playing Shogi", threads: ["naruto"], added: "2026-11-11", note: "Shikamaru / Naruto",
    source: "https://x.com/feranno_/status/2120462253170585751" },
  { image: "images/imagination/lucas-museum-gallery-1.jpg", title: "Lucas Museum Gallery 1", threads: ["lucas museum"], added: "2026-11-07",
    source: "https://x.com/feranno_/status/2119335781559050245" },
  { image: "images/imagination/lucas-museum-gallery-2.jpg", title: "Lucas Museum Gallery 2", threads: ["lucas museum"], added: "2026-11-07",
    source: "https://x.com/feranno_/status/2119335781559050245" },
  { image: "images/imagination/lucas-museum-gallery-3.jpg", title: "Lucas Museum Gallery 3", threads: ["lucas museum"], added: "2026-11-07",
    source: "https://x.com/feranno_/status/2119335781559050245" },
  { image: "images/imagination/lucas-museum-hall-1.jpg", title: "Lucas Museum Hall 1", threads: ["lucas museum"], added: "2026-11-07",
    source: "https://x.com/feranno_/status/2119335207295967449" },
  { image: "images/imagination/lucas-museum-hall-2.jpg", title: "Lucas Museum Hall 2", threads: ["lucas museum"], added: "2026-11-07",
    source: "https://x.com/feranno_/status/2119335207295967449" },
  { image: "images/imagination/lucas-museum-comic-art-wall-1.jpg", title: "Lucas Museum Comic Art Wall 1", threads: ["lucas museum"], added: "2026-11-07",
    source: "https://x.com/feranno_/status/2119335141504172467" },
  { image: "images/imagination/lucas-museum-comic-art-wall-2.jpg", title: "Lucas Museum Comic Art Wall 2", threads: ["lucas museum"], added: "2026-11-07",
    source: "https://x.com/feranno_/status/2119335141504172467" },
  { image: "images/imagination/darth-vader-costume.jpg", title: "Darth Vader Costume", threads: ["lucas museum", "star wars"], added: "2026-11-07",
    source: "https://x.com/feranno_/status/2119334379134779723" },
  { image: "images/imagination/akira-life-sized-figure.jpg", title: "Akira Life Sized Figure", threads: ["lucas museum"], added: "2026-11-07", note: "akira life-sized figure, pikachu in a hat, one piece scroll, tribute to akira",
    source: "https://x.com/feranno_/status/2119333931032142210" },
  { image: "images/imagination/pikachu-in-a-van-gogh-hat.jpg", title: "Pikachu in a Van Gogh Hat", threads: ["lucas museum"], added: "2026-11-07", note: "akira life-sized figure, pikachu in a hat, one piece scroll, tribute to akira",
    source: "https://x.com/feranno_/status/2119333931032142210" },
  { image: "images/imagination/one-piece-scroll.jpg", title: "One Piece Scroll", threads: ["lucas museum"], added: "2026-11-07", note: "akira life-sized figure, pikachu in a hat, one piece scroll, tribute to akira",
    source: "https://x.com/feranno_/status/2119333931032142210" },
  { image: "images/imagination/akira-tribute-motorcycle.jpg", title: "Akira Tribute Motorcycle", threads: ["lucas museum"], added: "2026-11-07", note: "akira life-sized figure, pikachu in a hat, one piece scroll, tribute to akira",
    source: "https://x.com/feranno_/status/2119333931032142210" },
  { image: "images/imagination/lucas-museum-photography-1.jpg", title: "Lucas Museum Photography 1", threads: ["lucas museum"], added: "2026-11-07", note: "photography",
    source: "https://x.com/feranno_/status/2119333122898853993" },
  { image: "images/imagination/lucas-museum-photography-2.jpg", title: "Lucas Museum Photography 2", threads: ["lucas museum"], added: "2026-11-07", note: "photography",
    source: "https://x.com/feranno_/status/2119333122898853993" },
  { image: "images/imagination/lucas-museum-photography-3.jpg", title: "Lucas Museum Photography 3", threads: ["lucas museum"], added: "2026-11-07", note: "photography",
    source: "https://x.com/feranno_/status/2119333122898853993" },
  { image: "images/imagination/lucas-museum-photography-4.jpg", title: "Lucas Museum Photography 4", threads: ["lucas museum"], added: "2026-11-07", note: "photography",
    source: "https://x.com/feranno_/status/2119333122898853993" },
  { image: "images/imagination/ali-standing-over-liston.jpg", title: "Ali Standing Over Liston", threads: ["lucas museum"], added: "2026-11-07",
    source: "https://x.com/feranno_/status/2119332964928737399" },
  { image: "images/imagination/photographing-maxfield-parrish-ecstasy-1.jpg", title: "Photographing Maxfield Parrish Ecstasy 1", threads: ["lucas museum"], added: "2026-11-07", note: "she took a photo of maxfield parrish's ecstasy",
    source: "https://x.com/feranno_/status/2119332732191003073" },
  { image: "images/imagination/photographing-maxfield-parrish-ecstasy-2.jpg", title: "Photographing Maxfield Parrish Ecstasy 2", threads: ["lucas museum"], added: "2026-11-07", note: "she took a photo of maxfield parrish's ecstasy",
    source: "https://x.com/feranno_/status/2119332732191003073" },
  { image: "images/imagination/maxfield-parrish-ecstasy.jpg", title: "Maxfield Parrish Ecstasy", threads: ["lucas museum"], added: "2026-11-07", note: "she took a photo of maxfield parrish's ecstasy",
    source: "https://x.com/feranno_/status/2119332732191003073" },
  { image: "images/imagination/maxfield-parrish-landscape-1.jpg", title: "Maxfield Parrish Landscape 1", threads: ["lucas museum"], added: "2026-11-07",
    source: "https://x.com/feranno_/status/2119332201712259498" },
  { image: "images/imagination/maxfield-parrish-landscape-2.jpg", title: "Maxfield Parrish Landscape 2", threads: ["lucas museum"], added: "2026-11-07",
    source: "https://x.com/feranno_/status/2119332201712259498" },
  { image: "images/imagination/humpty-dumpty-and-winnie-the-pooh.jpg", title: "Humpty Dumpty and Winnie the Pooh", threads: ["lucas museum"], added: "2026-11-07", note: "humpty dumpty, and winnie the pooh",
    source: "https://x.com/feranno_/status/2119331976276816382" },
  { image: "images/imagination/winnie-the-pooh-shepard-drawing-1.jpg", title: "Winnie the Pooh Shepard Drawing 1", threads: ["lucas museum"], added: "2026-11-07", note: "humpty dumpty, and winnie the pooh",
    source: "https://x.com/feranno_/status/2119331976276816382" },
  { image: "images/imagination/winnie-the-pooh-shepard-drawing-2.jpg", title: "Winnie the Pooh Shepard Drawing 2", threads: ["lucas museum"], added: "2026-11-07", note: "humpty dumpty, and winnie the pooh",
    source: "https://x.com/feranno_/status/2119331976276816382" },
  { image: "images/imagination/winnie-the-pooh-shepard-drawing-3.jpg", title: "Winnie the Pooh Shepard Drawing 3", threads: ["lucas museum"], added: "2026-11-07", note: "humpty dumpty, and winnie the pooh",
    source: "https://x.com/feranno_/status/2119331976276816382" },
  { image: "images/imagination/the-three-little-pigs-cover.jpg", title: "The Three Little Pigs Cover", threads: ["lucas museum"], added: "2026-11-07",
    source: "https://x.com/feranno_/status/2119330911879901253" },
  { image: "images/imagination/man-in-the-surf-painting-1.jpg", title: "Man in the Surf Painting 1", threads: ["lucas museum"], added: "2026-11-07", note: "i had no clue what was going on in this painting",
    source: "https://x.com/feranno_/status/2119330839050019102" },
  { image: "images/imagination/man-in-the-surf-painting-2.jpg", title: "Man in the Surf Painting 2", threads: ["lucas museum"], added: "2026-11-07", note: "i had no clue what was going on in this painting",
    source: "https://x.com/feranno_/status/2119330839050019102" },
  { image: "images/imagination/observing-a-man-watching-a-painting-1.jpg", title: "Observing a Man Watching a Painting 1", threads: ["lucas museum"], added: "2026-11-07", note: "observing a man watching a painting",
    source: "https://x.com/feranno_/status/2119330696225604006" },
  { image: "images/imagination/observing-a-man-watching-a-painting-2.jpg", title: "Observing a Man Watching a Painting 2", threads: ["lucas museum"], added: "2026-11-07", note: "observing a man watching a painting",
    source: "https://x.com/feranno_/status/2119330696225604006" },
  { image: "images/imagination/observing-a-man-watching-a-painting-3.jpg", title: "Observing a Man Watching a Painting 3", threads: ["lucas museum"], added: "2026-11-07", note: "observing a man watching a painting",
    source: "https://x.com/feranno_/status/2119330696225604006" },
  { image: "images/imagination/riders-on-horseback-painting.jpg", title: "Riders on Horseback Painting", threads: ["lucas museum"], added: "2026-11-07",
    source: "https://x.com/feranno_/status/2119330131516993950" },
  { image: "images/imagination/crowd-scene-painting.jpg", title: "Crowd Scene Painting", threads: ["lucas museum"], added: "2026-11-07",
    source: "https://x.com/feranno_/status/2119330131516993950" },
  { image: "images/imagination/sepia-interior-photograph.jpg", title: "Sepia Interior Photograph", threads: ["lucas museum"], added: "2026-11-07",
    source: "https://x.com/feranno_/status/2119330131516993950" },
  { image: "images/imagination/woman-reading-in-yellow-painting.jpg", title: "Woman Reading in Yellow Painting", threads: ["lucas museum"], added: "2026-11-07",
    source: "https://x.com/feranno_/status/2119330131516993950" },
  { image: "images/imagination/astro-boy-original-art.jpg", title: "Astro Boy Original Art", threads: ["lucas museum"], added: "2026-11-07", note: "manga, beginning with osamu tezuka's astroboy, on display included original artwork of akira",
    source: "https://x.com/feranno_/status/2119329830160506979" },
  { image: "images/imagination/lucas-museum-manga-gallery.jpg", title: "Lucas Museum Manga Gallery", threads: ["lucas museum"], added: "2026-11-07", note: "manga, beginning with osamu tezuka's astroboy, on display included original artwork of akira",
    source: "https://x.com/feranno_/status/2119329830160506979" },
  { image: "images/imagination/kamen-rider-original-art.jpg", title: "Kamen Rider Original Art", threads: ["lucas museum"], added: "2026-11-07", note: "manga, beginning with osamu tezuka's astroboy, on display included original artwork of akira",
    source: "https://x.com/feranno_/status/2119329830160506979" },
  { image: "images/imagination/ultraman-original-art.jpg", title: "Ultraman Original Art", threads: ["lucas museum"], added: "2026-11-07", note: "manga, beginning with osamu tezuka's astroboy, on display included original artwork of akira",
    source: "https://x.com/feranno_/status/2119329830160506979" },
  { image: "images/imagination/princess-leia-figure.jpg", title: "Princess Leia Figure", threads: ["lucas museum", "star wars"], added: "2026-11-07", note: "some pretty cool life sized figures of princess leia, luke skywalker, and a couple other characters",
    source: "https://x.com/feranno_/status/2119328966825979991" },
  { image: "images/imagination/luke-skywalker-and-landspeeder.jpg", title: "Luke Skywalker and Landspeeder", threads: ["lucas museum", "star wars"], added: "2026-11-07", note: "some pretty cool life sized figures of princess leia, luke skywalker, and a couple other characters",
    source: "https://x.com/feranno_/status/2119328966825979991" },
  { image: "images/imagination/stormtrooper-figures.jpg", title: "Stormtrooper Figures", threads: ["lucas museum", "star wars"], added: "2026-11-07", note: "some pretty cool life sized figures of princess leia, luke skywalker, and a couple other characters",
    source: "https://x.com/feranno_/status/2119328966825979991" },
  { image: "images/imagination/star-wars-gallery.jpg", title: "Star Wars Gallery", threads: ["lucas museum", "star wars"], added: "2026-11-07", note: "some pretty cool life sized figures of princess leia, luke skywalker, and a couple other characters",
    source: "https://x.com/feranno_/status/2119328966825979991" },
  { image: "images/imagination/darth-vader-r2-d2-c-3po-gallery.jpg", title: "Darth Vader R2 D2 C-3PO Gallery", threads: ["lucas museum", "star wars"], added: "2026-11-07", note: "star wars - so i checked the descriptions R2-D2, C-3PO, Darth Vader",
    source: "https://x.com/feranno_/status/2119328208382493015" },
  { image: "images/imagination/r2-d2-and-c-3po.jpg", title: "R2 D2 and C-3PO", threads: ["lucas museum", "star wars"], added: "2026-11-07", note: "star wars - so i checked the descriptions R2-D2, C-3PO, Darth Vader",
    source: "https://x.com/feranno_/status/2119328208382493015" },
  { image: "images/imagination/star-wars-starfighter-model.jpg", title: "Star Wars Starfighter Model", threads: ["lucas museum", "star wars"], added: "2026-11-07", note: "star wars - so i checked the descriptions R2-D2, C-3PO, Darth Vader",
    source: "https://x.com/feranno_/status/2119328208382493015" },
  { image: "images/imagination/millennium-falcon-model.jpg", title: "Millennium Falcon Model", threads: ["lucas museum", "star wars"], added: "2026-11-07", note: "star wars - so i checked the descriptions R2-D2, C-3PO, Darth Vader",
    source: "https://x.com/feranno_/status/2119328208382493015" },
  { image: "images/imagination/shadow-artist-1920.jpg", title: "Shadow Artist 1920", threads: ["lucas museum"], added: "2026-11-07", note: "shadow artist (1920)",
    source: "https://x.com/feranno_/status/2119326527070630265" },
  { image: "images/imagination/norman-rockwell-boys-on-a-log.jpg", title: "Norman Rockwell Boys on a Log", threads: ["lucas museum"], added: "2026-11-07", note: "Norman Rockwell",
    source: "https://x.com/feranno_/status/2119326208437694838" },
  { image: "images/imagination/norman-rockwell-soda-fountain.jpg", title: "Norman Rockwell Soda Fountain", threads: ["lucas museum"], added: "2026-11-07", note: "Norman Rockwell",
    source: "https://x.com/feranno_/status/2119326208437694838" },
  { image: "images/imagination/norman-rockwell-open-doorway.jpg", title: "Norman Rockwell Open Doorway", threads: ["lucas museum"], added: "2026-11-07", note: "Norman Rockwell",
    source: "https://x.com/feranno_/status/2119326208437694838" },
  { image: "images/imagination/norman-rockwell-girl-at-the-window.jpg", title: "Norman Rockwell Girl at the Window", threads: ["lucas museum"], added: "2026-11-07", note: "Norman Rockwell",
    source: "https://x.com/feranno_/status/2119326208437694838" },
  { image: "images/imagination/sleeping-man-and-girl-painting.jpg", title: "Sleeping Man and Girl Painting", threads: ["lucas museum"], added: "2026-11-07",
    source: "https://x.com/feranno_/status/2119326033543635051" },
  { image: "images/imagination/woman-and-child-cooking-painting.jpg", title: "Woman and Child Cooking Painting", threads: ["lucas museum"], added: "2026-11-07",
    source: "https://x.com/feranno_/status/2119326033543635051" },
  { image: "images/imagination/children-in-bed-painting.jpg", title: "Children in Bed Painting", threads: ["lucas museum"], added: "2026-11-07",
    source: "https://x.com/feranno_/status/2119326033543635051" },
  { image: "images/imagination/factory-line-painting.jpg", title: "Factory Line Painting", threads: ["lucas museum"], added: "2026-11-07",
    source: "https://x.com/feranno_/status/2119326033543635051" },
  { image: "images/imagination/teacher-and-classroom-painting.jpg", title: "Teacher and Classroom Painting", threads: ["lucas museum"], added: "2026-11-07",
    source: "https://x.com/feranno_/status/2119325889263710422" },
  { image: "images/imagination/girls-dressing-up-painting.jpg", title: "Girls Dressing Up Painting", threads: ["lucas museum"], added: "2026-11-07",
    source: "https://x.com/feranno_/status/2119325889263710422" },
  { image: "images/imagination/family-kitchen-painting.jpg", title: "Family Kitchen Painting", threads: ["lucas museum"], added: "2026-11-07",
    source: "https://x.com/feranno_/status/2119325889263710422" },
  { image: "images/imagination/dogs-playing-poker.jpg", title: "Dogs Playing Poker", threads: ["lucas museum"], added: "2026-11-07",
    source: "https://x.com/feranno_/status/2119325889263710422" },
  { image: "images/imagination/city-at-night-painting.jpg", title: "City at Night Painting", threads: ["lucas museum"], added: "2026-11-07",
    source: "https://x.com/feranno_/status/2119325801263079820" },
  { image: "images/imagination/ballet-dancer-painting.jpg", title: "Ballet Dancer Painting", threads: ["lucas museum"], added: "2026-11-07",
    source: "https://x.com/feranno_/status/2119325801263079820" },
  { image: "images/imagination/boy-and-dog-in-the-snow.jpg", title: "Boy and Dog in the Snow", threads: ["lucas museum"], added: "2026-11-07",
    source: "https://x.com/feranno_/status/2119325801263079820" },
  { image: "images/imagination/organ-grinder-painting.jpg", title: "Organ Grinder Painting", threads: ["lucas museum"], added: "2026-11-07",
    source: "https://x.com/feranno_/status/2119325801263079820" },
  { image: "images/imagination/space-battle-painting.jpg", title: "Space Battle Painting", threads: ["lucas museum"], added: "2026-11-07", note: "some of my fav paintings from visiting the lucas museum today",
    source: "https://x.com/feranno_/status/2119325687442219064" },
  { image: "images/imagination/starship-under-manhattan-bridge-painting.jpg", title: "Starship Under Manhattan Bridge Painting", threads: ["lucas museum"], added: "2026-11-07", note: "some of my fav paintings from visiting the lucas museum today",
    source: "https://x.com/feranno_/status/2119325687442219064" },
  { image: "images/imagination/warriors-painting.jpg", title: "Warriors Painting", threads: ["lucas museum"], added: "2026-11-07", note: "some of my fav paintings from visiting the lucas museum today",
    source: "https://x.com/feranno_/status/2119325687442219064" },
  { image: "images/imagination/boxer-portrait-painting.jpg", title: "Boxer Portrait Painting", threads: ["lucas museum"], added: "2026-11-07", note: "some of my fav paintings from visiting the lucas museum today",
    source: "https://x.com/feranno_/status/2119325687442219064" },
  { image: "images/imagination/mccarthy-quad-at-night-1.jpg", title: "Mccarthy Quad at Night 1", threads: ["everyday"], added: "2026-11-06", note: "mccarthy quad at night",
    source: "https://x.com/feranno_/status/2118971007554007257" },
  { image: "images/imagination/mccarthy-quad-at-night-2.jpg", title: "Mccarthy Quad at Night 2", threads: ["everyday"], added: "2026-11-06", note: "mccarthy quad at night",
    source: "https://x.com/feranno_/status/2118971007554007257" },
  { image: "images/imagination/sunset-after-dinner-at-surawon.jpg", title: "Sunset After Dinner at Surawon", threads: ["everyday"], added: "2026-11-06", note: "dinner with Tim at Surawon",
    source: "https://x.com/feranno_/status/2118632317107531832" },
  { image: "images/imagination/creme-brulee-and-pistachio-ice-cream.jpg", title: "Creme Brulee and Pistachio Ice Cream", threads: ["everyday"], added: "2026-11-03", note: "creme brulee and pistachio ice cream that i got during las vegas race",
    source: "https://x.com/feranno_/status/2117869165608595464" },
  { image: "images/imagination/trigun-wolfwood-fallen-cross.jpg", title: "Trigun Wolfwood Fallen Cross", threads: ["trigun"], added: "2026-09-11",
    source: "https://x.com/feranno_/status/2098332993060495836" },
  { image: "images/imagination/trigun-wolfwood-1.jpg", title: "Trigun Wolfwood 1", threads: ["trigun"], added: "2026-09-11",
    source: "https://x.com/feranno_/status/2098332912739631476" },
  { image: "images/imagination/trigun-wolfwood-2.jpg", title: "Trigun Wolfwood 2", threads: ["trigun"], added: "2026-09-11",
    source: "https://x.com/feranno_/status/2098332912739631476" },
  { image: "images/imagination/trigun-wolfwood-3.jpg", title: "Trigun Wolfwood 3", threads: ["trigun"], added: "2026-09-11",
    source: "https://x.com/feranno_/status/2098332912739631476" },
  { image: "images/imagination/trigun-wolfwood-sitting-on-the-cross.jpg", title: "Trigun Wolfwood Sitting on the Cross", threads: ["trigun"], added: "2026-09-11",
    source: "https://x.com/feranno_/status/2098332512376520725" },
  { image: "images/imagination/trigun-nicholas-wolfwood.jpg", title: "Trigun Nicholas Wolfwood", threads: ["trigun"], added: "2026-09-11", note: "Trigun / Nicholas Wolfwood",
    source: "https://x.com/feranno_/status/2098332385372967369" },
  { image: "images/imagination/tale-of-the-princess-kaguya-blossoms.jpg", title: "Tale of the Princess Kaguya Blossoms", threads: ["isao takahata"], added: "2026-03-04",
    source: "https://x.com/feranno_/status/2029135345250648084" },
  { image: "images/imagination/princess-kaguya-dancing-1.jpg", title: "Princess Kaguya Dancing 1", threads: ["isao takahata"], added: "2026-03-04",
    source: "https://x.com/feranno_/status/2029135301424418898" },
  { image: "images/imagination/princess-kaguya-dancing-2.jpg", title: "Princess Kaguya Dancing 2", threads: ["isao takahata"], added: "2026-03-04",
    source: "https://x.com/feranno_/status/2029135301424418898" },
  { image: "images/imagination/princess-kaguya-dancing-3.jpg", title: "Princess Kaguya Dancing 3", threads: ["isao takahata"], added: "2026-03-04",
    source: "https://x.com/feranno_/status/2029135301424418898" },
  { image: "images/imagination/princess-kaguya-dancing-4.jpg", title: "Princess Kaguya Dancing 4", threads: ["isao takahata"], added: "2026-03-04",
    source: "https://x.com/feranno_/status/2029135301424418898" },
  { image: "images/imagination/princess-kaguya-sketch-style.jpg", title: "Princess Kaguya Sketch Style", threads: ["isao takahata"], added: "2026-03-04",
    source: "https://x.com/feranno_/status/2029135227361345675" },
  { image: "images/imagination/isao-takahata-interview-1.jpg", title: "Isao Takahata Interview 1", threads: ["isao takahata"], added: "2026-03-04",
    source: "https://x.com/feranno_/status/2029135227361345675" },
  { image: "images/imagination/isao-takahata-interview-2.jpg", title: "Isao Takahata Interview 2", threads: ["isao takahata"], added: "2026-03-04",
    source: "https://x.com/feranno_/status/2029135227361345675" },
  { image: "images/imagination/isao-takahata-interview-3.jpg", title: "Isao Takahata Interview 3", threads: ["isao takahata"], added: "2026-03-04",
    source: "https://x.com/feranno_/status/2029135227361345675" },
  { image: "images/imagination/isao-takahata-interview-4.jpg", title: "Isao Takahata Interview 4", threads: ["isao takahata"], added: "2026-03-04",
    source: "https://x.com/feranno_/status/2029135118003228886" },
  { image: "images/imagination/isao-takahata-interview-5.jpg", title: "Isao Takahata Interview 5", threads: ["isao takahata"], added: "2026-03-04",
    source: "https://x.com/feranno_/status/2029135118003228886" },
  { image: "images/imagination/princess-kaguya-that-kind-of-picture.jpg", title: "Princess Kaguya That Kind of Picture", threads: ["isao takahata"], added: "2026-03-04",
    source: "https://x.com/feranno_/status/2029135118003228886" },
  { image: "images/imagination/princess-kaguya-boy-with-chicken-1.jpg", title: "Princess Kaguya Boy with Chicken 1", threads: ["isao takahata"], added: "2026-03-04",
    source: "https://x.com/feranno_/status/2029135118003228886" },
  { image: "images/imagination/princess-kaguya-boy-with-chicken-2.jpg", title: "Princess Kaguya Boy with Chicken 2", threads: ["isao takahata"], added: "2026-03-04",
    source: "https://x.com/feranno_/status/2029135035123810410" },
  { image: "images/imagination/isao-takahata-interview-incompleteness-1.jpg", title: "Isao Takahata Interview Incompleteness 1", threads: ["isao takahata"], added: "2026-03-04",
    source: "https://x.com/feranno_/status/2029135035123810410" },
  { image: "images/imagination/isao-takahata-interview-incompleteness-2.jpg", title: "Isao Takahata Interview Incompleteness 2", threads: ["isao takahata"], added: "2026-03-04",
    source: "https://x.com/feranno_/status/2029135035123810410" },
  { image: "images/imagination/isao-takahata-interview-incompleteness-3.jpg", title: "Isao Takahata Interview Incompleteness 3", threads: ["isao takahata"], added: "2026-03-04",
    source: "https://x.com/feranno_/status/2029135035123810410" },
  { image: "images/imagination/kayaba-akihiko-and-the-world-seed.jpg", title: "Kayaba Akihiko and the World Seed", threads: ["sword art online"], added: "2025-12-24", note: "Inspiration is very important to me.",
    source: "https://x.com/feranno_/status/2004046711820578986" },
  { image: "images/imagination/tinycpu-breadboard-computer.jpg", title: "Tinycpu Breadboard Computer", threads: ["building"], added: "2025-12-24", note: "tinycpu credits: Ben Eater",
    source: "https://x.com/feranno_/status/2004020076455121043" },
  { image: "images/imagination/meruem-and-komugi-ending-1.jpg", title: "Meruem and Komugi Ending 1", threads: ["hunter x hunter"], added: "2025-12-12",
    source: "https://x.com/feranno_/status/1999689651200884939" },
  { image: "images/imagination/meruem-and-komugi-ending-2.jpg", title: "Meruem and Komugi Ending 2", threads: ["hunter x hunter"], added: "2025-12-12",
    source: "https://x.com/feranno_/status/1999689651200884939" },
  { image: "images/imagination/meruem-and-komugi-ending-3.jpg", title: "Meruem and Komugi Ending 3", threads: ["hunter x hunter"], added: "2025-12-12",
    source: "https://x.com/feranno_/status/1999689651200884939" },
  { image: "images/imagination/meruem-and-komugi-ending-4.jpg", title: "Meruem and Komugi Ending 4", threads: ["hunter x hunter"], added: "2025-12-12",
    source: "https://x.com/feranno_/status/1999689651200884939" },
  { image: "images/imagination/meruem-learns-gungi-1.jpg", title: "Meruem Learns Gungi 1", threads: ["hunter x hunter"], added: "2025-11-17",
    source: "https://x.com/feranno_/status/1990369137290522674" },
  { image: "images/imagination/meruem-learns-gungi-2.jpg", title: "Meruem Learns Gungi 2", threads: ["hunter x hunter"], added: "2025-11-17",
    source: "https://x.com/feranno_/status/1990369137290522674" },
  { image: "images/imagination/meruem-learns-gungi-3.jpg", title: "Meruem Learns Gungi 3", threads: ["hunter x hunter"], added: "2025-11-17",
    source: "https://x.com/feranno_/status/1990369137290522674" },
  { image: "images/imagination/meruem-learns-gungi-4.jpg", title: "Meruem Learns Gungi 4", threads: ["hunter x hunter"], added: "2025-11-17",
    source: "https://x.com/feranno_/status/1990368960018297003" },
  { image: "images/imagination/meruem-learns-gungi-5.jpg", title: "Meruem Learns Gungi 5", threads: ["hunter x hunter"], added: "2025-11-17",
    source: "https://x.com/feranno_/status/1990368960018297003" },
  { image: "images/imagination/meruem-learns-gungi-6.jpg", title: "Meruem Learns Gungi 6", threads: ["hunter x hunter"], added: "2025-11-17",
    source: "https://x.com/feranno_/status/1990368960018297003" },
  { image: "images/imagination/meruem-learns-gungi-7.jpg", title: "Meruem Learns Gungi 7", threads: ["hunter x hunter"], added: "2025-11-17",
    source: "https://x.com/feranno_/status/1990368960018297003" },
  { image: "images/imagination/meruem-learns-gungi-8.jpg", title: "Meruem Learns Gungi 8", threads: ["hunter x hunter"], added: "2025-11-17",
    source: "https://x.com/feranno_/status/1990368730279461135" },
  { image: "images/imagination/meruem-learns-gungi-9.jpg", title: "Meruem Learns Gungi 9", threads: ["hunter x hunter"], added: "2025-11-17",
    source: "https://x.com/feranno_/status/1990368730279461135" },
  { image: "images/imagination/meruem-learns-gungi-10.jpg", title: "Meruem Learns Gungi 10", threads: ["hunter x hunter"], added: "2025-11-17",
    source: "https://x.com/feranno_/status/1990368730279461135" },
  { image: "images/imagination/meruem-learns-gungi-11.jpg", title: "Meruem Learns Gungi 11", threads: ["hunter x hunter"], added: "2025-11-17",
    source: "https://x.com/feranno_/status/1990368730279461135" },
  { image: "images/imagination/meruem-learns-gungi-12.jpg", title: "Meruem Learns Gungi 12", threads: ["hunter x hunter"], added: "2025-11-17",
    source: "https://x.com/feranno_/status/1990368630182494281" },
  { image: "images/imagination/meruem-learns-gungi-13.jpg", title: "Meruem Learns Gungi 13", threads: ["hunter x hunter"], added: "2025-11-17",
    source: "https://x.com/feranno_/status/1990368630182494281" },
  { image: "images/imagination/meruem-learns-gungi-14.jpg", title: "Meruem Learns Gungi 14", threads: ["hunter x hunter"], added: "2025-11-17",
    source: "https://x.com/feranno_/status/1990368630182494281" },
  { image: "images/imagination/meruem-learns-gungi-15.jpg", title: "Meruem Learns Gungi 15", threads: ["hunter x hunter"], added: "2025-11-17",
    source: "https://x.com/feranno_/status/1990368630182494281" },
  { image: "images/imagination/meruem-learns-gungi-16.jpg", title: "Meruem Learns Gungi 16", threads: ["hunter x hunter"], added: "2025-11-17",
    source: "https://x.com/feranno_/status/1990368544647987551" },
  { image: "images/imagination/meruem-learns-gungi-17.jpg", title: "Meruem Learns Gungi 17", threads: ["hunter x hunter"], added: "2025-11-17",
    source: "https://x.com/feranno_/status/1990368544647987551" },
  { image: "images/imagination/meruem-learns-gungi-18.jpg", title: "Meruem Learns Gungi 18", threads: ["hunter x hunter"], added: "2025-11-17",
    source: "https://x.com/feranno_/status/1990368544647987551" },
  { image: "images/imagination/meruem-learns-gungi-19.jpg", title: "Meruem Learns Gungi 19", threads: ["hunter x hunter"], added: "2025-11-17",
    source: "https://x.com/feranno_/status/1990368544647987551" },
  { image: "images/imagination/meruem-learns-gungi-20.jpg", title: "Meruem Learns Gungi 20", threads: ["hunter x hunter"], added: "2025-11-17",
    source: "https://x.com/feranno_/status/1990368363093389654" },
  { image: "images/imagination/meruem-learns-gungi-21.jpg", title: "Meruem Learns Gungi 21", threads: ["hunter x hunter"], added: "2025-11-17",
    source: "https://x.com/feranno_/status/1990368363093389654" },
  { image: "images/imagination/meruem-learns-gungi-22.jpg", title: "Meruem Learns Gungi 22", threads: ["hunter x hunter"], added: "2025-11-17",
    source: "https://x.com/feranno_/status/1990368363093389654" },
  { image: "images/imagination/meruem-learns-gungi-23.jpg", title: "Meruem Learns Gungi 23", threads: ["hunter x hunter"], added: "2025-11-17",
    source: "https://x.com/feranno_/status/1990368363093389654" },
  { image: "images/imagination/meruem-learns-gungi-24.jpg", title: "Meruem Learns Gungi 24", threads: ["hunter x hunter"], added: "2025-11-17",
    source: "https://x.com/feranno_/status/1990368218171793555" },
  { image: "images/imagination/meruem-learns-gungi-25.jpg", title: "Meruem Learns Gungi 25", threads: ["hunter x hunter"], added: "2025-11-17",
    source: "https://x.com/feranno_/status/1990368218171793555" },
  { image: "images/imagination/meruem-learns-gungi-26.jpg", title: "Meruem Learns Gungi 26", threads: ["hunter x hunter"], added: "2025-11-17",
    source: "https://x.com/feranno_/status/1990368218171793555" },
  { image: "images/imagination/meruem-learns-gungi-27.jpg", title: "Meruem Learns Gungi 27", threads: ["hunter x hunter"], added: "2025-11-17",
    source: "https://x.com/feranno_/status/1990368218171793555" },
  { image: "images/imagination/meruem-learns-gungi-28.jpg", title: "Meruem Learns Gungi 28", threads: ["hunter x hunter"], added: "2025-11-17",
    source: "https://x.com/feranno_/status/1990368104879411592" },
  { image: "images/imagination/meruem-learns-gungi-29.jpg", title: "Meruem Learns Gungi 29", threads: ["hunter x hunter"], added: "2025-11-17",
    source: "https://x.com/feranno_/status/1990368104879411592" },
  { image: "images/imagination/meruem-learns-gungi-30.jpg", title: "Meruem Learns Gungi 30", threads: ["hunter x hunter"], added: "2025-11-17",
    source: "https://x.com/feranno_/status/1990368104879411592" },
  { image: "images/imagination/meruem-learns-gungi-31.jpg", title: "Meruem Learns Gungi 31", threads: ["hunter x hunter"], added: "2025-11-17",
    source: "https://x.com/feranno_/status/1990368104879411592" },
  { image: "images/imagination/leonardo-shading-with-a-finger.jpg", title: "Leonardo Shading with a Finger", threads: ["leonardo"], added: "2025-11-16",
    source: "https://x.com/feranno_/status/1990263479144710175" },
  { image: "images/imagination/leonardo-grinding-pigments-1.jpg", title: "Leonardo Grinding Pigments 1", threads: ["leonardo"], added: "2025-11-16", note: "This technique, which needs an oil binder to obtain the transparent layers of color",
    source: "https://x.com/feranno_/status/1990263431065464996" },
  { image: "images/imagination/leonardo-grinding-pigments-2.jpg", title: "Leonardo Grinding Pigments 2", threads: ["leonardo"], added: "2025-11-16", note: "This technique, which needs an oil binder to obtain the transparent layers of color",
    source: "https://x.com/feranno_/status/1990263431065464996" },
  { image: "images/imagination/leonardo-grinding-pigments-3.jpg", title: "Leonardo Grinding Pigments 3", threads: ["leonardo"], added: "2025-11-16", note: "This technique, which needs an oil binder to obtain the transparent layers of color",
    source: "https://x.com/feranno_/status/1990263431065464996" },
  { image: "images/imagination/leonardo-grinding-pigments-4.jpg", title: "Leonardo Grinding Pigments 4", threads: ["leonardo"], added: "2025-11-16", note: "This technique, which needs an oil binder to obtain the transparent layers of color",
    source: "https://x.com/feranno_/status/1990263431065464996" },
  { image: "images/imagination/leonardo-aerial-perspective-1.jpg", title: "Leonardo Aerial Perspective 1", threads: ["leonardo"], added: "2025-11-16", note: "Leonardo observes that air is not a completely transparent medium",
    source: "https://x.com/feranno_/status/1990263338245476478" },
  { image: "images/imagination/leonardo-aerial-perspective-2.jpg", title: "Leonardo Aerial Perspective 2", threads: ["leonardo"], added: "2025-11-16", note: "Leonardo observes that air is not a completely transparent medium",
    source: "https://x.com/feranno_/status/1990263338245476478" },
  { image: "images/imagination/leonardo-aerial-perspective-3.jpg", title: "Leonardo Aerial Perspective 3", threads: ["leonardo"], added: "2025-11-16", note: "Leonardo observes that air is not a completely transparent medium",
    source: "https://x.com/feranno_/status/1990263338245476478" },
  { image: "images/imagination/leonardo-aerial-perspective-4.jpg", title: "Leonardo Aerial Perspective 4", threads: ["leonardo"], added: "2025-11-16", note: "Leonardo observes that air is not a completely transparent medium",
    source: "https://x.com/feranno_/status/1990263338245476478" },
  { image: "images/imagination/leonardo-virgin-of-the-rocks-face.jpg", title: "Leonardo Virgin of the Rocks Face", threads: ["leonardo"], added: "2025-11-16",
    source: "https://x.com/feranno_/status/1990245450256126333" },
  { image: "images/imagination/leonardo-shadow-companion-of-light-1.jpg", title: "Leonardo Shadow Companion of Light 1", threads: ["leonardo"], added: "2025-11-16", note: "When you create a figure and you want to see if the shadow is a companion of the light",
    source: "https://x.com/feranno_/status/1990245144810135578" },
  { image: "images/imagination/leonardo-shadow-companion-of-light-2.jpg", title: "Leonardo Shadow Companion of Light 2", threads: ["leonardo"], added: "2025-11-16", note: "When you create a figure and you want to see if the shadow is a companion of the light",
    source: "https://x.com/feranno_/status/1990245144810135578" },
  { image: "images/imagination/leonardo-shadow-companion-of-light-3.jpg", title: "Leonardo Shadow Companion of Light 3", threads: ["leonardo"], added: "2025-11-16", note: "When you create a figure and you want to see if the shadow is a companion of the light",
    source: "https://x.com/feranno_/status/1990245144810135578" },
  { image: "images/imagination/gon-and-killua.jpg", title: "Gon and Killua", threads: ["hunter x hunter"], added: "2025-11-03",
    source: "https://x.com/feranno_/status/1985272911100551204" },
  { image: "images/imagination/hunter-x-hunter-figure-in-the-doorway.jpg", title: "Hunter x Hunter Figure in the Doorway", threads: ["hunter x hunter"], added: "2025-11-03",
    source: "https://x.com/feranno_/status/1985272725360017582" },
  { image: "images/imagination/gon-crying-1.jpg", title: "Gon Crying 1", threads: ["hunter x hunter"], added: "2025-11-03",
    source: "https://x.com/feranno_/status/1985268839882674627" },
  { image: "images/imagination/gon-crying-2.jpg", title: "Gon Crying 2", threads: ["hunter x hunter"], added: "2025-11-03",
    source: "https://x.com/feranno_/status/1985268806424653903" },
  { image: "images/imagination/gon-crying-3.jpg", title: "Gon Crying 3", threads: ["hunter x hunter"], added: "2025-11-03",
    source: "https://x.com/feranno_/status/1985268775873298460" },
  { image: "images/imagination/gon-crying-4.jpg", title: "Gon Crying 4", threads: ["hunter x hunter"], added: "2025-11-03",
    source: "https://x.com/feranno_/status/1985268741924700194" },
  { image: "images/imagination/hunter-x-hunter-manga-page-1.jpg", title: "Hunter x Hunter Manga Page 1", threads: ["hunter x hunter"], added: "2025-04-30",
    source: "https://x.com/feranno_/status/1917511354916954444" },
  { image: "images/imagination/hunter-x-hunter-manga-page-2.jpg", title: "Hunter x Hunter Manga Page 2", threads: ["hunter x hunter"], added: "2025-04-30",
    source: "https://x.com/feranno_/status/1917511316383883567" },
  { image: "images/imagination/hunter-x-hunter-manga-page-3.jpg", title: "Hunter x Hunter Manga Page 3", threads: ["hunter x hunter"], added: "2025-04-30",
    source: "https://x.com/feranno_/status/1917511244707422281" },
  { image: "images/imagination/hunter-x-hunter-manga-page-4.jpg", title: "Hunter x Hunter Manga Page 4", threads: ["hunter x hunter"], added: "2025-04-30",
    source: "https://x.com/feranno_/status/1917511195814461482" },
  { image: "images/imagination/hunter-x-hunter-manga-page-5.jpg", title: "Hunter x Hunter Manga Page 5", threads: ["hunter x hunter"], added: "2025-04-30",
    source: "https://x.com/feranno_/status/1917511129313730975" },
  { image: "images/imagination/hunter-x-hunter-manga-page-6.jpg", title: "Hunter x Hunter Manga Page 6", threads: ["hunter x hunter"], added: "2025-04-30",
    source: "https://x.com/feranno_/status/1917510975542157807" },
  { image: "images/imagination/hunter-x-hunter-character-grid.jpg", title: "Hunter x Hunter Character Grid", threads: ["hunter x hunter"], added: "2025-03-22",
    source: "https://x.com/feranno_/status/1903656429824917683" },
  { image: "images/imagination/hunter-x-hunter-top-tier-hunter.jpg", title: "Hunter x Hunter Top Tier Hunter", threads: ["hunter x hunter"], added: "2025-03-21", note: "He's a top tier hunter. Likely seen some shit, along with Morel and Netero.",
    source: "https://x.com/feranno_/status/1903324141391851968" },
  { image: "images/imagination/hunter-x-hunter-succession-war-manga-1.jpg", title: "Hunter x Hunter Succession War Manga 1", threads: ["hunter x hunter"], added: "2025-03-20",
    source: "https://x.com/feranno_/status/1902956737063493779" },
  { image: "images/imagination/hunter-x-hunter-succession-war-manga-2.jpg", title: "Hunter x Hunter Succession War Manga 2", threads: ["hunter x hunter"], added: "2025-03-20",
    source: "https://x.com/feranno_/status/1902956737063493779" },
  { image: "images/imagination/hunter-x-hunter-succession-war-manga-3.jpg", title: "Hunter x Hunter Succession War Manga 3", threads: ["hunter x hunter"], added: "2025-03-20",
    source: "https://x.com/feranno_/status/1902956737063493779" },
  { image: "images/imagination/hunter-x-hunter-succession-war-manga-4.jpg", title: "Hunter x Hunter Succession War Manga 4", threads: ["hunter x hunter"], added: "2025-03-20",
    source: "https://x.com/feranno_/status/1902956737063493779" },
  { image: "images/imagination/hunter-x-hunter-succession-war-manga-5.jpg", title: "Hunter x Hunter Succession War Manga 5", threads: ["hunter x hunter"], added: "2025-03-20",
    source: "https://x.com/feranno_/status/1902956444309430561" },
  { image: "images/imagination/hunter-x-hunter-succession-war-manga-6.jpg", title: "Hunter x Hunter Succession War Manga 6", threads: ["hunter x hunter"], added: "2025-03-20",
    source: "https://x.com/feranno_/status/1902956444309430561" },
  { image: "images/imagination/hunter-x-hunter-succession-war-manga-7.jpg", title: "Hunter x Hunter Succession War Manga 7", threads: ["hunter x hunter"], added: "2025-03-20",
    source: "https://x.com/feranno_/status/1902956444309430561" },
  { image: "images/imagination/hunter-x-hunter-succession-war-manga-8.jpg", title: "Hunter x Hunter Succession War Manga 8", threads: ["hunter x hunter"], added: "2025-03-20",
    source: "https://x.com/feranno_/status/1902956444309430561" },
  { image: "images/imagination/hunter-x-hunter-succession-war-manga-9.jpg", title: "Hunter x Hunter Succession War Manga 9", threads: ["hunter x hunter"], added: "2025-03-20",
    source: "https://x.com/feranno_/status/1902956271231438858" },
  { image: "images/imagination/hunter-x-hunter-succession-war-manga-10.jpg", title: "Hunter x Hunter Succession War Manga 10", threads: ["hunter x hunter"], added: "2025-03-20",
    source: "https://x.com/feranno_/status/1902956271231438858" },
  { image: "images/imagination/hunter-x-hunter-succession-war-manga-11.jpg", title: "Hunter x Hunter Succession War Manga 11", threads: ["hunter x hunter"], added: "2025-03-20",
    source: "https://x.com/feranno_/status/1902956271231438858" },
  { image: "images/imagination/hunter-x-hunter-succession-war-manga-12.jpg", title: "Hunter x Hunter Succession War Manga 12", threads: ["hunter x hunter"], added: "2025-03-20",
    source: "https://x.com/feranno_/status/1902956271231438858" },
  { image: "images/imagination/hunter-x-hunter-succession-war-manga-13.jpg", title: "Hunter x Hunter Succession War Manga 13", threads: ["hunter x hunter"], added: "2025-03-20",
    source: "https://x.com/feranno_/status/1902955798378037294" },
  { image: "images/imagination/hunter-x-hunter-succession-war-manga-14.jpg", title: "Hunter x Hunter Succession War Manga 14", threads: ["hunter x hunter"], added: "2025-03-20",
    source: "https://x.com/feranno_/status/1902955798378037294" },
  { image: "images/imagination/hunter-x-hunter-succession-war-manga-15.jpg", title: "Hunter x Hunter Succession War Manga 15", threads: ["hunter x hunter"], added: "2025-03-20",
    source: "https://x.com/feranno_/status/1902955798378037294" },
  { image: "images/imagination/hunter-x-hunter-succession-war-manga-16.jpg", title: "Hunter x Hunter Succession War Manga 16", threads: ["hunter x hunter"], added: "2025-03-20",
    source: "https://x.com/feranno_/status/1902955798378037294" },
  { image: "images/imagination/hunter-x-hunter-succession-war-manga-17.jpg", title: "Hunter x Hunter Succession War Manga 17", threads: ["hunter x hunter"], added: "2025-03-20",
    source: "https://x.com/feranno_/status/1902955626843750832" },
  { image: "images/imagination/hunter-x-hunter-succession-war-manga-18.jpg", title: "Hunter x Hunter Succession War Manga 18", threads: ["hunter x hunter"], added: "2025-03-20",
    source: "https://x.com/feranno_/status/1902955626843750832" },
  { image: "images/imagination/hunter-x-hunter-succession-war-manga-19.jpg", title: "Hunter x Hunter Succession War Manga 19", threads: ["hunter x hunter"], added: "2025-03-20",
    source: "https://x.com/feranno_/status/1902955626843750832" },
  { image: "images/imagination/hunter-x-hunter-succession-war-manga-20.jpg", title: "Hunter x Hunter Succession War Manga 20", threads: ["hunter x hunter"], added: "2025-03-20",
    source: "https://x.com/feranno_/status/1902955626843750832" },
  { image: "images/imagination/kurapika-in-a-dark-room.jpg", title: "Kurapika in a Dark Room", threads: ["hunter x hunter"], added: "2025-03-20",
    source: "https://x.com/feranno_/status/1902954408876576882" },
  { image: "images/imagination/kurapika-anime-1.jpg", title: "Kurapika Anime 1", threads: ["hunter x hunter"], added: "2025-03-20",
    source: "https://x.com/feranno_/status/1902954244288008375" },
  { image: "images/imagination/kurapika-anime-2.jpg", title: "Kurapika Anime 2", threads: ["hunter x hunter"], added: "2025-03-20",
    source: "https://x.com/feranno_/status/1902954244288008375" },
  { image: "images/imagination/kurapika-anime-3.jpg", title: "Kurapika Anime 3", threads: ["hunter x hunter"], added: "2025-03-20",
    source: "https://x.com/feranno_/status/1902954244288008375" },
  { image: "images/imagination/kurapika-anime-4.jpg", title: "Kurapika Anime 4", threads: ["hunter x hunter"], added: "2025-03-20",
    source: "https://x.com/feranno_/status/1902954244288008375" },
  { image: "images/imagination/kurapika-anime-5.jpg", title: "Kurapika Anime 5", threads: ["hunter x hunter"], added: "2025-03-20",
    source: "https://x.com/feranno_/status/1902951234685841779" },
  { image: "images/imagination/kurapika-anime-6.jpg", title: "Kurapika Anime 6", threads: ["hunter x hunter"], added: "2025-03-20",
    source: "https://x.com/feranno_/status/1902951234685841779" },
  { image: "images/imagination/kurapika-anime-7.jpg", title: "Kurapika Anime 7", threads: ["hunter x hunter"], added: "2025-03-20",
    source: "https://x.com/feranno_/status/1902951234685841779" },
  { image: "images/imagination/kurapika-anime-8.jpg", title: "Kurapika Anime 8", threads: ["hunter x hunter"], added: "2025-03-20",
    source: "https://x.com/feranno_/status/1902951234685841779" },
  { image: "images/imagination/gon-killua-kurapika-leorio-1.jpg", title: "Gon Killua Kurapika Leorio 1", threads: ["hunter x hunter"], added: "2025-03-20",
    source: "https://x.com/feranno_/status/1902951065705910513" },
  { image: "images/imagination/gon-killua-kurapika-leorio-2.jpg", title: "Gon Killua Kurapika Leorio 2", threads: ["hunter x hunter"], added: "2025-03-20",
    source: "https://x.com/feranno_/status/1902951065705910513" },
  { image: "images/imagination/gon-killua-kurapika-leorio-3.jpg", title: "Gon Killua Kurapika Leorio 3", threads: ["hunter x hunter"], added: "2025-03-20",
    source: "https://x.com/feranno_/status/1902951065705910513" },
  { image: "images/imagination/gon-killua-kurapika-leorio-4.jpg", title: "Gon Killua Kurapika Leorio 4", threads: ["hunter x hunter"], added: "2025-03-20",
    source: "https://x.com/feranno_/status/1902951065705910513" },
  { image: "images/imagination/iruka-shares-a-popsicle-with-naruto.jpg", title: "Iruka Shares a Popsicle with Naruto", threads: ["naruto"], added: "2025-03-16", note: "Naruto / Passing the Torch",
    source: "https://x.com/feranno_/status/1901511320224317646" },
  { image: "images/imagination/attack-on-titan-red-swan.jpg", title: "Attack on Titan Red Swan", threads: ["anime moments"], added: "2025-03-13", note: "Attack on Titan / Red Swan",
    source: "https://x.com/feranno_/status/1900123182256054637" },
  { image: "images/imagination/hunter-x-hunter-mbti-chart.jpg", title: "Hunter x Hunter Mbti Chart", threads: ["hunter x hunter"], added: "2024-12-01", note: "oo I love this:",
    source: "https://x.com/feranno_/status/1863140966955450632" },
  { image: "images/imagination/gon-and-killua-soft-illustration.jpg", title: "Gon and Killua Soft Illustration", threads: ["hunter x hunter"], added: "2024-11-29",
    source: "https://x.com/feranno_/status/1862615310496653399" },
  { image: "images/imagination/i-have-no-money-1.jpg", title: "I Have No Money 1", threads: ["hunter x hunter"], added: "2024-11-12",
    source: "https://x.com/feranno_/status/1856545100299735515" },
  { image: "images/imagination/i-have-no-money-2.jpg", title: "I Have No Money 2", threads: ["hunter x hunter"], added: "2024-11-12",
    source: "https://x.com/feranno_/status/1856545072764072021" },
  { image: "images/imagination/hunter-bylaws-1.jpg", title: "Hunter Bylaws 1", threads: ["hunter x hunter"], added: "2024-11-07",
    source: "https://x.com/feranno_/status/1854673968432886094" },
  { image: "images/imagination/hunter-bylaws-2.jpg", title: "Hunter Bylaws 2", threads: ["hunter x hunter"], added: "2024-11-07",
    source: "https://x.com/feranno_/status/1854673933087465951" },
  { image: "images/imagination/manga-panel-1.jpg", title: "Manga Panel 1", threads: ["anime moments"], added: "2024-10-13",
    source: "https://x.com/feranno_/status/1845607607467479240" },
  { image: "images/imagination/manga-panel-2.jpg", title: "Manga Panel 2", threads: ["anime moments"], added: "2024-10-13",
    source: "https://x.com/feranno_/status/1845607576035279166" },
  { image: "images/imagination/manga-panel-3.jpg", title: "Manga Panel 3", threads: ["anime moments"], added: "2024-10-13",
    source: "https://x.com/feranno_/status/1845607165446541369" },
  { image: "images/imagination/manga-panel-4.jpg", title: "Manga Panel 4", threads: ["anime moments"], added: "2024-10-13",
    source: "https://x.com/feranno_/status/1845606970444898512" },
  { image: "images/imagination/made-in-abyss-flower-field.jpg", title: "Made in Abyss Flower Field", threads: ["made in abyss"], added: "2024-09-07", note: "Made In Abyss / Flower Field",
    source: "https://x.com/feranno_/status/1832647553462022429" },
  { image: "images/imagination/made-in-abyss-light-illustration.jpg", title: "Made in Abyss Light Illustration", threads: ["made in abyss"], added: "2024-09-07",
    source: "https://x.com/feranno_/status/1832645216991592715" },
  { image: "images/imagination/one-piece-luffy-vs-rob-lucci-manga.jpg", title: "One Piece Luffy vs Rob Lucci Manga", threads: ["one piece"], added: "2024-09-07", note: "One Piece / Luffy vs Rob Lucci",
    source: "https://x.com/feranno_/status/1832562357526262198" },
  { image: "images/imagination/death-note-justice-will-prevail.jpg", title: "Death Note Justice Will Prevail", threads: ["death note"], added: "2024-04-23", note: "Justice will prevail!",
    source: "https://x.com/feranno_/status/1782897688524316883" },
  { image: "images/imagination/one-piece-borsalino-and-kuzan.jpg", title: "One Piece Borsalino and Kuzan", threads: ["one piece"], added: "2024-04-23", note: "Where Borsalino has no personal desires and Kuzan's personal desires had him leaving",
    source: "https://x.com/feranno_/status/1782670523589361728" },
  { image: "images/imagination/one-piece-lucci-lets-chopper-go-1.jpg", title: "One Piece Lucci Lets Chopper Go 1", threads: ["one piece"], added: "2024-04-23", note: "the best moment for contrasting them is when Lucci deliberately lets Chopper",
    source: "https://x.com/feranno_/status/1782670355490091149" },
  { image: "images/imagination/one-piece-lucci-lets-chopper-go-2.jpg", title: "One Piece Lucci Lets Chopper Go 2", threads: ["one piece"], added: "2024-04-23", note: "the best moment for contrasting them is when Lucci deliberately lets Chopper",
    source: "https://x.com/feranno_/status/1782670355490091149" },
  { image: "images/imagination/one-piece-lucci-lets-chopper-go-3.jpg", title: "One Piece Lucci Lets Chopper Go 3", threads: ["one piece"], added: "2024-04-23", note: "the best moment for contrasting them is when Lucci deliberately lets Chopper",
    source: "https://x.com/feranno_/status/1782670355490091149" },
  { image: "images/imagination/one-piece-lucci-lets-chopper-go-4.jpg", title: "One Piece Lucci Lets Chopper Go 4", threads: ["one piece"], added: "2024-04-23", note: "the best moment for contrasting them is when Lucci deliberately lets Chopper",
    source: "https://x.com/feranno_/status/1782670355490091149" },
  { image: "images/imagination/one-piece-luffy-vs-lucci-1.jpg", title: "One Piece Luffy vs Lucci 1", threads: ["one piece"], added: "2024-04-23",
    source: "https://x.com/feranno_/status/1782670268504359160" },
  { image: "images/imagination/one-piece-luffy-vs-lucci-2.jpg", title: "One Piece Luffy vs Lucci 2", threads: ["one piece"], added: "2024-04-23",
    source: "https://x.com/feranno_/status/1782670268504359160" },
  { image: "images/imagination/one-piece-luffy-vs-lucci-3.jpg", title: "One Piece Luffy vs Lucci 3", threads: ["one piece"], added: "2024-04-23",
    source: "https://x.com/feranno_/status/1782670268504359160" },
  { image: "images/imagination/one-piece-luffy-vs-lucci-4.jpg", title: "One Piece Luffy vs Lucci 4", threads: ["one piece"], added: "2024-04-23",
    source: "https://x.com/feranno_/status/1782670268504359160" },
  { image: "images/imagination/one-piece-luffy-vs-lucci-5.jpg", title: "One Piece Luffy vs Lucci 5", threads: ["one piece"], added: "2024-04-23",
    source: "https://x.com/feranno_/status/1782670203865968980" },
  { image: "images/imagination/one-piece-luffy-vs-lucci-6.jpg", title: "One Piece Luffy vs Lucci 6", threads: ["one piece"], added: "2024-04-23",
    source: "https://x.com/feranno_/status/1782670203865968980" },
  { image: "images/imagination/one-piece-luffy-vs-lucci-7.jpg", title: "One Piece Luffy vs Lucci 7", threads: ["one piece"], added: "2024-04-23",
    source: "https://x.com/feranno_/status/1782670203865968980" },
  { image: "images/imagination/one-piece-luffy-vs-lucci-8.jpg", title: "One Piece Luffy vs Lucci 8", threads: ["one piece"], added: "2024-04-23",
    source: "https://x.com/feranno_/status/1782670203865968980" },
  { image: "images/imagination/one-piece-lucci-in-the-flames-1.jpg", title: "One Piece Lucci in the Flames 1", threads: ["one piece"], added: "2024-04-23", note: "he chose to fight Luffy, letting enemies go free simply because he wasn't ordered otherwise",
    source: "https://x.com/feranno_/status/1782670035795996819" },
  { image: "images/imagination/one-piece-lucci-in-the-flames-2.jpg", title: "One Piece Lucci in the Flames 2", threads: ["one piece"], added: "2024-04-23", note: "he chose to fight Luffy, letting enemies go free simply because he wasn't ordered otherwise",
    source: "https://x.com/feranno_/status/1782670035795996819" },
  { image: "images/imagination/one-piece-lucci-in-the-flames-3.jpg", title: "One Piece Lucci in the Flames 3", threads: ["one piece"], added: "2024-04-23", note: "he chose to fight Luffy, letting enemies go free simply because he wasn't ordered otherwise",
    source: "https://x.com/feranno_/status/1782670035795996819" },
  { image: "images/imagination/one-piece-lucci-in-the-flames-4.jpg", title: "One Piece Lucci in the Flames 4", threads: ["one piece"], added: "2024-04-23", note: "he chose to fight Luffy, letting enemies go free simply because he wasn't ordered otherwise",
    source: "https://x.com/feranno_/status/1782670035795996819" },
  { image: "images/imagination/pink-haired-girl-by-the-window.jpg", title: "Pink Haired Girl by the Window", threads: ["anime moments"], added: "2024-04-22",
    source: "https://x.com/feranno_/status/1782656826716438801" },
  { image: "images/imagination/girl-close-up-in-tears.jpg", title: "Girl Close Up in Tears", threads: ["anime moments"], added: "2024-04-22",
    source: "https://x.com/feranno_/status/1782656826716438801" },
  { image: "images/imagination/pink-haired-girl-1.jpg", title: "Pink Haired Girl 1", threads: ["anime moments"], added: "2024-04-22",
    source: "https://x.com/feranno_/status/1782656826716438801" },
  { image: "images/imagination/pink-haired-girl-2.jpg", title: "Pink Haired Girl 2", threads: ["anime moments"], added: "2024-04-22",
    source: "https://x.com/feranno_/status/1782656826716438801" },
  { image: "images/imagination/girl-surprised.jpg", title: "Girl Surprised", threads: ["anime moments"], added: "2024-04-22",
    source: "https://x.com/feranno_/status/1782656701008949383" },
  { image: "images/imagination/heart-compact-in-hands-1.jpg", title: "Heart Compact in Hands 1", threads: ["anime moments"], added: "2024-04-22",
    source: "https://x.com/feranno_/status/1782656701008949383" },
  { image: "images/imagination/heart-compact-in-hands-2.jpg", title: "Heart Compact in Hands 2", threads: ["anime moments"], added: "2024-04-22",
    source: "https://x.com/feranno_/status/1782656701008949383" },
  { image: "images/imagination/girl-pouting.jpg", title: "Girl Pouting", threads: ["anime moments"], added: "2024-04-22",
    source: "https://x.com/feranno_/status/1782656701008949383" },
  { image: "images/imagination/girl-by-the-school-fence-1.jpg", title: "Girl by the School Fence 1", threads: ["anime moments"], added: "2024-04-22",
    source: "https://x.com/feranno_/status/1782656628728422767" },
  { image: "images/imagination/girl-by-the-school-fence-2.jpg", title: "Girl by the School Fence 2", threads: ["anime moments"], added: "2024-04-22",
    source: "https://x.com/feranno_/status/1782656628728422767" },
  { image: "images/imagination/purple-haired-girl.jpg", title: "Purple Haired Girl", threads: ["anime moments"], added: "2024-04-22",
    source: "https://x.com/feranno_/status/1782656628728422767" },
  { image: "images/imagination/girl-blushing-in-golden-light.jpg", title: "Girl Blushing in Golden Light", threads: ["anime moments"], added: "2024-04-22",
    source: "https://x.com/feranno_/status/1782656628728422767" },
  { image: "images/imagination/leaves-and-moon-at-night.jpg", title: "Leaves and Moon at Night", threads: ["anime moments"], added: "2024-04-22",
    source: "https://x.com/feranno_/status/1782554523233661428" },
  { image: "images/imagination/summer-clouds.jpg", title: "Summer Clouds", threads: ["anime moments"], added: "2024-04-22",
    source: "https://x.com/feranno_/status/1782554523233661428" },
  { image: "images/imagination/crosswalk-signal.jpg", title: "Crosswalk Signal", threads: ["anime moments"], added: "2024-04-22",
    source: "https://x.com/feranno_/status/1782554523233661428" },
  { image: "images/imagination/crescent-moon-over-rooftops.jpg", title: "Crescent Moon Over Rooftops", threads: ["anime moments"], added: "2024-04-22",
    source: "https://x.com/feranno_/status/1782554523233661428" },
  { image: "images/imagination/blue-desk-at-night.jpg", title: "Blue Desk at Night", threads: ["anime moments"], added: "2024-04-22",
    source: "https://x.com/feranno_/status/1782554425204314276" },
  { image: "images/imagination/holding-hands-bracelet.jpg", title: "Holding Hands Bracelet", threads: ["anime moments"], added: "2024-04-22",
    source: "https://x.com/feranno_/status/1782554425204314276" },
  { image: "images/imagination/couple-on-a-city-bridge.jpg", title: "Couple on a City Bridge", threads: ["anime moments"], added: "2024-04-22",
    source: "https://x.com/feranno_/status/1782554425204314276" },
  { image: "images/imagination/dim-japanese-room.jpg", title: "Dim Japanese Room", threads: ["anime moments"], added: "2024-04-22",
    source: "https://x.com/feranno_/status/1782554425204314276" },
  { image: "images/imagination/voice-actor-reading-a-letter.jpg", title: "Voice Actor Reading a Letter", threads: ["anime moments"], added: "2024-04-21",
    source: "https://x.com/feranno_/status/1782276403444305976" },
  { image: "images/imagination/voice-actor-panel-1.jpg", title: "Voice Actor Panel 1", threads: ["anime moments"], added: "2024-04-21",
    source: "https://x.com/feranno_/status/1782276371936620816" },
  { image: "images/imagination/voice-actor-panel-2.jpg", title: "Voice Actor Panel 2", threads: ["anime moments"], added: "2024-04-21",
    source: "https://x.com/feranno_/status/1782276259416002650" },
  { image: "images/imagination/voice-actor-panel-3.jpg", title: "Voice Actor Panel 3", threads: ["anime moments"], added: "2024-04-21",
    source: "https://x.com/feranno_/status/1782276259416002650" },
  { image: "images/imagination/voice-actor-panel-4.jpg", title: "Voice Actor Panel 4", threads: ["anime moments"], added: "2024-04-21",
    source: "https://x.com/feranno_/status/1782276259416002650" },
  { image: "images/imagination/voice-actor-panel-5.jpg", title: "Voice Actor Panel 5", threads: ["anime moments"], added: "2024-04-21",
    source: "https://x.com/feranno_/status/1782276259416002650" },
  { image: "images/imagination/voice-actor-panel-6.jpg", title: "Voice Actor Panel 6", threads: ["anime moments"], added: "2024-04-21",
    source: "https://x.com/feranno_/status/1782276135499481451" },
  { image: "images/imagination/voice-actor-panel-7.jpg", title: "Voice Actor Panel 7", threads: ["anime moments"], added: "2024-04-21",
    source: "https://x.com/feranno_/status/1782276135499481451" },
  { image: "images/imagination/voice-actor-panel-8.jpg", title: "Voice Actor Panel 8", threads: ["anime moments"], added: "2024-04-21",
    source: "https://x.com/feranno_/status/1782276135499481451" },
  { image: "images/imagination/voice-actor-panel-9.jpg", title: "Voice Actor Panel 9", threads: ["anime moments"], added: "2024-04-21",
    source: "https://x.com/feranno_/status/1782276135499481451" },
  { image: "images/imagination/voice-actor-panel-10.jpg", title: "Voice Actor Panel 10", threads: ["anime moments"], added: "2024-04-21",
    source: "https://x.com/feranno_/status/1782276065223913773" },
  { image: "images/imagination/voice-actor-panel-11.jpg", title: "Voice Actor Panel 11", threads: ["anime moments"], added: "2024-04-21",
    source: "https://x.com/feranno_/status/1782276065223913773" },
  { image: "images/imagination/voice-actor-panel-12.jpg", title: "Voice Actor Panel 12", threads: ["anime moments"], added: "2024-04-21",
    source: "https://x.com/feranno_/status/1782276065223913773" },
  { image: "images/imagination/voice-actor-panel-13.jpg", title: "Voice Actor Panel 13", threads: ["anime moments"], added: "2024-04-21",
    source: "https://x.com/feranno_/status/1782276065223913773" },
  { image: "images/imagination/one-piece-kuzan-1.jpg", title: "One Piece Kuzan 1", threads: ["one piece"], added: "2024-04-20", note: "Kuzan's ideals are the result of his uncertainty.",
    source: "https://x.com/feranno_/status/1781913567350096009" },
  { image: "images/imagination/one-piece-kuzan-2.jpg", title: "One Piece Kuzan 2", threads: ["one piece"], added: "2024-04-20", note: "Kuzan's ideals are the result of his uncertainty.",
    source: "https://x.com/feranno_/status/1781913567350096009" },
  { image: "images/imagination/one-piece-kuzan-3.jpg", title: "One Piece Kuzan 3", threads: ["one piece"], added: "2024-04-20", note: "Kuzan's ideals are the result of his uncertainty.",
    source: "https://x.com/feranno_/status/1781913567350096009" },
  { image: "images/imagination/one-piece-kuzan-vs-doflamingo-1.jpg", title: "One Piece Kuzan vs Doflamingo 1", threads: ["one piece"], added: "2024-04-20", note: "And only when he becomes free of it does he stop being filled with uncertainty.",
    source: "https://x.com/feranno_/status/1781913423993086305" },
  { image: "images/imagination/one-piece-kuzan-vs-doflamingo-2.jpg", title: "One Piece Kuzan vs Doflamingo 2", threads: ["one piece"], added: "2024-04-20", note: "And only when he becomes free of it does he stop being filled with uncertainty.",
    source: "https://x.com/feranno_/status/1781913423993086305" },
  { image: "images/imagination/one-piece-kuzan-vs-doflamingo-3.jpg", title: "One Piece Kuzan vs Doflamingo 3", threads: ["one piece"], added: "2024-04-20", note: "And only when he becomes free of it does he stop being filled with uncertainty.",
    source: "https://x.com/feranno_/status/1781913423993086305" },
  { image: "images/imagination/one-piece-punk-hazard-1.jpg", title: "One Piece Punk Hazard 1", threads: ["one piece"], added: "2024-04-20", note: "One Piece / Punk Hazard",
    source: "https://x.com/feranno_/status/1781912868721774764" },
  { image: "images/imagination/one-piece-punk-hazard-2.jpg", title: "One Piece Punk Hazard 2", threads: ["one piece"], added: "2024-04-20", note: "One Piece / Punk Hazard",
    source: "https://x.com/feranno_/status/1781912868721774764" },
  { image: "images/imagination/one-piece-punk-hazard-3.jpg", title: "One Piece Punk Hazard 3", threads: ["one piece"], added: "2024-04-20", note: "One Piece / Punk Hazard",
    source: "https://x.com/feranno_/status/1781912868721774764" },
  { image: "images/imagination/one-piece-punk-hazard-4.jpg", title: "One Piece Punk Hazard 4", threads: ["one piece"], added: "2024-04-20", note: "One Piece / Punk Hazard",
    source: "https://x.com/feranno_/status/1781912868721774764" },
  { image: "images/imagination/death-note-light-and-l-eyes.jpg", title: "Death Note Light and L Eyes", threads: ["death note"], added: "2024-04-20",
    source: "https://x.com/feranno_/status/1781898201077076376" },
  { image: "images/imagination/death-note-l-eating-1.jpg", title: "Death Note L Eating 1", threads: ["death note"], added: "2024-04-20",
    source: "https://x.com/feranno_/status/1781898104863862906" },
  { image: "images/imagination/death-note-l-eating-2.jpg", title: "Death Note L Eating 2", threads: ["death note"], added: "2024-04-20",
    source: "https://x.com/feranno_/status/1781898104863862906" },
  { image: "images/imagination/death-note-l-eating-3.jpg", title: "Death Note L Eating 3", threads: ["death note"], added: "2024-04-20",
    source: "https://x.com/feranno_/status/1781898104863862906" },
  { image: "images/imagination/death-note-l-eating-4.jpg", title: "Death Note L Eating 4", threads: ["death note"], added: "2024-04-20",
    source: "https://x.com/feranno_/status/1781898104863862906" },
  { image: "images/imagination/death-note-investigation-1.jpg", title: "Death Note Investigation 1", threads: ["death note"], added: "2024-04-20",
    source: "https://x.com/feranno_/status/1781897864974864810" },
  { image: "images/imagination/death-note-investigation-2.jpg", title: "Death Note Investigation 2", threads: ["death note"], added: "2024-04-20",
    source: "https://x.com/feranno_/status/1781897864974864810" },
  { image: "images/imagination/death-note-investigation-3.jpg", title: "Death Note Investigation 3", threads: ["death note"], added: "2024-04-20",
    source: "https://x.com/feranno_/status/1781897864974864810" },
  { image: "images/imagination/death-note-investigation-4.jpg", title: "Death Note Investigation 4", threads: ["death note"], added: "2024-04-20",
    source: "https://x.com/feranno_/status/1781897864974864810" },
  { image: "images/imagination/death-note-l-in-red-1.jpg", title: "Death Note L in Red 1", threads: ["death note"], added: "2024-04-20",
    source: "https://x.com/feranno_/status/1781897576209621423" },
  { image: "images/imagination/death-note-l-in-red-2.jpg", title: "Death Note L in Red 2", threads: ["death note"], added: "2024-04-20",
    source: "https://x.com/feranno_/status/1781897576209621423" },
  { image: "images/imagination/death-note-l-in-red-3.jpg", title: "Death Note L in Red 3", threads: ["death note"], added: "2024-04-20",
    source: "https://x.com/feranno_/status/1781897576209621423" },
  { image: "images/imagination/death-note-l-in-red-4.jpg", title: "Death Note L in Red 4", threads: ["death note"], added: "2024-04-20",
    source: "https://x.com/feranno_/status/1781897576209621423" },
  { image: "images/imagination/death-note-l-and-the-team-1.jpg", title: "Death Note L and the Team 1", threads: ["death note"], added: "2024-04-20",
    source: "https://x.com/feranno_/status/1781868731754553651" },
  { image: "images/imagination/death-note-l-and-the-team-2.jpg", title: "Death Note L and the Team 2", threads: ["death note"], added: "2024-04-20",
    source: "https://x.com/feranno_/status/1781868731754553651" },
  { image: "images/imagination/death-note-l-and-the-team-3.jpg", title: "Death Note L and the Team 3", threads: ["death note"], added: "2024-04-20",
    source: "https://x.com/feranno_/status/1781868731754553651" },
  { image: "images/imagination/death-note-l-and-the-team-4.jpg", title: "Death Note L and the Team 4", threads: ["death note"], added: "2024-04-20",
    source: "https://x.com/feranno_/status/1781868731754553651" },
  { image: "images/imagination/death-note-rooftop-in-the-rain-1.jpg", title: "Death Note Rooftop in the Rain 1", threads: ["death note"], added: "2024-04-20",
    source: "https://x.com/feranno_/status/1781865053337379252" },
  { image: "images/imagination/death-note-rooftop-in-the-rain-2.jpg", title: "Death Note Rooftop in the Rain 2", threads: ["death note"], added: "2024-04-20",
    source: "https://x.com/feranno_/status/1781865053337379252" },
  { image: "images/imagination/death-note-rooftop-in-the-rain-3.jpg", title: "Death Note Rooftop in the Rain 3", threads: ["death note"], added: "2024-04-20",
    source: "https://x.com/feranno_/status/1781865053337379252" },
  { image: "images/imagination/death-note-rooftop-in-the-rain-4.jpg", title: "Death Note Rooftop in the Rain 4", threads: ["death note"], added: "2024-04-20",
    source: "https://x.com/feranno_/status/1781865053337379252" },
  { image: "images/imagination/death-note-light-in-the-rain-1.jpg", title: "Death Note Light in the Rain 1", threads: ["death note"], added: "2024-04-20",
    source: "https://x.com/feranno_/status/1781864428990058784" },
  { image: "images/imagination/death-note-light-in-the-rain-2.jpg", title: "Death Note Light in the Rain 2", threads: ["death note"], added: "2024-04-20",
    source: "https://x.com/feranno_/status/1781864428990058784" },
  { image: "images/imagination/death-note-light-in-the-rain-3.jpg", title: "Death Note Light in the Rain 3", threads: ["death note"], added: "2024-04-20",
    source: "https://x.com/feranno_/status/1781864428990058784" },
  { image: "images/imagination/death-note-light-in-the-rain-4.jpg", title: "Death Note Light in the Rain 4", threads: ["death note"], added: "2024-04-20",
    source: "https://x.com/feranno_/status/1781864428990058784" },
  { image: "images/imagination/death-note-light-in-the-rain-5.jpg", title: "Death Note Light in the Rain 5", threads: ["death note"], added: "2024-04-20",
    source: "https://x.com/feranno_/status/1781864348706836927" },
  { image: "images/imagination/death-note-light-in-the-rain-6.jpg", title: "Death Note Light in the Rain 6", threads: ["death note"], added: "2024-04-20",
    source: "https://x.com/feranno_/status/1781864348706836927" },
  { image: "images/imagination/death-note-light-in-the-rain-7.jpg", title: "Death Note Light in the Rain 7", threads: ["death note"], added: "2024-04-20",
    source: "https://x.com/feranno_/status/1781864348706836927" },
  { image: "images/imagination/death-note-light-in-the-rain-8.jpg", title: "Death Note Light in the Rain 8", threads: ["death note"], added: "2024-04-20",
    source: "https://x.com/feranno_/status/1781864348706836927" },
  { image: "images/imagination/one-piece-punk-hazard-two-years-later.jpg", title: "One Piece Punk Hazard Two Years Later", threads: ["one piece"], added: "2024-04-20", note: "2 years later / Punk Hazard",
    source: "https://x.com/feranno_/status/1781863245143552378" },
  { image: "images/imagination/one-piece-arabasta-pre-timeskip.jpg", title: "One Piece Arabasta Pre Timeskip", threads: ["one piece"], added: "2024-04-20", note: "Pre-timeskip / Arabasta",
    source: "https://x.com/feranno_/status/1781863154332598276" },
  { image: "images/imagination/one-piece-smoker-1.jpg", title: "One Piece Smoker 1", threads: ["one piece"], added: "2024-04-20",
    source: "https://x.com/feranno_/status/1781863009125826928" },
  { image: "images/imagination/one-piece-smoker-2.jpg", title: "One Piece Smoker 2", threads: ["one piece"], added: "2024-04-20",
    source: "https://x.com/feranno_/status/1781863009125826928" },
  { image: "images/imagination/one-piece-smoker-3.jpg", title: "One Piece Smoker 3", threads: ["one piece"], added: "2024-04-20",
    source: "https://x.com/feranno_/status/1781863009125826928" },
  { image: "images/imagination/one-piece-smoker-4.jpg", title: "One Piece Smoker 4", threads: ["one piece"], added: "2024-04-20",
    source: "https://x.com/feranno_/status/1781863009125826928" },
  { image: "images/imagination/one-piece-sabaody-archipelago-1.jpg", title: "One Piece Sabaody Archipelago 1", threads: ["one piece"], added: "2024-04-19", note: "One Piece / Sabaody Archipelago",
    source: "https://x.com/feranno_/status/1781569834993819805" },
  { image: "images/imagination/one-piece-sabaody-archipelago-2.jpg", title: "One Piece Sabaody Archipelago 2", threads: ["one piece"], added: "2024-04-19", note: "One Piece / Sabaody Archipelago",
    source: "https://x.com/feranno_/status/1781569834993819805" },
  { image: "images/imagination/one-piece-sabaody-archipelago-3.jpg", title: "One Piece Sabaody Archipelago 3", threads: ["one piece"], added: "2024-04-19", note: "One Piece / Sabaody Archipelago",
    source: "https://x.com/feranno_/status/1781569834993819805" },
  { image: "images/imagination/one-piece-sabaody-archipelago-4.jpg", title: "One Piece Sabaody Archipelago 4", threads: ["one piece"], added: "2024-04-19", note: "One Piece / Sabaody Archipelago",
    source: "https://x.com/feranno_/status/1781569834993819805" },
  { image: "images/imagination/death-note-justice-will-prevail-manga.jpg", title: "Death Note Justice Will Prevail Manga", threads: ["death note"], added: "2024-04-12",
    source: "https://x.com/feranno_/status/1778879205419426169" },
  { image: "images/imagination/death-note-light-alone.jpg", title: "Death Note Light Alone", threads: ["death note"], added: "2024-04-12",
    source: "https://x.com/feranno_/status/1778879122187677887" },
  { image: "images/imagination/legend-of-the-galactic-heroes-1.jpg", title: "Legend of the Galactic Heroes 1", threads: ["legend of the galactic heroes"], added: "2024-04-12",
    source: "https://x.com/feranno_/status/1778852149453279473" },
  { image: "images/imagination/legend-of-the-galactic-heroes-2.jpg", title: "Legend of the Galactic Heroes 2", threads: ["legend of the galactic heroes"], added: "2024-04-12",
    source: "https://x.com/feranno_/status/1778852123842957781" },
  { image: "images/imagination/legend-of-the-galactic-heroes-3.jpg", title: "Legend of the Galactic Heroes 3", threads: ["legend of the galactic heroes"], added: "2024-04-12",
    source: "https://x.com/feranno_/status/1778852089328021813" },
  { image: "images/imagination/legend-of-the-galactic-heroes-4.jpg", title: "Legend of the Galactic Heroes 4", threads: ["legend of the galactic heroes"], added: "2024-04-12",
    source: "https://x.com/feranno_/status/1778852051361182158" },
  { image: "images/imagination/grimgar-campfire-1.jpg", title: "Grimgar Campfire 1", threads: ["grimgar"], added: "2024-04-12",
    source: "https://x.com/feranno_/status/1778846544525156496" },
  { image: "images/imagination/grimgar-campfire-2.jpg", title: "Grimgar Campfire 2", threads: ["grimgar"], added: "2024-04-12",
    source: "https://x.com/feranno_/status/1778846438442905746" },
  { image: "images/imagination/grimgar-learning-to-hunt-1.jpg", title: "Grimgar Learning to Hunt 1", threads: ["grimgar"], added: "2024-04-12", note: "to watch the gang learn to hunt",
    source: "https://x.com/feranno_/status/1778845977908236708" },
  { image: "images/imagination/grimgar-learning-to-hunt-2.jpg", title: "Grimgar Learning to Hunt 2", threads: ["grimgar"], added: "2024-04-12", note: "to watch the gang learn to hunt",
    source: "https://x.com/feranno_/status/1778845977908236708" },
  { image: "images/imagination/grimgar-learning-to-hunt-3.jpg", title: "Grimgar Learning to Hunt 3", threads: ["grimgar"], added: "2024-04-12", note: "to watch the gang learn to hunt",
    source: "https://x.com/feranno_/status/1778845977908236708" },
  { image: "images/imagination/grimgar-learning-to-hunt-4.jpg", title: "Grimgar Learning to Hunt 4", threads: ["grimgar"], added: "2024-04-12", note: "to watch the gang learn to hunt",
    source: "https://x.com/feranno_/status/1778845977908236708" },
  { image: "images/imagination/grimgar-day-after-day-1.jpg", title: "Grimgar Day After Day 1", threads: ["grimgar"], added: "2024-04-12", note: "But they make it work day after day, because if they don't, they'll starve.",
    source: "https://x.com/feranno_/status/1778845152163115122" },
  { image: "images/imagination/grimgar-day-after-day-2.jpg", title: "Grimgar Day After Day 2", threads: ["grimgar"], added: "2024-04-12", note: "But they make it work day after day, because if they don't, they'll starve.",
    source: "https://x.com/feranno_/status/1778845152163115122" },
  { image: "images/imagination/grimgar-day-after-day-3.jpg", title: "Grimgar Day After Day 3", threads: ["grimgar"], added: "2024-04-12", note: "But they make it work day after day, because if they don't, they'll starve.",
    source: "https://x.com/feranno_/status/1778845152163115122" },
  { image: "images/imagination/grimgar-day-after-day-4.jpg", title: "Grimgar Day After Day 4", threads: ["grimgar"], added: "2024-04-12", note: "But they make it work day after day, because if they don't, they'll starve.",
    source: "https://x.com/feranno_/status/1778845152163115122" },
  { image: "images/imagination/grimgar-party-1.jpg", title: "Grimgar Party 1", threads: ["grimgar"], added: "2024-04-12",
    source: "https://x.com/feranno_/status/1778844937058234577" },
  { image: "images/imagination/grimgar-party-2.jpg", title: "Grimgar Party 2", threads: ["grimgar"], added: "2024-04-12",
    source: "https://x.com/feranno_/status/1778844937058234577" },
  { image: "images/imagination/grimgar-manato.jpg", title: "Grimgar Manato", threads: ["grimgar"], added: "2024-04-12", note: "Manato was overburdened with everyone relying on him.",
    source: "https://x.com/feranno_/status/1778844417581101309" },
  { image: "images/imagination/grimgar-ranta.jpg", title: "Grimgar Ranta", threads: ["grimgar"], added: "2024-04-12", note: "Ranta has a personality that almost no one can get along with",
    source: "https://x.com/feranno_/status/1778844319375667402" },
  { image: "images/imagination/grimgar-small-mistakes-1.jpg", title: "Grimgar Small Mistakes 1", threads: ["grimgar"], added: "2024-04-12", note: "I could resonate with him making small mistakes",
    source: "https://x.com/feranno_/status/1778844073543225692" },
  { image: "images/imagination/grimgar-small-mistakes-2.jpg", title: "Grimgar Small Mistakes 2", threads: ["grimgar"], added: "2024-04-12", note: "I could resonate with him making small mistakes",
    source: "https://x.com/feranno_/status/1778844073543225692" },
  { image: "images/imagination/grimgar-small-mistakes-3.jpg", title: "Grimgar Small Mistakes 3", threads: ["grimgar"], added: "2024-04-12", note: "I could resonate with him making small mistakes",
    source: "https://x.com/feranno_/status/1778844073543225692" },
  { image: "images/imagination/grimgar-small-mistakes-4.jpg", title: "Grimgar Small Mistakes 4", threads: ["grimgar"], added: "2024-04-12", note: "I could resonate with him making small mistakes",
    source: "https://x.com/feranno_/status/1778844073543225692" },
  { image: "images/imagination/grimgar-just-people-1.jpg", title: "Grimgar Just People 1", threads: ["grimgar"], added: "2024-04-12", note: "Just people. They don't forget that.",
    source: "https://x.com/feranno_/status/1778690514113712518" },
  { image: "images/imagination/grimgar-just-people-2.jpg", title: "Grimgar Just People 2", threads: ["grimgar"], added: "2024-04-12", note: "Just people. They don't forget that.",
    source: "https://x.com/feranno_/status/1778690514113712518" },
  { image: "images/imagination/grimgar-just-people-3.jpg", title: "Grimgar Just People 3", threads: ["grimgar"], added: "2024-04-12", note: "Just people. They don't forget that.",
    source: "https://x.com/feranno_/status/1778690514113712518" },
  { image: "images/imagination/grimgar-just-people-4.jpg", title: "Grimgar Just People 4", threads: ["grimgar"], added: "2024-04-12", note: "Just people. They don't forget that.",
    source: "https://x.com/feranno_/status/1778690514113712518" },
  { image: "images/imagination/grimgar-camp.jpg", title: "Grimgar Camp", threads: ["grimgar"], added: "2024-04-12",
    source: "https://x.com/feranno_/status/1778690299528937695" },
  { image: "images/imagination/overlord-ainz-and-albedo.jpg", title: "Overlord Ainz and Albedo", threads: ["anime moments"], added: "2024-04-12", note: "The strongest and smartest people in the world weren't summoned.",
    source: "https://x.com/feranno_/status/1778688416475226455" },
  { image: "images/imagination/grimgar-the-leftovers.jpg", title: "Grimgar the Leftovers", threads: ["grimgar"], added: "2024-04-11", note: "The leftovers, the undesirables, are our main characters.",
    source: "https://x.com/feranno_/status/1778673576654283096" },
  { image: "images/imagination/sword-art-online-aincrad.jpg", title: "Sword Art Online Aincrad", threads: ["sword art online"], added: "2024-04-11",
    source: "https://x.com/feranno_/status/1778580492721508624" },
  { image: "images/imagination/sword-art-online-1.jpg", title: "Sword Art Online 1", threads: ["sword art online"], added: "2024-04-11",
    source: "https://x.com/feranno_/status/1778562571005755755" },
  { image: "images/imagination/sword-art-online-2.jpg", title: "Sword Art Online 2", threads: ["sword art online"], added: "2024-04-11",
    source: "https://x.com/feranno_/status/1778562571005755755" },
  { image: "images/imagination/sword-art-online-3.jpg", title: "Sword Art Online 3", threads: ["sword art online"], added: "2024-04-11",
    source: "https://x.com/feranno_/status/1778562571005755755" },
  { image: "images/imagination/sword-art-online-4.jpg", title: "Sword Art Online 4", threads: ["sword art online"], added: "2024-04-11",
    source: "https://x.com/feranno_/status/1778562571005755755" },
  { image: "images/imagination/resting-on-red-earth-1.jpg", title: "Resting on Red Earth 1", threads: ["anime moments"], added: "2022-07-25",
    source: "https://x.com/feranno_/status/1551762706222292992" },
  { image: "images/imagination/resting-on-red-earth-2.jpg", title: "Resting on Red Earth 2", threads: ["anime moments"], added: "2022-07-25",
    source: "https://x.com/feranno_/status/1551762444900438016" },
  { image: "images/imagination/dim-apartment-1.jpg", title: "Dim Apartment 1", threads: ["anime moments"], added: "2022-07-25",
    source: "https://x.com/feranno_/status/1551762176989229056" },
  { image: "images/imagination/dim-apartment-2.jpg", title: "Dim Apartment 2", threads: ["anime moments"], added: "2022-07-25",
    source: "https://x.com/feranno_/status/1551762176989229056" },
  { image: "images/imagination/dim-apartment-3.jpg", title: "Dim Apartment 3", threads: ["anime moments"], added: "2022-07-25",
    source: "https://x.com/feranno_/status/1551762176989229056" },
  { image: "images/imagination/dim-apartment-4.jpg", title: "Dim Apartment 4", threads: ["anime moments"], added: "2022-07-25",
    source: "https://x.com/feranno_/status/1551762176989229056" },
  { image: "images/imagination/devin-elle-kurtz-whale-shark.jpg", title: "Devin Elle Kurtz Whale Shark", threads: ["devin elle kurtz"], added: "2021-09-28", note: "Devin Elle Kurtz",
    source: "https://x.com/feranno_/status/1443076645003350017" },
  { image: "images/imagination/devin-elle-kurtz-aquarium-1.jpg", title: "Devin Elle Kurtz Aquarium 1", threads: ["devin elle kurtz"], added: "2021-09-28",
    source: "https://x.com/feranno_/status/1443076421862281221" },
  { image: "images/imagination/devin-elle-kurtz-aquarium-2.jpg", title: "Devin Elle Kurtz Aquarium 2", threads: ["devin elle kurtz"], added: "2021-09-28",
    source: "https://x.com/feranno_/status/1443076421862281221" },
  { image: "images/imagination/devin-elle-kurtz-aquarium-3.jpg", title: "Devin Elle Kurtz Aquarium 3", threads: ["devin elle kurtz"], added: "2021-09-28",
    source: "https://x.com/feranno_/status/1443076421862281221" },
  { image: "images/imagination/devin-elle-kurtz-aquarium-4.jpg", title: "Devin Elle Kurtz Aquarium 4", threads: ["devin elle kurtz"], added: "2021-09-28",
    source: "https://x.com/feranno_/status/1443076421862281221" },
  { image: "images/imagination/devin-elle-kurtz-jellyfish-tower.jpg", title: "Devin Elle Kurtz Jellyfish Tower", threads: ["devin elle kurtz"], added: "2021-09-28",
    source: "https://x.com/feranno_/status/1443075830394064898" },
  { image: "images/imagination/devin-elle-kurtz-aquarium-cafe.jpg", title: "Devin Elle Kurtz Aquarium Cafe", threads: ["devin elle kurtz"], added: "2021-09-28",
    source: "https://x.com/feranno_/status/1443075830394064898" },
  { image: "images/imagination/devin-elle-kurtz-greenhouse-1.jpg", title: "Devin Elle Kurtz Greenhouse 1", threads: ["devin elle kurtz"], added: "2021-09-28",
    source: "https://x.com/feranno_/status/1443075033333649409" },
  { image: "images/imagination/devin-elle-kurtz-greenhouse-2.jpg", title: "Devin Elle Kurtz Greenhouse 2", threads: ["devin elle kurtz"], added: "2021-09-28",
    source: "https://x.com/feranno_/status/1443075033333649409" },
  { image: "images/imagination/one-piece-blackbeard-dreams-never-end.jpg", title: "Blackbeard: People's Dreams Never End", threads: ["one piece"], added: "2021-09-17", note: "I'll come by to visit sometimes. Don't worry, people's dreams never end.",
    source: "https://x.com/feranno_/status/1439087312911151104" },
  { image: "images/imagination/made-in-abyss-orth-bridge-b.jpg", title: "Made in Abyss Orth Bridge B", threads: ["made in abyss"], added: "2021-09-17", note: "Made In Abyss",
    source: "https://x.com/feranno_/status/1439049713588789248" },
  { image: "images/imagination/made-in-abyss-ozen-b.jpg", title: "Made in Abyss Ozen B", threads: ["made in abyss"], added: "2021-09-17", note: "Made in Abyss / Ozen",
    source: "https://x.com/feranno_/status/1439038576826716160" },
  { image: "images/imagination/your-name-comet.jpg", title: "Your Name Comet", threads: ["anime moments"], added: "2021-09-17", note: "Your Name",
    source: "https://x.com/feranno_/status/1439035553761140737" },
  { image: "images/imagination/whisper-of-the-heart-tsutomu-komano-quote.jpg", title: "Whisper of the Heart Tsutomu Komano Quote", threads: ["anime moments"], added: "2021-09-15",
    source: "https://x.com/feranno_/status/1438215418930413578" },
  { image: "images/imagination/cd-visuals-sound-presence-content-1.jpg", title: "CD Visuals Sound Presence Content 1", threads: ["notes"], added: "2021-09-15", note: "CD",
    source: "https://x.com/feranno_/status/1438163774012379136" },
  { image: "images/imagination/cd-visuals-sound-presence-content-2.jpg", title: "CD Visuals Sound Presence Content 2", threads: ["notes"], added: "2021-09-15", note: "CD",
    source: "https://x.com/feranno_/status/1438163774012379136" },
  { image: "images/imagination/cd-visuals-sound-presence-content-3.jpg", title: "CD Visuals Sound Presence Content 3", threads: ["notes"], added: "2021-09-15", note: "CD",
    source: "https://x.com/feranno_/status/1438163774012379136" },
  { image: "images/imagination/cd-visuals-sound-presence-content-4.jpg", title: "CD Visuals Sound Presence Content 4", threads: ["notes"], added: "2021-09-15", note: "CD",
    source: "https://x.com/feranno_/status/1438163774012379136" },
  { image: "images/imagination/isao-takahata-animating-reality-1.jpg", title: "Isao Takahata Animating Reality 1", threads: ["isao takahata"], added: "2021-08-23",
    source: "https://x.com/feranno_/status/1430026055457198084" },
  { image: "images/imagination/isao-takahata-animating-reality-2.jpg", title: "Isao Takahata Animating Reality 2", threads: ["isao takahata"], added: "2021-08-23",
    source: "https://x.com/feranno_/status/1430026055457198084" },
  { image: "images/imagination/isao-takahata-animating-reality-3.jpg", title: "Isao Takahata Animating Reality 3", threads: ["isao takahata"], added: "2021-08-23",
    source: "https://x.com/feranno_/status/1430026055457198084" },
  { image: "images/imagination/isao-takahata-animating-reality-4.jpg", title: "Isao Takahata Animating Reality 4", threads: ["isao takahata"], added: "2021-08-23",
    source: "https://x.com/feranno_/status/1430026055457198084" },
  { image: "images/imagination/isao-takahata-animating-reality-5.jpg", title: "Isao Takahata Animating Reality 5", threads: ["isao takahata"], added: "2021-08-23",
    source: "https://x.com/feranno_/status/1430025536386998278" },
  { image: "images/imagination/isao-takahata-animating-reality-6.jpg", title: "Isao Takahata Animating Reality 6", threads: ["isao takahata"], added: "2021-08-23",
    source: "https://x.com/feranno_/status/1430025536386998278" },
  { image: "images/imagination/isao-takahata-animating-reality-7.jpg", title: "Isao Takahata Animating Reality 7", threads: ["isao takahata"], added: "2021-08-23",
    source: "https://x.com/feranno_/status/1430025536386998278" },
  { image: "images/imagination/isao-takahata-animating-reality-8.jpg", title: "Isao Takahata Animating Reality 8", threads: ["isao takahata"], added: "2021-08-23",
    source: "https://x.com/feranno_/status/1430025536386998278" },
  { image: "images/imagination/isao-takahata-animating-reality-title.jpg", title: "Isao Takahata Animating Reality Title", threads: ["isao takahata"], added: "2021-08-22", note: "Isao Takahata / Animating Reality",
    source: "https://x.com/feranno_/status/1429648404771053569" },
  { image: "images/imagination/favorite-nen-ability.jpg", title: "Favorite Nen Ability", threads: ["hunter x hunter"], added: "2021-08-21", note: "favorite nen ability",
    source: "https://x.com/feranno_/status/1429335617230434311" },
  { image: "images/imagination/ludus-playful-love.jpg", title: "Ludus Playful Love", threads: ["kinds of love"], added: "2021-08-16", note: "ludus : playful, fun love",
    source: "https://x.com/feranno_/status/1427209645987225601" },
  { image: "images/imagination/philautia-self-love.jpg", title: "Philautia Self Love", threads: ["kinds of love"], added: "2021-08-16", note: "philautia : self love",
    source: "https://x.com/feranno_/status/1427209565775360002" },
  { image: "images/imagination/eros-passionate-love.jpg", title: "Eros Passionate Love", threads: ["kinds of love"], added: "2021-08-16", note: "eros : passionate, sensual, fiery love",
    source: "https://x.com/feranno_/status/1427209462951993346" },
  { image: "images/imagination/philia-deep-friendship.jpg", title: "Philia Deep Friendship", threads: ["kinds of love"], added: "2021-08-16", note: "philia : deep friendship",
    source: "https://x.com/feranno_/status/1427209383952355331" },
  { image: "images/imagination/pragma-long-standing-love.jpg", title: "Pragma Long Standing Love", threads: ["kinds of love"], added: "2021-08-16", note: "pragma : practical, dutiful, long-standing love",
    source: "https://x.com/feranno_/status/1427209272543223809" },
  { image: "images/imagination/sky-over-the-highway.jpg", title: "Sky Over the Highway", threads: ["everyday"], added: "2021-07-31",
    source: "https://x.com/feranno_/status/1421377827677511689" },
  { image: "images/imagination/back-from-the-la-trip.jpg", title: "Back from the LA Trip", threads: ["everyday"], added: "2021-07-31", note: "Came back from the LA trip.",
    source: "https://x.com/feranno_/status/1421375140034535424" },
  { image: "images/imagination/eva-heinemann-quote.jpg", title: "Eva Heinemann Quote", threads: ["monster"], added: "2021-07-20",
    source: "https://x.com/feranno_/status/1417690518138413059" },
  { image: "images/imagination/boris-konev-quote.jpg", title: "Boris Konev Quote", threads: ["legend of the galactic heroes"], added: "2021-07-20", note: "Boris Konev on Julian Minci being too close to Yang Wen Li",
    source: "https://x.com/feranno_/status/1417639889277837313" },
  { image: "images/imagination/hidehiro-hanade-quote-1.jpg", title: "Hidehiro Hanade Quote 1", threads: ["anime moments"], added: "2021-07-18",
    source: "https://x.com/feranno_/status/1416943404311744514" },
  { image: "images/imagination/hidehiro-hanade-quote-2.jpg", title: "Hidehiro Hanade Quote 2", threads: ["anime moments"], added: "2021-07-20",
    source: "https://x.com/feranno_/status/1417548102697840640" },
  { image: "images/imagination/natsuki-subaru-quote.jpg", title: "Natsuki Subaru Quote", threads: ["re:zero"], added: "2021-07-18",
    source: "https://x.com/feranno_/status/1416939468804681728" },
];


// ---------- Ideas: a second way to group, by what a picture means ----------
// Each idea is framed the way Aleczandxr titles his essays: one character's
// inner logic, stated as a claim ("Meruem: Hunter x Hunter's Lesson in Power",
// "The Loneliest Character in Hunter x Hunter"). A picture can sit in several.
//   title    the full title, Title Case
//   short    a tab-sized name
//   thesis   one sentence, in my own words. Left "" until I write it.
//   match    which pictures: a pattern on the file name, or a show thread
const IDEAS = [
  { id: "leftovers", title: "Grimgar: The Leftovers Are Our Main Characters", short: "The Leftovers",
    thesis: "",
    match: /^(grimgar|overlord)/ },
  { id: "meruem", title: "Meruem: Hunter x Hunter's Lesson in Power", short: "Meruem's Lesson",
    thesis: "",
    match: /^meruem/ },
  { id: "kuzan", title: "Kuzan's Uncertainty", short: "Kuzan's Uncertainty",
    thesis: "Kuzan's ideals are the result of his uncertainty, and only when he becomes free of the system does he stop being filled with it.",
    match: /^one-piece-(kuzan|punk-hazard)/ },
  { id: "lucci", title: "Rob Lucci: One Piece's Obedient Justice", short: "Obedient Justice",
    thesis: "",
    match: /^one-piece-(lucci|luffy-vs|smoker|arabasta|sabaody|borsalino)/ },
  { id: "loneliest", title: "The Loneliest Character in Hunter x Hunter", short: "The Loneliest Character",
    thesis: "",
    match: /^(kurapika|hunter-x-hunter-succession-war|favorite-nen)/ },
  { id: "gon", title: "The Morality of Gon Freecss", short: "Gon's Morality",
    thesis: "",
    match: /^(gon-|hunter-x-hunter-(manga-page|figure|top-tier|character-grid|mbti)|hunter-bylaws|i-have-no-money)/ },
  { id: "detectives", title: "Death Note's Two Detectives", short: "Two Detectives",
    thesis: "",
    match: /^death-note/ },
  { id: "abyss", title: "Riko's Journey to the Bottom of the Abyss", short: "Riko's Journey",
    thesis: "",
    match: /^(made-in-abyss|curse-of-the-abyss)/ },
  { id: "dreams", title: "People's Dreams Never End", short: "Dreams Never End",
    thesis: "",
    match: /^(one-piece-blackbeard|whisper-of-the-heart|your-name|made-in-abyss-tomorrow|hidehiro-hanade|natsuki-subaru)/ },
  { id: "kayaba", title: "Kayaba Akihiko's Reason to Build a World", short: "Building a World",
    thesis: "I started building a computer because I wanted to understand the Cardinal System running Aincrad. Inspiration is very important to me.",
    match: /^(sword-art-online|kayaba|heathcliff|game-master|cardinal|world-seed|tinycpu)/ },
  { id: "sketch", title: "Isao Takahata: The Beauty of an Unfinished Sketch", short: "The Unfinished Sketch",
    thesis: "",
    match: /^(isao-takahata|princess-kaguya|tale-of-the-princess)/ },
  { id: "wolfwood", title: "Wolfwood's Reason to Carry the Cross", short: "Wolfwood's Cross",
    thesis: "",
    match: /^trigun/ },
];

const fileOf = (piece) => (piece.image ?? "").split("/").pop().replace(/\.jpg$/, "");
// The ideas a picture belongs to, as { id, title, short, thesis }
function ideasOf(piece) {
  if (piece.standIn) return [];
  return IDEAS.filter((idea) => idea.match.test(fileOf(piece)));
}

// ---------- Names: one rule for every label on the page ----------
// Works, people, places and ideas are Title Case; small words stay lower
// ("Made in Abyss", "Hunter x Hunter"). UI words (Field, Wall, All) are
// written as they are, in sentence case.
const PROPER = { "re:zero": "Re:Zero", "sword art online": "Sword Art Online", "devin elle kurtz": "Devin Elle Kurtz" };
const SMALL = new Set(["a", "an", "the", "and", "or", "of", "in", "on", "at", "to", "for", "x", "vs", "with", "by"]);
function titleCase(text) {
  if (PROPER[text]) return PROPER[text];
  return text.split(" ").map((w, i) => (i > 0 && SMALL.has(w)) ? w : w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}
const nameOf = (thread) => titleCase(thread);

// ---------- Stand-ins (only with ?demo) ----------
// Shaped like real wallpapers and photos (tall phone walls, wide desktop
// ones), so the flow can be judged before there are pictures to fill it.

const STAND_INS = [
  // [width / height, hue, threads]
  [9 / 16, 262, ["light", "solitude"]],
  [4 / 5, 18, ["care", "time"]],
  [16 / 9, 205, ["scale", "origin"]],
  [2 / 3, 330, ["light", "care"]],
  [1, 160, ["time", "scale"]],
  [3 / 4, 40, ["origin", "time"]],
  [9 / 16, 225, ["solitude", "scale"]],
  [16 / 10, 290, ["light", "origin"]],
  [4 / 5, 190, ["care", "solitude"]],
  [2 / 3, 10, ["time"]],
  [3 / 2, 245, ["scale", "light"]],
  [9 / 16, 140, ["origin", "care"]],
  [1, 300, ["solitude", "time"]],
  [4 / 5, 215, ["light"]],
];

function standIns() {
  return STAND_INS.map(([ratio, hue, threads], i) => ({
    standIn: true, ratio, hue, threads,
    title: `Stand-in ${String(i + 1).padStart(2, "0")}`,
    alt: "", added: "",
  }));
}

// What a page shows: the real pieces, plus stand-ins with ?demo
function piecesFor(search = location.search) {
  const demo = new URLSearchParams(search).has("demo");
  return demo ? [...PIECES, ...standIns()] : [...PIECES];
}


// ---------- Threads: how pieces connect ----------

// Every thread, most-carried first: [{ name, count }]
function threadsOf(pieces) {
  const counts = new Map();
  for (const piece of pieces) for (const t of piece.threads ?? []) counts.set(t, (counts.get(t) ?? 0) + 1);
  return [...counts].map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

// The pieces that share at least one thread with `piece`, most-shared first:
// [{ piece, via: ["light", …] }]
function connectionsOf(piece, pieces) {
  const mine = new Set(piece.threads ?? []);
  return pieces.filter((other) => other !== piece)
    .map((other) => ({ piece: other, via: (other.threads ?? []).filter((t) => mine.has(t)) }))
    .filter((c) => c.via.length)
    .sort((a, b) => b.via.length - a.via.length);
}


// ---------- Drawing ----------

// Image paths in PIECES are from the site root; this finds the root from
// wherever the page is (imagination/, practice/imagination/, …).
const ROOT = new URL("../", document.currentScript.src);
const srcOf = (piece) => new URL(piece.image, ROOT).href;
// Its small copy: images/imagination/x.jpg → images/imagination/thumbs/x.jpg
const thumbOf = (piece) => new URL(piece.image.replace(/([^/]+)$/, "thumbs/$1"), ROOT).href;

// The picture itself: an <img>, or a gradient block for a stand-in
function pictureOf(piece, { eager = false, full = false } = {}) {
  if (piece.standIn) {
    const block = document.createElement("div");
    block.className = "stand-in";
    block.style.aspectRatio = String(piece.ratio);
    block.style.setProperty("--hue", piece.hue);
    block.setAttribute("role", "img");
    block.setAttribute("aria-label", `${piece.title} (a stand-in for a picture)`);
    return block;
  }
  const img = document.createElement("img");
  img.src = full ? srcOf(piece) : thumbOf(piece);
  if (!full) img.addEventListener("error", () => { if (img.src !== srcOf(piece)) img.src = srcOf(piece); }, { once: true });
  img.alt = piece.alt ?? piece.title ?? "";
  img.loading = eager ? "eager" : "lazy";
  img.decoding = "async";
  return img;
}

// "2026-11-28" → "Nov 28, 2026"
function formatDate(iso) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  const month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m - 1];
  return `${month} ${d}, ${y}`;
}

const prefersLessMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;


// ---------- The lightbox: one picture, large ----------
// Shared by all three drafts. With { connections: true } it also lists the
// pictures this one shares a thread with, so you can walk the web of them.
//   open(index)          show pieces[index]
//   onThread(name)       called when a thread inside it is clicked
function makeLightbox(pieces, { connections = false, onThread = null } = {}) {
  const box = document.createElement("div");
  box.className = "lightbox";
  box.hidden = true;
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.innerHTML = `
    <button class="lb-close" type="button" aria-label="Close">×</button>
    <button class="lb-step lb-prev" type="button" aria-label="Previous picture">‹</button>
    <figure class="lb-figure"><div class="lb-media"></div>
      <figcaption class="lb-text">
        <p class="lb-meta"></p>
        <h2 class="lb-title"></h2>
        <p class="lb-note"></p>
        <div class="lb-threads"></div>
        <div class="lb-links"></div>
      </figcaption>
    </figure>
    <button class="lb-step lb-next" type="button" aria-label="Next picture">›</button>`;
  document.body.appendChild(box);

  const $ = (sel) => box.querySelector(sel);
  let at = -1;
  let returnFocus = null;

  function show(index) {
    at = (index + pieces.length) % pieces.length;
    const piece = pieces[at];
    $(".lb-media").replaceChildren(pictureOf(piece, { eager: true, full: true }));
    $(".lb-title").textContent = piece.title ?? "";
    box.setAttribute("aria-label", piece.title ?? "Picture");
    $(".lb-meta").textContent = [`${at + 1} of ${pieces.length}`, formatDate(piece.added)].filter(Boolean).join(" · ");
    if (piece.source) {                            // "the post ↗", back to where it came from
      const a = document.createElement("a");
      a.className = "lb-source";
      a.href = piece.source;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = "the post ↗";
      $(".lb-meta").append(" · ", a);
    }
    $(".lb-note").textContent = piece.note ?? "";
    $(".lb-note").hidden = !piece.note;

    $(".lb-threads").replaceChildren(...(piece.threads ?? []).map((name) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "thread";
      b.textContent = nameOf(name);
      if (onThread) b.addEventListener("click", () => { close(); onThread(name); });
      else b.disabled = true;
      return b;
    }));

    const links = $(".lb-links");
    links.hidden = !connections;
    if (connections) {
      const found = connectionsOf(piece, pieces);
      const head = document.createElement("p");
      head.className = "lb-links-head";
      head.textContent = found.length
        ? `Shares a thread with ${found.length} other${found.length === 1 ? "" : "s"}`
        : "Nothing shares a thread with this yet.";
      const strip = document.createElement("div");
      strip.className = "lb-strip";
      for (const { piece: other, via } of found.slice(0, 8)) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "lb-link";
        b.title = `${other.title}: via ${via.join(", ")}`;
        const via_ = document.createElement("span");
        via_.textContent = via.join(" · ");
        b.append(pictureOf(other), via_);
        b.addEventListener("click", () => show(pieces.indexOf(other)));
        strip.appendChild(b);
      }
      links.replaceChildren(head, strip);
    }
    const single = pieces.length < 2;
    $(".lb-prev").hidden = single;
    $(".lb-next").hidden = single;
  }

  function open(index) {
    returnFocus = document.activeElement;
    show(index);
    box.hidden = false;
    document.body.style.overflow = "hidden";
    if (!prefersLessMotion()) box.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: "ease-out" });
    $(".lb-close").focus();
  }

  function close() {
    if (box.hidden) return;
    box.hidden = true;
    document.body.style.overflow = "";
    returnFocus?.focus?.();
  }

  $(".lb-close").addEventListener("click", close);
  $(".lb-prev").addEventListener("click", () => show(at - 1));
  $(".lb-next").addEventListener("click", () => show(at + 1));
  box.addEventListener("click", (e) => { if (e.target === box) close(); });
  document.addEventListener("keydown", (e) => {
    if (box.hidden) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") show(at - 1);
    else if (e.key === "ArrowRight") show(at + 1);
    else if (e.key === "Tab") {                    // keep focus inside
      const stops = [...box.querySelectorAll("button:not([hidden]):not([disabled])")].filter((b) => b.offsetParent);
      const i = stops.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); stops.at(-1).focus(); }
      else if (!e.shiftKey && i === stops.length - 1) { e.preventDefault(); stops[0].focus(); }
    }
  });

  return { open, close, isOpen: () => !box.hidden };
}

window.Imagination = { PIECES, IDEAS, ideasOf, nameOf, titleCase, standIns, piecesFor, threadsOf, connectionsOf, srcOf, thumbOf, pictureOf, formatDate, prefersLessMotion, makeLightbox };
})();
