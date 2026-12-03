// Initialize Lenis Smooth Scroll
const lenis = new Lenis({
  duration: 1.2,
  easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
});

// Synchronize Lenis scroll with GSAP ScrollTrigger
lenis.on("scroll", ScrollTrigger.update);

gsap.ticker.add(time => {
  lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);

document.addEventListener("DOMContentLoaded", () => {
  console.log("Wari 2.0 initialized with Gulp & Partials!");
});
gsap.utils.toArray(".fadeUp").forEach(el => {
  gsap.fromTo(
    el,
    {
      opacity: 0,
      y: 150,
    },
    {
      opacity: 1,
      y: 0,
      duration: 2,
      delay: 0,
      ease: "power3.out",
      clearProps: "opacity,transform",

      scrollTrigger: {
        trigger: el,
        start: "top 80%",
        once: true,
        markers: false,
      },
    },
  );
});

// Text animation for all <p> elements using SplitText
gsap.utils.toArray(".text-animation").forEach(p => {
  // Check if element has text content to animate
  if (!p.textContent.trim()) return;

  const split = new SplitText(p, { type: "lines,words,chars" });

  gsap.from(split.words, {
    opacity: 0,
    y: 20,
    duration: 0.8,
    stagger: 0.05,
    ease: "power2.out",
    scrollTrigger: {
      trigger: p,
      start: "top 100%",
      end: "top 85%",
      toggleActions: "play none none reverse",
      markers: false,
    },
  });
});

gsap.utils.toArray(".section-animation").forEach(el => {
  gsap
    .timeline({
      scrollTrigger: {
        trigger: el,
        start: "top 100%",
        end: "bottom 75%",
        scrub: true,
        markers: false,
      },
    })
    .fromTo(el, { opacity: 0 }, { opacity: 1, duration: 1, ease: "power2.out" })
    .to(el, { opacity: 1, duration: 2, ease: "none" })
    .to(el, { opacity: 0, duration: 1, ease: "power2.in" });
});
gsap.timeline({
  scrollTrigger: {
    trigger: ".section-animation",
    start: "top 50%",
    end: "bottom 100%",
    scrub: true,
    markers: false,
  },
}).fromTo(
  ".section-animation-inner",
  { clipPath: "circle(27.2% at 50% 100%)" },
  { clipPath: "circle(100.1% at 50% 81%)", ease: "none" },
);



const audioElements = {
  bg: document.getElementById("bgAudio"),
  vithal: document.getElementById("vithalAudio"),
  pundarika: document.getElementById("pundarikaAudio"),
};

let currentAudio = null;
let audioUnlocked = false;

// Unlock audio after the first user interaction
function unlockAudio() {
  audioUnlocked = true;

  document.removeEventListener("click", unlockAudio);
  document.removeEventListener("scroll", unlockAudio);

  if (currentAudio) {
    playAudio(currentAudio);
  }
}

document.addEventListener("click", unlockAudio, { once: true });
document.addEventListener("scroll", unlockAudio, { once: true });


let currentAudio = null;
let audioUnlocked = false;

// Unlock audio on user interaction
function unlockAudio() {
  audioUnlocked = true;

  document.removeEventListener("click", unlockAudio);
  document.removeEventListener("touchstart", unlockAudio);

  if (currentAudio) {
    currentAudio.muted = false;
    currentAudio.play().catch(() => {});
  }
}

document.addEventListener("click", unlockAudio);
document.addEventListener("touchstart", unlockAudio);

// Play audio
function playAudio(audioElement) {
  if (!audioElement) return;

  // Already playing this audio
  if (currentAudio === audioElement && !audioElement.paused) {
    return;
  }

  // Stop previous audio
  if (currentAudio && currentAudio !== audioElement) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }

  currentAudio = audioElement;

  audioElement.muted = !audioUnlocked;

  audioElement.play().catch((error) => {
    console.warn("Audio playback failed:", error);
  });
}

// Stop audio only if it belongs to the current trigger
function stopAudio(audioElement) {
  if (currentAudio !== audioElement) return;

  audioElement.pause();
  audioElement.currentTime = 0;
  currentAudio = null;
}

// Reusable ScrollTrigger
function createAudioTrigger(trigger, audioElement) {
  ScrollTrigger.create({
    trigger: trigger,

    // Detect complete viewport visibility range
    start: "top bottom",
    end: "bottom top",

    onEnter: () => playAudio(audioElement),

    onLeave: () => stopAudio(audioElement),

    onEnterBack: () => playAudio(audioElement),

    onLeaveBack: () => stopAudio(audioElement),
  });
}

// Audio triggers
createAudioTrigger(".pundalikTxt", audioElements.pundarika);
createAudioTrigger(".map-box", audioElements.vithal);
createAudioTrigger(".lastSection", audioElements.pundarika);


// Moon Effect
// visibility code
const moonContainer = document.querySelector(".moon-container");

let moonTimeline = gsap.timeline({
  scrollTrigger: {
    trigger: ".map-box",
    start: "top top",
    end: "bottom bottom",
    markers: true,
    scrub: true,
  },
});
moonTimeline.fromTo("body", { "--overlay-opacity": 0.5 }, { "--overlay-opacity": -0.5 }, "a");
moonTimeline.to("body", { "--overlay-opacity": 0.5 }, "b");

const moon = document.querySelector(".moon");
const mask = document.querySelector(".mask");

ScrollTrigger.create({
  trigger: ".map-box",
  start: "top center",
  end: "bottom center",
  scrub: true,

  onUpdate: self => {
    const progress = self.progress; // 0 → 1 ONLY inside pathway

    if (progress <= 0.5) {
      // 🌘 Waning → 🌑
      const p = progress * 2;

      mask.style.right = "-5%";
      mask.style.left = "auto";

      mask.style.transform = `translateX(${p * 120}%)`;

      // moon.style.filter = `brightness(${1 + p})`;
    } else {
      // 🌑 → 🌒 Waxing
      const p = (progress - 0.5) * 2;

      mask.style.left = "-5%";
      mask.style.right = "auto";

      mask.style.transform = `translateX(${(1 - p) * -120}%)`;

      // moon.style.filter = `brightness(${p})`;
    }
  },
});

let lastSection = gsap.timeline({
  scrollTrigger: {
    trigger: ".lastSection",
    start: "top 0px",
    end: "500% bottom",
    markers: true,
    scrub: true,
    pin: true,
  },
});
// lastSection.fromTo("body", { "--overlay-opacity": 0 }, { "--overlay-opacity": 0 }, "a");
lastSection.to(".lastImages", { top: "-3070px" }, "a");
lastSection.to(".lastZoom", { scale: 1 }, "a");
