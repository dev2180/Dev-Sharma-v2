import {
  GithubLogo, LinkedinLogo,
  Envelope,
} from "@/components/ClientIcons";
import { Nav } from "@/components/Nav";
import { Scenes } from "@/components/Scenes";
import { LightField } from "@/components/LightField";
import { Cinema } from "@/components/Cinema";
import { TitleSequence } from "@/components/TitleSequence";
import { CopyEmail } from "@/components/CopyEmail";
import { JsonLd } from "@/components/JsonLd";
import { DemoPlayer } from "@/components/DemoPlayer";
import { DOSSIERS } from "@/lib/projects";
import { AUTHOR, SITE_URL } from "@/lib/site";

// ─── DATA ────────────────────────────────────────────────────────────────────

const SKILLS_ROW1 = ["Python", "LangGraph", "FastAPI", "QdrantDB", "Redis", "Ollama", "Kotlin", "TypeScript"];
const SKILLS_ROW2 = ["RAG Systems", "Prompt Engineering", "MCP Servers", "ComfyUI", "Hugging Face", "FFmpeg", ".NET", "Android"];

const CAREER_LOG = [
  {
    role: "Independent GenAI Builder",
    company: "Self-directed",
    period: "JUL 2026 — PRESENT",
    status: "ACTIVE",
    bullets: [
      "Cover Letter AI — co-built a FastAPI and Supabase writing product that has paying users.",
      "Edit-War Detective — tool-calling agent for the 100xEngineers hackathon, cutting 1.19M tokens of history to 61.",
      "Research Pulse — daily AI research digest, automated end to end on GitHub Actions and Pages.",
      "Vedic MCP — MCP server released as a Python library on PyPI, about 50 tools and 350 tests.",
      "Eye Break — Windows eye-rest app in C# and WPF, published on the Microsoft Store.",
    ],
    tags: ["Agents","MCP","Python",".NET"],
  },
  {
    role: "GenAI Engineer Intern",
    company: "Astroraaga",
    period: "APR 2026 — JUN 2026",
    status: "COMPLETE",
    bullets: [
      "Restructured LangGraph pipeline into modular architecture — −60% debug time, +40% dev velocity.",
      "Optimized production GenAI pipeline via prompt engineering & token budgeting — −50% latency, −70% cost.",
      "Backend infra, optimisation, and US-timezone production operations.",
    ],
    tags: ["LangGraph","RAG","Prompt Eng"],
  },
  {
    role: "Python Developer Intern",
    company: "SovereigntLabs (web3)",
    period: "OCT 2024 — FEB 2025",
    status: "COMPLETE",
    bullets: [
      "Led team building an AI face-auth system with DeepFace, owning core architecture.",
      "Facial encoding → unique text-based codes for secure login — first end-to-end production system.",
    ],
    tags: ["Python","DeepFace","AI Auth"],
  },
];

const TRANSMISSIONS = [
  {
    tag: "#0to100Xengineer",
    excerpt: "Built a production hybrid RAG pipeline this week — BM25 sparse + dense QdrantDB vectors. CrossEncoder reranking alone cut irrelevant chunks by 60%...",
    likes: "142", comments: "18",
  },
  {
    tag: "PROMPT ENGINEERING",
    excerpt: "Reduced LLM inference cost by 70% without touching the model. Token budgeting + response trimming + model switching. The exact playbook...",
    likes: "208", comments: "31",
  },
  {
    tag: "COMFYUI + FLUX",
    excerpt: "Trained a custom LoRA on FLUX for a client project on Hugging Face. The quality jump over SDXL base is insane. Training config breakdown...",
    likes: "176", comments: "22",
  },
];

const LINKEDIN = "https://www.linkedin.com/in/dev-sharma-a33214256/";
// ─── SECTIONS ────────────────────────────────────────────────────────────────

const HEADLINE = [["I", "build"], ["systems"], ["that", "think."]];
// a leading * marks a figure to be lit in the accent colour
const CLAIM = "I cut a production pipeline\u2019s cost by *70% and its latency by *50%. Rebuilt it so debugging takes *60% less time. Built retrieval that finds *40% more of what matters.";

function Hero() {
  let word = 0;
  return (
    <section id="about" className="hero">
      <LightField />
      <div className="hero-copy">
        <p className="hero-kicker rise" style={{ animationDelay: "calc(var(--intro) + 0.05s)" }}>Dev Sharma, GenAI engineer</p>
        <h1 className="hero-title">
          {HEADLINE.map((line, l) => (
            <span key={l} className="mask">
              {line.map((w) => (
                <span key={w} className={`hero-word ${w === "think." ? "hero-ember" : ""}`} style={{ animationDelay: `calc(var(--intro) + ${word++ * 0.09}s)` }}>{w} </span>
              ))}
            </span>
          ))}
        </h1>
        <div className="hero-foot rise" style={{ animationDelay: "calc(var(--intro) + 0.55s)" }}>
          <p>Agentic pipelines, RAG systems and production GenAI workflows, built to run in production and not just in notebooks.</p>
          <div className="hero-ctas">
            <a href="#missions" className="btn-grid">View projects</a>
            <a href="#demo" className="btn-grid-ghost">Watch demo</a>
          </div>
        </div>
      </div>
      <span className="hero-cue" aria-hidden="true" />
    </section>
  );
}

function Claim() {
  return (
    <section className="claim">
      <p className="lit">
        {CLAIM.split(" ").map((w, i) => (
          <span key={i} className={w.startsWith("*") ? "num" : undefined}>{w.replace("*", "")} </span>
        ))}
      </p>
    </section>
  );
}

function Skills() {
  return (
    <section className="skills" aria-label="Skills">
      <p className="drift" data-dir="1">{SKILLS_ROW1.join("  /  ")}</p>
      <p className="drift drift-outline" data-dir="-1">{SKILLS_ROW2.join("  /  ")}</p>
    </section>
  );
}

function Demo() {
  return (
    <section id="demo" className="demo w-full max-w-5xl mx-auto px-6">
      <h2 className="reveal demo-title">
        SEE HOW THE ENGINES <em>WORK.</em>
      </h2>
      <p className="reveal" style={{ color: "var(--text-dim)", maxWidth: "36rem", lineHeight: 1.7, marginBottom: "3rem" }}>
        Two scripted walkthroughs, step by step. They are replays written for
        this page, not screen recordings. Press play.
      </p>

      {/* Walkthrough 01 — D-RAG */}
      <p className="reveal capture-cap">D-RAG: a question about a PDF, the retrieval, then an answer with citations.</p>
      <div className="screen" style={{ marginBottom: "3.5rem" }}>
        <DemoPlayer variant="d-rag" />
      </div>

      {/* Walkthrough 02 — DeadCrypt */}
      <p className="reveal capture-cap">DeadCrypt: a file becomes lossless static video, then comes back byte for byte.</p>
      <div className="screen">
        <DemoPlayer variant="deadcrypt" />
      </div>
    </section>
  );
}

function Missions() {
  return (
    <section id="missions">
      <header className="section-head">
        <h2 className="reveal">{DOSSIERS.length} PROJECTS, <em>BUILT END TO END.</em></h2>
      </header>
      <Scenes />
      <div className="also">
        <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="reveal">
          <h3>100XENGINEERS COHORT</h3>
          <p>ComfyUI, SDXL, FLUX and LoRA training on Hugging Face. Weekly AI engineering learnings shared publicly.</p>
        </a>
        <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="reveal">
          <h3>NEXT ONE IS IN STEALTH</h3>
          <p>In development. News lands on LinkedIn under #0to100Xengineer.</p>
        </a>
      </div>
    </section>
  );
}

function CareerLog() {
  return (
    <section id="log">
      <header className="section-head">
        <h2 className="reveal">WHERE I&apos;VE <em>SHIPPED.</em></h2>
      </header>
      <div className="timeline">
        <i className="timeline-beam" aria-hidden="true" />
        <ol>
        {CAREER_LOG.map((e) => (
          <li key={e.company} className="reveal">
            <p className={`when ${e.status === "ACTIVE" ? "is-now" : ""}`}>{e.period.toLowerCase()}</p>
            <h3>{e.role}</h3>
            <p className="where">{e.company}</p>
            <ul>{e.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
          </li>
        ))}
        </ol>
      </div>
    </section>
  );
}

function Transmissions() {
  return (
    <section className="posts">
      <header className="section-head">
        <h2 className="reveal">WHAT I <em>BROADCAST.</em></h2>
        <p className="reveal">Weekly AI engineering notes on LinkedIn, each backed by something shipped that week.</p>
      </header>
      {TRANSMISSIONS.map((p) => (
        <a key={p.tag} href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="post reveal">
          <span className="post-tag">{p.tag.toLowerCase()}</span>
          <span className="post-text">{p.excerpt}</span>
          <span className="post-likes">{p.likes}<small>reactions</small></span>
        </a>
      ))}
    </section>
  );
}

function Comms() {
  return (
    <footer id="comms" className="finale text-center">
      <div className="horizon" aria-hidden="true" />
      <h2 className="finale-title">
        <span className="mask"><span className="finale-line">Let&apos;s build something </span></span>
        <span className="mask"><span className="finale-line"><em>that thinks.</em></span></span>
      </h2>
      <div className="reveal flex flex-wrap gap-4 justify-center" style={{ marginBottom: "4rem" }}>
        <a href="mailto:dev.sra2180@gmail.com" className="btn-grid">
          <Envelope size={14} weight="bold" /> Send a message
        </a>
        <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="btn-grid-ghost">
          <LinkedinLogo size={14} weight="fill" /> LinkedIn
        </a>
        <a href="https://github.com/dev2180" target="_blank" rel="noopener noreferrer" className="btn-grid-dim">
          <GithubLogo size={14} weight="fill" /> GitHub
        </a>
      </div>
      <div className="reveal" style={{ marginBottom: "3rem" }}>
        <CopyEmail />
      </div>
      <p className="font-mono" style={{ fontSize: "0.75rem", letterSpacing: "0.18em", color: "var(--text-mute)" }}>
        © 2026 DEV SHARMA
      </p>
    </footer>
  );
}

// ─── PAGE ────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "Person", "@id": `${SITE_URL}/#person`, name: AUTHOR.name, url: `${SITE_URL}/`, jobTitle: "GenAI engineer", sameAs: [AUTHOR.github, AUTHOR.linkedin] },
          { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: "Dev Sharma", author: { "@id": `${SITE_URL}/#person` } },
          { "@type": "ItemList", name: "Projects", itemListElement: DOSSIERS.map((d, i) => ({ "@type": "ListItem", position: i + 1, name: d.title, url: `${SITE_URL}/projects/${d.slug}` })) },
        ],
      }} />
      <TitleSequence />
      <Nav />
      <Cinema />
      <main id="top" className="w-full home">
      <Hero />
      <Claim />
      <Skills />
      <Missions />
      <Demo />
      <CareerLog />
      <Transmissions />
      </main>
      <Comms />
    </>
  );
}
