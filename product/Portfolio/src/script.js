import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { Draggable } from "gsap/Draggable";
import { ScrambleTextPlugin } from "gsap/all";

gsap.registerPlugin(Draggable) 
gsap.registerPlugin(ScrambleTextPlugin) 
gsap.registerPlugin(CustomEase);
CustomEase.create("snap", "M0,0 C0,0 0.056,0.52 0.056,0.52 0.056,0.52 0.071,0.483 0.071,0.483 0.071,0.483 0.1,0.5 0.1,0.5 0.1,0.5 1,0.5 1,0.5 ");
CustomEase.create("snap2", "M0,0 C0,0 0.348,1.225 0.348,1.225 0.348,1.225 0.653,0.891 0.653,0.891 0.653,0.891 0.854,1 0.854,1 0.854,1 1,1 1,1 ");


let sequenceOne = gsap.timeline();
sequenceOne.from("#BigArmAndScreen", { duration: 0.3, ease: "snap2", x: "-1000", delay: 0.2});
sequenceOne.to("#nameTitleOne", {
  duration: 2, 
  scrambleText: "BRAM"
}, "+=0.4");

sequenceOne.to("#nameTitleTwo", {
  duration: 2, 
  scrambleText: "Hooiveld"
}, "<");

let sequenceTwo = gsap.timeline();
sequenceTwo.from("#twoSmallAndScreen", { duration: 0.3, ease: "snap2", x: "-10vw", delay: 0.3});

sequenceTwo
  .set("#discriptionText", { opacity: 0 }, "<")
  .to(
    "#discriptionText",
    {
      keyframes: {
        opacity: [0, 1, 0, 0.8, 0, 0, 1, 0.2, 1],
        easeEach: "none"
      },
      duration: 0.9
    },
    "+=0.4"
  );


gsap.from("#twoArmsBigPicture", { duration: 0.3, ease: "snap2", y: "-70vh", delay: 0.2});
gsap.from("#navbar", {duration: 0.3, ease: "snap2", y: "-10vh", delay: 0.4});

gsap.to("#blackout", {
  keyframes: {
        opacity: [1, 0,],
        easeEach: "none"
      },
  duration: 2,
  onComplete: () => document.getElementById("blackout").remove(),
});

// JS for skills page

const cards = gsap.utils.toArray(".card");
const prevButton = document.querySelector("#prev");
const nextButton = document.querySelector("#next");

let active = 0;

function layout(animate = true) {
    const spacing = cards[0].offsetWidth * 0.5;
    cards.forEach((card, i) => {
        const offset = gsap.utils.wrap(-cards.length / 2, cards.length / 2, i - active);
        const isFront = offset === 0;
        const distance = Math.abs(offset);
        gsap.to(card, {
            x: offset * spacing,
            scale: 1.15 - distance * 0.2,
            filter: isFront ? "brightness(1)" : "brightness(0.4)",
            zIndex: cards.length - Math.abs(offset),
            duration: animate ? 0.6 : 0,
            ease: "power3.out",
        });
    });
}

function goTo(index) {
    active = gsap.utils.wrap(0, cards.length, index);
    layout();
}

if (cards.length) {
    nextButton?.addEventListener("click", () => goTo(active + 1));
    prevButton?.addEventListener("click", () => goTo(active - 1));

    cards.forEach((card, i) => card.addEventListener("click", () => goTo(i)));

    document.addEventListener("keydown", (event) => {
        if (event.key === "ArrowRight") goTo(active + 1);
        if (event.key === "ArrowLeft") goTo(active - 1);
    });

    window.addEventListener("resize", () => layout(false));
    layout(false);
}


gsap
  .to(
    "#skillnav",
    {
      keyframes: {
        opacity: [0, 1, 0, 0.8, 0, 0, 1, 0.2, 1],
        easeEach: "none"
      },
      duration: 0.9
    }
  );


  
gsap
  .to(
    "#skillContent",
    {
      keyframes: {
        opacity: [0, 1, 0, 0.8, 0, 0, 1, 0.2, 1],
        easeEach: "none"
      },
      duration: 0.9
    }
  );


// JS for projects page
const emptyCard = document.querySelector("#emptyCard");

if (emptyCard) {
    Draggable.create(emptyCard, {
        type: "x,y",
        bounds: document.querySelector("#container"),
        edgeResistance: 0.65,
        inertia: true,
        cursor: "grab",
        activeCursor: "grabbing",
    });
}