"use client";

import { useState } from "react";

/** Copies the address from the page's own mailto link, so it lives in one place. */
export function CopyEmail() {
  const [label, setLabel] = useState("⧉ Copy email address");
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    const address = document
      .querySelector<HTMLAnchorElement>('a[href^="mailto:"]')
      ?.getAttribute("href")
      ?.slice("mailto:".length);
    if (!address) return;
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setLabel("✓ COPIED TO CLIPBOARD");
    } catch {
      setLabel(address); // clipboard blocked: show it so it can be selected
    }
    window.setTimeout(() => {
      setCopied(false);
      setLabel("⧉ Copy email address");
    }, 2200);
  };

  return (
    <button type="button" className="copy-email" onClick={copy} data-copied={copied}>
      <span aria-live="polite">{label}</span>
    </button>
  );
}
