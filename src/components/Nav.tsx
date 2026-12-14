"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { GithubLogo, LinkedinLogo } from "@/components/ClientIcons";

const LINKEDIN = "https://www.linkedin.com/in/dev-sharma-a33214256/";
const RESUME = "https://drive.google.com/file/d/1gT9bg3XgmI_x5P0KBOR2bg4i6ANIgPqc/view?usp=sharing";
const SECTIONS = [["Projects", "missions"], ["Demo", "demo"], ["Log", "log"], ["Contact", "comms"]] as const;

export function Nav() {
  const pathname = usePathname();
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  // Highlight the section currently crossing the middle of the screen.
  useEffect(() => {
    setOpen(false);
    setActive("");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) setActive(e.target.id);
        else setActive((a) => (a === e.target.id ? "" : a));
      }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SECTIONS.forEach(([, id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = SECTIONS.map(([label, id]) => (
    <Link key={id} href={`/#${id}`} className="nav-link-grid" aria-current={active === id ? "true" : undefined} onClick={() => setOpen(false)}>
      {label}
    </Link>
  ));

  return (
    <header>
    <nav className="navbar-grid" aria-label="Main">
      <Link href="/" className="nav-brand font-display flex items-center gap-2">
        Dev Sharma
      </Link>
      <div className="nav-links">{links}</div>
      <div className="nav-actions flex items-center gap-3">
        <a href="https://github.com/dev2180" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="nav-social">
          <GithubLogo size={15} weight="fill" />
        </a>
        <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="nav-social">
          <LinkedinLogo size={15} weight="fill" />
        </a>
        <a href={RESUME} target="_blank" rel="noopener noreferrer" className="btn-grid nav-resume">Resume</a>
        <button type="button" className="nav-toggle" aria-expanded={open} aria-controls="mobile-menu" aria-label="Menu" onClick={() => setOpen((o) => !o)}>
          <span /><span />
        </button>
      </div>
      <div id="mobile-menu" className={`mobile-menu ${open ? "is-open" : ""}`}>{links}</div>
    </nav>
    </header>
  );
}
