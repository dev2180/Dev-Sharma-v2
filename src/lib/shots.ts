import { asset } from "@/lib/basePath";

/** Real captures of each project. Projects without one get their drawing instead. */
const SHOTS: Record<string, string> = {
  "cover-letter-ai": "Cover Letter AI home page, showing a draft letter being rewritten",
  "eye-break": "The ray-traced black hole Eye Break shows during a break",
  "daily-research-paper": "An edition of the Daily Research Paper board",
  "edit-war-detective": "Edit-War Detective title screen",
  deadcrypt: "DeadCrypt encoding a file into static-like video frames",
};

export function shot(slug: string) {
  const alt = SHOTS[slug];
  return alt ? { src: asset(`/shots/${slug}.webp`), alt } : null;
}

/** Data is stored in capitals; show it as a sentence, keeping names intact. */
export const human = (s: string) =>
  (s.charAt(0) + s.slice(1).toLowerCase()).replace("pypi", "PyPI").replace("microsoft store", "Microsoft Store");
