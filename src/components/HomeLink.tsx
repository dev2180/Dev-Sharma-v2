"use client";

import type { AnchorHTMLAttributes } from "react";
import { asset } from "@/lib/basePath";

/** Link back to a home-page section. A normal page load (a static export has no route data to
 *  fetch), flagged so the opening titles are skipped instead of replaying. */
export function HomeLink({ hash = "", onClick, ...rest }: { hash?: string } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      {...rest}
      href={`${asset("/")}${hash ? `#${hash}` : ""}`}
      onClick={(e) => { try { sessionStorage.setItem("skip-intro", "1"); } catch {} onClick?.(e); }}
    />
  );
}
