    // ---- Made in Abyss stills beside "imagination" ----
    // A small hand of cards; every few seconds the back card comes to the front.
    const ABYSS = ["made-in-abyss-tomorrow", "made-in-abyss-riko-reg-see-sunrise", "made-in-abyss-reg-enters-flower-field",
      "made-in-abyss-nanachi-childhood", "made-in-abyss-flower-field", "curse-of-the-abyss-layer1"];
    const hand = document.querySelector("#abyss, .abyss-spread");
    const cards = ABYSS.map((name) => {
      const img = document.createElement("img");
      img.src = `../images/imagination/thumbs/${name}.jpg`;
      img.alt = "";
      img.decoding = "async";
      return img;
    });
    function deal() {
      cards.forEach((img, i) => {
        const fromTop = cards.length - 1 - i;              // 0 = the card in front
        img.style.zIndex = String(i + 1);
        img.style.setProperty("--r", `${(fromTop - 1.5) * 4}deg`);
        img.style.setProperty("--x", `${fromTop * 2}px`);
        img.style.setProperty("--slot", String(3 - fromTop));
        img.style.opacity = fromTop > 3 ? "0" : "1";        // show four at a time
      });
    }
    hand.replaceChildren(...cards);
    deal();
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInterval(() => { if (!hand.matches(":hover")) { cards.unshift(cards.pop()); hand.prepend(cards[0]); deal(); } }, 3500);
    }
