// =========================================================
// animations.js - GSAP animations for the University Guide
// GSAP is loaded from ../gsap-public/minified/ before this file.
// Everything here is extra: if GSAP does not load, the pages
// still work and show all their content.
// =========================================================

// Stop here if GSAP is not available
if (window.gsap) {
  // Tell GSAP which plugins we use (only the ones that loaded)
  if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  if (window.MotionPathPlugin) gsap.registerPlugin(MotionPathPlugin);

  // gsap.matchMedia runs the code below only when the user has NOT
  // asked their system for reduced motion. If they have, nothing moves.
  const motion = gsap.matchMedia();

  motion.add("(prefers-reduced-motion: no-preference)", function () {

    // ---------- 1. Scroll guide (every page, desktop only) ----------
    // The yellow diamond travels down the dashed path as you scroll,
    // from the "home" icon to the graduation cap. Same as NextStep.
    const guidePath = document.querySelector("#scrollGuidePath");

    if (guidePath && window.MotionPathPlugin && window.ScrollTrigger) {
      gsap.to("#scrollGuideDiamond", {
        motionPath: {
          path: guidePath,
          align: guidePath,
          alignOrigin: [0.5, 0.5]
        },
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5
        }
      });
    }

    // ---------- 2. Home page: hero photos are "dealt" onto the table ----------
    const heroPhotos = document.querySelectorAll(".hero-photos img");

    if (heroPhotos.length > 0) {
      // Each photo slides up from below with a little extra spin,
      // one after another, then settles at its CSS rotation.
      gsap.from(heroPhotos, {
        y: 80,
        rotation: "+=10",
        opacity: 0,
        duration: 0.8,
        ease: "expo.out",
        stagger: 0.07,
        delay: 0.1
      });

      // The two little labels pop in after the photos
      gsap.from(".hero .floating-tag", {
        scale: 0.92,
        opacity: 0,
        duration: 0.4,
        ease: "back.out(1.6)",
        stagger: 0.06,
        delay: 0.45
      });
    }

    // ---------- 3. Detail page: the campus photo is uncovered ----------
    const detailPhoto = document.querySelector(".detail-photo img");

    if (detailPhoto) {
      // clip-path "inset" hides part of the image; animating it to 0
      // uncovers the photo from the bottom up, like opening a blind.
      // Kept short because people open many university pages in a row.
      gsap.fromTo(detailPhoto,
        { clipPath: "inset(100% 0% 0% 0%)", scale: 1.04 },
        { clipPath: "inset(0% 0% 0% 0%)", scale: 1, duration: 0.7, ease: "expo.out" }
      );
    }
  });

  // Reduced motion: nothing moves, but the hero photos still fade in gently
  motion.add("(prefers-reduced-motion: reduce)", function () {
    const heroPhotos = document.querySelectorAll(".hero-photos img");
    if (heroPhotos.length > 0) {
      gsap.from(heroPhotos, { opacity: 0, duration: 0.3, stagger: 0.05 });
    }
  });
}
