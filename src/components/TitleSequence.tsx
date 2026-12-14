"use client";

import { useEffect, useState } from "react";

/**
 * Opening titles. The animation is pure CSS and finishes by itself, so the page
 * can never stay covered if a script fails. Plays on every page load, but not when
 * you come back to the home page from a project.
 */
// lives as long as the loaded page: a reload resets it, in-site navigation does not
let played = false;

export function TitleSequence() {
  const [skipped, setSkipped] = useState(() => played);

  useEffect(() => {
    const events = ["keydown", "wheel", "touchmove", "pointerdown"] as const;
    const done = () => {
      setSkipped(true);
      window.dispatchEvent(new Event("intro:done"));
    };
    events.forEach((e) => window.addEventListener(e, done, { once: true, passive: true }));

    // Start once fonts are in and two quiet frames have passed, so hydration and
    // shader compilation never land in the middle of the animation.
    let frame = 0;
    let end = 0;
    let gone = false;
    const limit = new Promise((r) => window.setTimeout(r, 1200));
    Promise.race([document.fonts.ready, limit]).then(() => {
      if (gone) return;
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => {
          document.documentElement.classList.remove("intro-wait");
          end = window.setTimeout(() => window.dispatchEvent(new Event("intro:done")), 2750);
        });
      });
    });

    return () => {
      gone = true;
      cancelAnimationFrame(frame);
      window.clearTimeout(end);
      document.documentElement.classList.remove("intro-wait");
      played = true;
      document.documentElement.classList.add("seen-intro");
      events.forEach((e) => window.removeEventListener(e, done));
    };
  }, []);

  return (
    <div className={`titles ${skipped ? "is-skipped" : ""}`} aria-hidden="true">
      <i className="titles-shutter titles-top" />
      <i className="titles-shutter titles-bottom" />
      <div className="titles-card">
        <p className="titles-name">
          {"DEV SHARMA".split("").map((c, i) => (
            <span key={i} style={{ animationDelay: `${0.15 + i * 0.05}s` }}>{c === " " ? " " : c}</span>
          ))}
        </p>
        <b className="titles-rule" />
        <p className="titles-sub">Selected work, 2023 to 2026</p>
      </div>
    </div>
  );
}
