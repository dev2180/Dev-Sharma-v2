import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/Nav";
import { HomeLink } from "@/components/HomeLink";
import { ProjectArt } from "@/components/ProjectArt";
import { human, shot } from "@/lib/shots";
import { JsonLd } from "@/components/JsonLd";
import type { Metadata } from "next";
import { ArrowUpRight, GithubLogo } from "@/components/ClientIcons";
import { DOSSIERS, getDossier } from "@/lib/projects";
import { asset } from "@/lib/basePath";
import { AUTHOR, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return DOSSIERS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const d = getDossier((await params).slug);
  if (!d) return {};
  // Projects are stored in caps for display; restore normal casing for search results.
  const keep: Record<string, string> = { "D-RAG": "D-RAG", DEADCRYPT: "DeadCrypt", MCP: "MCP", AI: "AI", RAG: "RAG", "EDIT-WAR": "Edit-War", ROOMSCAN: "RoomScan" };
  const word = (w: string) => keep[w] ?? w.charAt(0) + w.slice(1).toLowerCase();
  const name = d.title.split(" ").map(word).join(" ");
  const kind = d.classification.split(" ").map(word).join(" ");
  const title = `${name}: ${kind} | Dev Sharma`;
  const url = `${SITE_URL}/projects/${d.slug}`;
  const full = `${d.tagline} ${d.description}`;
  const description = full.length <= 125 ? full : `${full.slice(0, full.lastIndexOf(" ", 122))}…`;
  const images = [{ url: `${SITE_URL}/og.png`, width: 1200, height: 630 }];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", url, title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function DossierPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = getDossier(slug);
  if (!d) notFound();

  const index = DOSSIERS.findIndex((x) => x.slug === d.slug);
  const prev = DOSSIERS[(index + DOSSIERS.length - 1) % DOSSIERS.length];
  const next = DOSSIERS[(index + 1) % DOSSIERS.length];
  const codename = `PROJECT ${String(index + 1).padStart(2, "0")}`;
  const url = `${SITE_URL}/projects/${d.slug}`;

  return (
    <>
      <Nav />
      <main data-page="project" className="overflow-x-hidden w-full">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "SoftwareSourceCode", name: d.title, description: d.description, url, ...(d.repo ? { codeRepository: d.repo } : {}), author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: AUTHOR.name, url: `${SITE_URL}/` } },
          { "@type": "BreadcrumbList", itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: d.title, item: url },
          ] },
        ],
      }} />

      {/* ── DOSSIER HERO ─────────────────────────────────────── */}
      <section className="w-full max-w-7xl mx-auto px-6" style={{ paddingTop: "8rem", paddingBottom: "4rem" }}>
        <HomeLink hash="missions" className="font-mono flex items-center gap-2" style={{ fontSize: "0.75rem", letterSpacing: 0, color: "var(--text-mute)", textDecoration: "none", marginBottom: "2.5rem" }}>
          All projects
        </HomeLink>

        <div className="hud-panel hud-corners" style={{ position: "relative", overflow: "hidden" }}>
          <span className="hud-c" />

          {/* visual banner */}
          <div className="dossier-banner">
            {shot(d.slug) ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={shot(d.slug)!.src} alt={shot(d.slug)!.alt} width={1600} height={900} fetchPriority="high" decoding="async" />
            ) : (
              <ProjectArt slug={d.slug} height={420} />
            )}
            <div className="flex items-center justify-between" style={{ position: "absolute", top: 14, left: 16, right: 16, zIndex: 5 }}>
              <span className="font-mono" style={{ fontSize: "0.75rem", letterSpacing: 0, color: "var(--primary)" }}>{human(codename)}</span>
              <span className="font-mono" style={{ fontSize: "0.75rem", letterSpacing: 0, color: "var(--green)" }}>{human(d.status)}</span>
            </div>
          </div>

          <div className="p-8">
            <p className="font-mono" style={{ fontSize: "0.75rem", letterSpacing: 0, color: "var(--cyan)", marginBottom: 10 }}>{d.classification}</p>
            <h1 className="font-display neon" style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)", fontWeight: 900, letterSpacing: 0, marginBottom: 10 }}>
              {d.title}
            </h1>
            <p className="font-display" style={{ fontSize: "1.1rem", color: "var(--text)", marginBottom: 16, letterSpacing: 0 }}>{d.tagline}</p>
            <p style={{ color: "var(--text-dim)", maxWidth: "46rem", lineHeight: 1.75, marginBottom: "1.8rem" }}>{d.description}</p>
            <div className="flex flex-wrap gap-4">
              {d.link && (
                <a href={d.link.href} target="_blank" rel="noopener noreferrer" className="btn-grid">
                  {human(d.link.label)} <ArrowUpRight size={12} weight="bold" />
                </a>
              )}
              {d.repo ? (
                <a href={d.repo} target="_blank" rel="noopener noreferrer" className={d.link ? "btn-grid-dim" : "btn-grid"}>
                  <GithubLogo size={14} weight="fill" /> View source
                </a>
              ) : (
                <span className="private-note">Private repository</span>
              )}
              <HomeLink hash="comms" className="btn-grid-ghost">Get in touch</HomeLink>
            </div>
          </div>

          {/* metric strip */}
          <div className="grid grid-cols-12" style={{ borderTop: "1px solid var(--line)" }}>
            {d.metrics.map((m, i) => (
              <div key={m.label} className="col-span-12 md:col-span-3 p-6" style={{ borderRight: i < d.metrics.length - 1 ? "1px solid var(--line-dim)" : "none" }}>
                <p className="font-display neon" style={{ fontSize: "1.7rem", fontWeight: 800 }} data-count={m.value}>{m.value}</p>
                <p className="font-mono" style={{ fontSize: "0.75rem", letterSpacing: 0, color: "var(--text-mute)", marginTop: 4 }}>{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FIELD CAPTURE (DeadCrypt only) ───────────────────── */}
      {d.slug === "deadcrypt" && (
        <section className="w-full max-w-5xl mx-auto px-6 py-12">
          <h2 className="reveal font-display" style={{ fontSize: "var(--text-section)", fontWeight: 800, marginBottom: "0.9rem" }}>
            FILE IN. <span className="neon">STATIC OUT.</span>
          </h2>
          <p className="reveal" style={{ color: "var(--text-dim)", maxWidth: "40rem", lineHeight: 1.7, marginBottom: "2rem" }}>
            A real run of <code>deadcrypt encode</code> — the frames on the right are the
            actual bytes the encoder writes, played back as lossless TV static.
            Decode reverses every step, byte-for-byte.
          </p>
          <div className="reveal terminal hud-corners" style={{ position: "relative", overflow: "hidden" }}>
            <span className="hud-c" />
            <div className="terminal-titlebar">
              <span className="terminal-dot" style={{ background: "var(--red)" }} />
              <span className="terminal-dot" style={{ background: "var(--primary)" }} />
              <span className="terminal-dot" style={{ background: "var(--green)" }} />
              <span style={{ marginLeft: 6 }}>deadcrypt — field capture</span>
              <span style={{ marginLeft: "auto", color: "var(--primary)" }}>● REC</span>
            </div>
            <video
              src={asset("/deadcrypt-demo.mp4")}
              poster={asset("/deadcrypt-demo-poster.png")}
              aria-label="Silent screen capture of DeadCrypt encoding a file into static-like video frames"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              style={{ display: "block", width: "100%", height: "auto", aspectRatio: "860 / 470", background: "var(--bg)" }}
            >
              <track kind="captions" srcLang="en" label="English" src={asset("/deadcrypt-demo.vtt")} />
            </video>
          </div>
        </section>
      )}

      {/* ── PIPELINE ─────────────────────────────────────────── */}
      <section className="w-full max-w-7xl mx-auto px-6 py-24">
        <h2 className="reveal font-display" style={{ fontSize: "var(--text-section)", fontWeight: 800, marginBottom: "2.5rem" }}>
          THE <span className="neon">PIPELINE.</span>
        </h2>

        <div className="reveal flex flex-wrap items-stretch" style={{ gap: 0, rowGap: "1.5rem" }}>
          {d.pipeline.map((stage, i) => (
            <div key={stage.id} className="flex items-center" style={{ flex: "1 1 320px", minWidth: 0 }}>
              <div className="hud-panel hud-corners p-6" style={{ position: "relative", flex: 1, minHeight: 130 }}>
                <span className="hud-c" />
                <p className="font-mono" style={{ fontSize: "0.75rem", letterSpacing: 0, color: "var(--text-mute)", marginBottom: 8 }}>
                  STAGE {String(i + 1).padStart(2, "0")}
                </p>
                <p className="font-display" style={{ fontSize: "0.85rem", fontWeight: 800, letterSpacing: 0, color: "var(--primary)", marginBottom: 8 }}>
                  {stage.name}
                </p>
                <p style={{ fontSize: "0.82rem", color: "var(--text-dim)", lineHeight: 1.55 }}>{stage.detail}</p>
              </div>
              {i < d.pipeline.length - 1 && (
                <svg width="34" height="20" style={{ flexShrink: 0 }}>
                  <line x1="0" y1="10" x2="34" y2="10" className="pipe-flow" />
                </svg>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── CAPABILITIES ─────────────────────────────────────── */}
      <section className="w-full max-w-7xl mx-auto px-6 py-24">
        <h2 className="reveal font-display" style={{ fontSize: "var(--text-section)", fontWeight: 800, marginBottom: "2.5rem" }}>
          WHAT IT <span className="neon">DOES.</span>
        </h2>
        <div className="grid grid-cols-12 gap-5">
          {d.features.map((f, i) => (
            <div key={f.title} className="col-span-12 md:col-span-6 reveal">
              <div className="log-entry p-6" style={{ height: "100%" }}>
                <h3 className="font-display" style={{ fontSize: "0.95rem", fontWeight: 700, letterSpacing: 0, marginBottom: 8 }}>{f.title}</h3>
                <p style={{ fontSize: "0.92rem", color: "var(--text-dim)", lineHeight: 1.7 }}>{f.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── LOADOUT + STRUCTURE ──────────────────────────────── */}
      <section className="w-full max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-12 gap-8">
          <div className={d.fileTree ? "col-span-12 md:col-span-6" : "col-span-12"}>
            <h2 className="reveal font-display" style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: "1.8rem" }}>
              TECH <span className="neon">STACK.</span>
            </h2>
            <div className="reveal hud-panel" style={{ overflow: "hidden" }}>
              {d.stack.map((s, i) => (
                <div key={s.tech} className="flex items-center justify-between p-6" style={{ padding: "0.95rem 1.4rem", borderBottom: i < d.stack.length - 1 ? "1px solid var(--line-dim)" : "none" }}>
                  <span className="font-display" style={{ fontSize: "0.82rem", fontWeight: 700, letterSpacing: 0, color: "var(--primary)" }}>{s.tech}</span>
                  <span className="font-mono text-left" style={{ fontSize: "0.75rem", color: "var(--text-dim)", letterSpacing: 0, maxWidth: "55%" }}>{s.role}</span>
                </div>
              ))}
            </div>
          </div>

          {d.fileTree && (
          <div className="col-span-12 md:col-span-6">
            <h2 className="reveal font-display" style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: "1.8rem" }}>
              MODULE <span className="neon">MAP.</span>
            </h2>
            <div className="reveal terminal hud-corners" style={{ position: "relative" }}>
              <span className="hud-c" />
              <div className="terminal-titlebar">
                <span className="terminal-dot" style={{ background: "var(--red)" }} />
                <span className="terminal-dot" style={{ background: "var(--primary)" }} />
                <span className="terminal-dot" style={{ background: "var(--green)" }} />
                <span style={{ marginLeft: 6 }}>tree --modules</span>
              </div>
              <div style={{ padding: "1rem 1.25rem" }}>
                {d.fileTree.map((l, i) => (
                  <p key={i} style={{ whiteSpace: "pre", color: l.startsWith("├") || l.startsWith("└") ? "var(--text-dim)" : "var(--cyan)", fontSize: "0.76rem", lineHeight: 1.8 }}>{l}</p>
                ))}
              </div>
            </div>
          </div>
          )}
        </div>
      </section>

      {/* ── EXECUTION SEQUENCE ───────────────────────────────── */}
      <section className="w-full max-w-5xl mx-auto px-6 py-24">
        <h2 className="reveal font-display" style={{ fontSize: "var(--text-section)", fontWeight: 800, marginBottom: "2.5rem" }}>
          HOW A RUN <span className="neon">FLOWS.</span>
        </h2>
        <div className="flex flex-col" style={{ gap: 0 }}>
          {d.sequence.map((s, i) => (
            <div key={i} className="reveal flex items-start gap-5" style={{ position: "relative", paddingBottom: i < d.sequence.length - 1 ? "1.6rem" : 0 }}>
              {i < d.sequence.length - 1 && (
                <span style={{ position: "absolute", left: 17, top: 36, bottom: 0, width: 1, background: "linear-gradient(to bottom, rgba(255,115,32,0.5), rgba(255,115,32,0.08))" }} />
              )}
              <span className="font-mono flex items-center justify-center" style={{ width: 35, height: 35, flexShrink: 0, border: "1px solid rgba(255,115,32,0.45)", color: "var(--primary)", fontSize: "0.75rem", background: "var(--bg-panel)" }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <p style={{ color: "var(--text-dim)", lineHeight: 1.7, paddingTop: 6 }}>{s}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── NEXT MISSION ─────────────────────────────────────── */}
      <section className="w-full max-w-5xl mx-auto px-6 py-24 text-center" style={{ paddingBottom: "8rem" }}>
        <div className="reveal hud-panel hud-corners p-8" style={{ position: "relative" }}>
          <span className="hud-c" />
          <h2 className="font-display" style={{ fontSize: "1.4rem", fontWeight: 800, marginBottom: 22 }}>
            MORE <span className="neon">PROJECTS</span>
          </h2>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href={`/projects/${prev.slug}`} className="btn-grid-dim">◂ {prev.title}</Link>
            <HomeLink hash="missions" className="btn-grid-ghost">ALL PROJECTS</HomeLink>
            <Link href={`/projects/${next.slug}`} className="btn-grid">{next.title} ▸</Link>
          </div>
        </div>
      </section>
      </main>
      <footer className="site-foot">
        <p>&copy; 2026 Dev Sharma</p>
        <nav aria-label="Elsewhere">
          <HomeLink hash="missions">All projects</HomeLink>
          <a href={AUTHOR.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={AUTHOR.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </nav>
      </footer>
    </>
  );
}
