import Link from "next/link";
import { ProjectArt } from "@/components/ProjectArt";
import { ArrowUpRight } from "@/components/ClientIcons";
import { DOSSIERS } from "@/lib/projects";
import { human, shot } from "@/lib/shots";

/** Colour of the light in each scene. */
const LIGHT: Record<string, string> = {
  "cover-letter-ai": "#e2583e",
  "d-rag": "#2bb8d9",
  "eye-break": "#e8a521",
  "daily-research-paper": "#b9d633",
  "edit-war-detective": "#6f7dff",
  "vedic-mcp": "#d9663a",
  "roomscan-pro": "#2fbf8f",
  deadcrypt: "#c4384f",
};

const two = (n: number) => String(n).padStart(2, "0");

export function Scenes() {
  return (
    <div className="scenes">
      {DOSSIERS.map((d, i) => {
        const s = shot(d.slug);
        return (
          <article key={d.slug} className={`scene ${i % 2 ? "scene-flip" : ""}`} style={{ "--light": LIGHT[d.slug] ?? "#ff5a1f" } as React.CSSProperties}>
            <div className="scene-inner">
              <div className="scene-copy">
                <p className="scene-meta"><span className="scene-line">{two(i + 1)} / {two(DOSSIERS.length)} &nbsp; {human(d.status)}</span></p>
                <h3 className="scene-title">
                  {d.title.split(" ").map((w) => (
                    <span key={w} className="mask"><span className="scene-line">{w} </span></span>
                  ))}
                </h3>
                <p className="scene-tagline"><span className="scene-line">{d.tagline}</span></p>
                <ul className="scene-stack">
                  {d.stack.slice(0, 3).map((t) => <li key={t.tech} className="scene-line">{t.tech}</li>)}
                </ul>
                <div className="scene-actions scene-line">
                  <Link href={`/projects/${d.slug}`} className="btn-grid" aria-label={`View project: ${d.title}`}>View project</Link>
                  {d.link && (
                    <a href={d.link.href} target="_blank" rel="noopener noreferrer" className="scene-ext">
                      {human(d.link.label)} <ArrowUpRight size={13} weight="bold" />
                    </a>
                  )}
                </div>
              </div>
              <Link href={`/projects/${d.slug}`} className="scene-frame" aria-label={`Open ${d.title}`}>
                <div className="scene-media">
                  {s ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={s.src} alt={s.alt} loading={i === 0 ? "eager" : "lazy"} decoding="async" width={1600} height={1000} />
                  ) : (
                    <ProjectArt slug={d.slug} height={420} />
                  )}
                </div>
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}
