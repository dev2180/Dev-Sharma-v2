"use client";

import { useEffect, useRef } from "react";

/**
 * A field of stars behind the page. It drifts slowly, and streaks toward you as fast as you
 * scroll, so the page feels like it is travelling through space. Sits behind all content; only
 * the open areas between sections show it.
 */
export function Warp() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0, h = 0, f = 0;
    const dpr = 1;
    const count = window.innerWidth < 700 ? 90 : 170;
    const stars = Array.from({ length: count }, () => ({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: Math.random() * 0.98 + 0.02, hue: Math.random() }));

    const size = () => {
      w = canvas.clientWidth; h = canvas.clientHeight; f = Math.min(w, h) * 0.55;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    window.addEventListener("resize", size);

    let lastY = window.scrollY, vel = 0, last = performance.now(), raf = 0, running = true;
    const frame = (now: number) => {
      if (!running) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const y = window.scrollY;
      vel = vel * 0.9 + Math.min(Math.abs(y - lastY), 160) * 0.1; lastY = y;
      const speed = (0.035 + vel * 0.022) * dt * 6;
      ctx.clearRect(0, 0, w, h);
      // nothing to see behind the hero, so do no work until the visitor scrolls past it
      if (y < h * 0.7) { last = now; raf = requestAnimationFrame(frame); return; }
      for (const s of stars) {
        const zPrev = s.z;
        s.z -= speed * (0.4 + s.z);
        if (s.z <= 0.02) { s.x = Math.random() * 2 - 1; s.y = Math.random() * 2 - 1; s.z = 1; continue; }
        const sx = w / 2 + (s.x / s.z) * f, sy = h / 2 + (s.y / s.z) * f;
        const px = w / 2 + (s.x / zPrev) * f, py = h / 2 + (s.y / zPrev) * f;
        if (sx < -20 || sx > w + 20 || sy < -20 || sy > h + 20) { s.z = 1; s.x = Math.random() * 2 - 1; s.y = Math.random() * 2 - 1; continue; }
        const a = Math.min(1, (1 - s.z) * 1.3) * 0.6;
        // the site's own light: ember orange, amber, and the warm cream of the type
        ctx.strokeStyle = s.hue > 0.62 ? `rgba(255, 90, 31, ${a})` : s.hue > 0.3 ? `rgba(255, 176, 110, ${a * 0.85})` : `rgba(243, 237, 228, ${a * 0.65})`;
        ctx.lineWidth = 0.6 + (1 - s.z) * 1.6;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(sx + 0.01, sy); ctx.stroke();
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    const onVis = () => { if (document.hidden) { running = false; cancelAnimationFrame(raf); } else if (!running) { running = true; last = performance.now(); raf = requestAnimationFrame(frame); } };
    document.addEventListener("visibilitychange", onVis);

    return () => { running = false; cancelAnimationFrame(raf); window.removeEventListener("resize", size); document.removeEventListener("visibilitychange", onVis); };
  }, []);

  return <canvas ref={ref} className="warp" aria-hidden="true" />;
}
