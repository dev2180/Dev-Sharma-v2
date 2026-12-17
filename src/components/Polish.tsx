"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * The small things: a trailing cursor that grows over links and reads "View" over
 * project pictures, and buttons that lean toward the pointer. Fine pointers only,
 * and nothing runs with reduced motion.
 */
export function Polish() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || calm || !ring.current || !dot.current) return;

    const root = document.documentElement;
    root.classList.add("has-cursor");
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.5, ease: "power3" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.5, ease: "power3" });
    const dx = gsap.quickTo(dot.current, "x", { duration: 0.1, ease: "power3" });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.1, ease: "power3" });

    let magnet: HTMLElement | null = null;
    const release = () => { if (magnet) { gsap.to(magnet, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.5)" }); magnet = null; } };

    const onMove = (e: PointerEvent) => {
      root.classList.add("cursor-live");
      rx(e.clientX); ry(e.clientY); dx(e.clientX); dy(e.clientY);
      const t = e.target as HTMLElement;
      const frame = t.closest(".scene-frame");
      root.dataset.cursor = frame ? "view" : t.closest("a, button, summary, [role='button']") ? "link" : "";
      const m = t.closest<HTMLElement>(".btn-grid, .btn-grid-ghost, .btn-grid-dim, .nav-resume, .sound-toggle, .nav-social");
      if (m !== magnet) release();
      if (m) {
        magnet = m;
        const r = m.getBoundingClientRect();
        gsap.to(m, { x: (e.clientX - (r.left + r.width / 2)) * 0.28, y: (e.clientY - (r.top + r.height / 2)) * 0.34, duration: 0.4, ease: "power3.out" });
      }
    };
    const onLeave = () => { root.classList.remove("cursor-live"); release(); };
    const onDown = () => { root.dataset.press = "1"; };
    const onUp = () => { delete root.dataset.press; };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      root.classList.remove("has-cursor", "cursor-live");
      delete root.dataset.cursor;
    };
  }, []);

  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden="true"><span>View</span></div>
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
