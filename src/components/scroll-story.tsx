"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Reel-style scroll storytelling (reference reels 1 + 4):
 * one persistent "product" — Quoreeb's portrait card — travels through the
 * page on a scrubbed timeline: it rotates in 3D, scales up/down, moves
 * left/right across section boundaries, crossfades into a project image,
 * while section backgrounds morph colour and giant headlines parallax
 * behind/in front of it. CSS 3D approximation (no WebGL model).
 * No-JS / reduced-motion: overlay never appears, sections stay readable.
 */
export function ScrollStory({ portrait, project, projectTitle }: {
  portrait: string; project: string; projectTitle: string;
}) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current;
    if (!el) return;
    const mobile = matchMedia("(max-width: 860px)").matches;
    // Side lanes only: card dwells left or right (opposite the copy),
    // crosses quickly through the middle at low opacity/small scale so
    // it never sits on text or CTAs. Lane = distance between lane edges.
    const lane = mobile ? 50 : 64; // vw
    const ctx = gsap.context(() => { // no selector scope: triggers live outside root
      const product = ".story-product";
      gsap.set(product, { xPercent: 0, yPercent: -50, rotationY: -18, scale: .82, opacity: 0 });
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: document.querySelector(".what") ? ".what" : ".seq", start: "top 95%",
          endTrigger: document.querySelector(".reviews") ? ".reviews" : ".contact", end: "top 80%",
          scrub: 1,
        },
      });
      // right lane (what / svc1 copy is left)
      tl.to(product, { opacity: .96, x: 0, rotationY: 18, rotationZ: -2, scale: .95, duration: .8 })
        .to(".story-img-project", { opacity: 0, duration: .2 }, 0)
        .to(product, { rotationY: -24, scale: 1.02, duration: .7 }) // dwell right
        // cross to left lane (svc2 copy flips right), dip mid-crossing
        .to(product, { x: `-${lane}vw`, rotationY: 30, rotationZ: 2, scale: .82,
          keyframes: [{ opacity: .3, duration: .18 }, { opacity: .96, duration: .22 }], duration: .4 })
        .to(product, { rotationY: -20, scale: .98, duration: .7 }) // dwell left
        // cross back right (svc3 copy left), crossfade to project image
        .to(product, { x: 0, rotationY: 26, rotationZ: -2, scale: .82,
          keyframes: [{ opacity: .3, duration: .18 }, { opacity: .96, duration: .22 }], duration: .4 })
        .to(".story-img-portrait", { opacity: 0, duration: .3 }, "<.2")
        .to(".story-img-project", { opacity: 1, duration: .3 }, "<")
        .to(".story-label", { opacity: 0, y: -8, duration: .2 }, "<")
        .to(".story-label-project", { opacity: 1, duration: .25 }, "<.1")
        .to(product, { rotationY: -16, scale: 1.05, duration: .7 }) // dwell right, work
        .to(product, { x: `-${lane * .18}vw`, rotationY: 14, scale: .85, opacity: 0, duration: .5 }); // exit

      // Hero stage: portrait arch rotates/scales away as you leave the hero.
      gsap.to(".hero-stage", {
        rotationY: mobile ? 10 : 26, scale: .86, x: mobile ? 0 : 90, opacity: .25, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
      });
      gsap.to(".hero h1", {
        x: mobile ? 0 : -70, opacity: .35, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
      });

      // Pinned storytelling beats: What-I-Do and CampusOS hold while
      // their orb/phone rotates and copy slides through.
      if (document.querySelector(".what")) gsap.timeline({
        scrollTrigger: { trigger: ".what", start: "top top", end: "+=45%", pin: true, scrub: 1, anticipatePin: 1 },
      })
        .fromTo(".what .orb", { rotationY: -50, scale: .8 }, { rotationY: 50, scale: 1.15, ease: "none" }, 0)
        .fromTo(".what .lead", { x: -60, opacity: .25 }, { x: 0, opacity: 1, ease: "none" }, 0)
        .to(".what", { backgroundColor: "#571a20", ease: "none" }, 0);
      if (document.querySelector(".campus")) gsap.timeline({
        scrollTrigger: { trigger: ".campus", start: "top top", end: "+=45%", pin: true, scrub: 1, anticipatePin: 1 },
      })
        .fromTo(".campus .phone", { rotationY: -42, rotationZ: -4, scale: .88 }, { rotationY: 34, rotationZ: 3, scale: 1.06, ease: "none" }, 0)
        .fromTo(".campus .lead", { x: 60, opacity: .25 }, { x: 0, opacity: 1, ease: "none" }, 0);

      // Services: each card tumbles in scrubbed, copy counter-slides.
      gsap.utils.toArray<HTMLElement>(".svc").forEach((svc, i) => {
        const dir = i % 2 ? 1 : -1;
        gsap.fromTo(svc.querySelector(".tilt"),
          { rotationY: dir * 38, x: dir * 90, scale: .9, opacity: .45 },
          { rotationY: 0, x: 0, scale: 1, opacity: 1, ease: "none",
            scrollTrigger: { trigger: svc, start: "top 92%", end: "top 32%", scrub: 1 } });
        gsap.fromTo(svc.querySelector(".svc-copy"),
          { x: dir * -70, opacity: .35 },
          { x: 0, opacity: 1, ease: "none",
            scrollTrigger: { trigger: svc, start: "top 92%", end: "top 38%", scrub: 1 } });
      });

      // Projects: huge image scales/rotates through viewport, title parallaxes opposite.
      gsap.utils.toArray<HTMLElement>(".proj").forEach(proj => {
        gsap.fromTo(proj.querySelector("img.bg"),
          { scale: 1.16, rotation: -1.6, y: 50 },
          { scale: 1, rotation: 0, y: -50, ease: "none",
            scrollTrigger: { trigger: proj, start: "top bottom", end: "bottom top", scrub: 1 } });
        gsap.fromTo(proj.querySelector("h3"),
          { x: -80 }, { x: 40, ease: "none",
            scrollTrigger: { trigger: proj, start: "top bottom", end: "bottom top", scrub: 1 } });
      });

      // Story progress rail.
      gsap.to(".story-progress i", {
        scaleY: 1, ease: "none",
        scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: .4 },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} aria-hidden="true">
      <div className="story-product">
        <div className="story-card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="story-img-portrait" src={portrait} alt="" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="story-img-project" src={project} alt="" loading="lazy" />
          <span className="story-label">Quoreeb · QuoreeStack</span>
          <span className="story-label story-label-project">{projectTitle}</span>
        </div>
        <span className="story-ring" />
      </div>
      <div className="story-progress"><i /></div>
    </div>
  );
}
