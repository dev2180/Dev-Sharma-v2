"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Scroll choreography. Everything is scrubbed from a fully visible resting state,
 * so without JavaScript (or with reduced motion) the page simply reads normally.
 */
export function Cinema() {
  const pathname = usePathname();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    const q = (s: string) => gsap.utils.toArray<HTMLElement>(s);
    const scrub = (trigger: Element, start: string, end: string) => ({ trigger, start, end, scrub: 0.6 });

    const raf = requestAnimationFrame(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // The camera pulls away from the hero.
        q(".hero").forEach((hero) => {
          gsap.timeline({ scrollTrigger: scrub(hero, "top top", "bottom top") })
            .to(".hero-copy", { yPercent: -18, opacity: 0, ease: "none" }, 0)
            .to(".hero-title", { rotateX: 22, z: -240, transformPerspective: 1000, transformOrigin: "50% 100%", ease: "none" }, 0)
            .to(".hero .light-field", { scale: 1.25, ease: "none" }, 0);
        });

        // The claim lights up word by word.
        q(".lit").forEach((p) => {
          // the unlit words stay readable (3:1 contrast); the orange figure needs a higher floor
          gsap.fromTo(p.querySelectorAll("span"), { opacity: (_i: number, el: Element) => (el.classList.contains("num") ? 0.7 : 0.45) },
            { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: scrub(p, "top 82%", "bottom 48%") });
        });

        // Each project frame opens like a shutter while its picture settles.
        q(".scene").forEach((scene) => {
          gsap.fromTo(scene.querySelector(".scene-frame"), { clipPath: "inset(18% 14% 18% 14%)" },
            { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: scrub(scene, "top 85%", "top 12%") });
          const flip = scene.classList.contains("scene-flip");
          gsap.fromTo(scene.querySelector(".scene-frame"),
            { rotateY: flip ? -26 : 26, rotateX: 10, z: -280, transformPerspective: 1400, transformOrigin: flip ? "0% 50%" : "100% 50%" },
            { rotateY: 0, rotateX: 0, z: 0, ease: "none", scrollTrigger: scrub(scene, "top 92%", "top 14%") });
          gsap.fromTo(scene.querySelector(".scene-media"), { scale: 1.35 },
            { scale: 1, ease: "none", scrollTrigger: scrub(scene, "top bottom", "top top") });
          gsap.from(scene.querySelectorAll(".scene-line"), {
            yPercent: 110, opacity: 0, rotateX: -75, transformOrigin: "50% 100%", transformPerspective: 800, duration: 1.1, stagger: 0.07, ease: "expo.out",
            scrollTrigger: { trigger: scene, start: "top 55%", toggleActions: "play none none reverse" },
          });
        });

        q(".drift").forEach((row) => {
          const right = row.dataset.dir === "1";
          gsap.fromTo(row, { xPercent: right ? -28 : 0 },
            { xPercent: right ? 0 : -28, ease: "none", scrollTrigger: scrub(row, "top bottom", "bottom top") });
          gsap.fromTo(row, { rotateX: right ? 34 : -34, transformPerspective: 900 },
            { rotateX: right ? -34 : 34, ease: "none", scrollTrigger: scrub(row, "top bottom", "bottom top") });
        });

        q(".timeline").forEach((tl) => {
          gsap.fromTo(tl.querySelector(".timeline-beam"), { scaleY: 0 },
            { scaleY: 1, ease: "none", scrollTrigger: scrub(tl, "top 70%", "bottom 60%") });
        });

        q(".timeline > ol > li").forEach((li) => {
          gsap.fromTo(li.querySelector("h3"), { rotateX: -80, y: 36, opacity: 0.2, transformPerspective: 900, transformOrigin: "0% 100%" },
            { rotateX: 0, y: 0, opacity: 1, ease: "none", scrollTrigger: scrub(li, "top 94%", "top 60%") });
        });

        q(".screen").forEach((el) => {
          gsap.fromTo(el, { scale: 0.82, rotateX: 14, transformPerspective: 1200 },
            { scale: 1, rotateX: 0, ease: "none", scrollTrigger: scrub(el, "top bottom", "top 30%") });
        });

        q(".finale").forEach((f) => {
          gsap.from(f.querySelectorAll(".finale-line"), {
            yPercent: 100, duration: 1.3, stagger: 0.12, ease: "expo.out",
            scrollTrigger: { trigger: f, start: "top 60%" },
          });
          gsap.fromTo(f.querySelector(".horizon"), { scale: 0.4, opacity: 0 },
            { scale: 1, opacity: 1, ease: "none", scrollTrigger: scrub(f, "top bottom", "bottom bottom") });
        });
      });

      // The outgoing scene sinks into the dark while the next one covers it.
      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 901px) and (min-height: 621px)", () => {
        const scenes = q(".scene");
        scenes.slice(0, -1).forEach((scene, i) => {
          gsap.to(scene.querySelector(".scene-inner"), {
            scale: 0.9, opacity: 0.15, ease: "none",
            scrollTrigger: scrub(scenes[i + 1], "top bottom", "top top"),
          });
        });
      });
      ScrollTrigger.refresh();
    });

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  }, [pathname]);

  return null;
}
