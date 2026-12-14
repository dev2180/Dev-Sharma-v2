"use client";

import { useEffect, useState } from "react";

/**
 * Opening titles. The animation is pure CSS and finishes by itself, so the page
 * can never stay covered if a script fails. Plays once per browser session.
 */
export function TitleSequence() {
  const [skipped, setSkipped] = useState(false);

  useEffect(() => {
    const events = ["keydown", "wheel", "touchmove", "pointerdown"] as const;
    const done = () => {
      sessionStorage.setItem("intro", "1");
      setSkipped(true);
    };
    const t = window.setTimeout(() => sessionStorage.setItem("intro", "1"), 2600);
    events.forEach((e) => window.addEventListener(e, done, { once: true, passive: true }));
    return () => {
      window.clearTimeout(t);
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
        <p className="titles-sub">Selected work, 2024 to 2026</p>
      </div>
    </div>
  );
}
