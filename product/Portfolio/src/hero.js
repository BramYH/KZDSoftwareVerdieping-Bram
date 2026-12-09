import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrambleTextPlugin } from "gsap/all";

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