"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/** Scroll progress bar, back-to-top button and stat count-up. */
export function UiEffects() {
  const pathname = usePathname();
  const [showTop, setShowTop] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      setShowTop(window.scrollY > window.innerHeight);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  // Count [data-count] figures up once. The server renders the final text, so
  // crawlers and reduced-motion visitors always see the real value.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const frames: number[] = [];
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        const el = entry.target as HTMLElement;
        const final = el.dataset.count ?? "";
        const num = final.match(/\d+/)?.[0];
        if (!num) return;
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.max(0, Math.min(1, (now - start) / 900));
          el.textContent = final.replace(num, String(Math.round(Number(num) * (1 - (1 - t) ** 3))));
          if (t < 1) frames.push(requestAnimationFrame(tick));
        };
        frames.push(requestAnimationFrame(tick));
      });
    }, { threshold: 0.5 });
    document.querySelectorAll("[data-count]").forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      frames.forEach(cancelAnimationFrame);
    };
  }, [pathname]);

  return (
    <>
      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      <button
        type="button"
        className={`back-to-top ${showTop ? "is-shown" : ""}`}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        ↑
      </button>
    </>
  );
}
