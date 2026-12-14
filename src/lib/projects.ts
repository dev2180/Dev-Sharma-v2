/**
 * Project dossier data. Every claim here comes from the project's own README;
 * keep it that way when adding entries.
 */

export type Category = "AI" | "APPS" | "TOOLS";

export interface PipelineStage {
  id: string;
  name: string;
  detail: string;
}

export interface Dossier {
  slug: string;
  category: Category;
  title: string;
  classification: string;
  status: string;
  tagline: string;
  description: string;
  /** Omit for private repositories. */
  repo?: string;
  /** Live demo, download or package page. */
  link?: { label: string; href: string };
  stack: { tech: string; role: string }[];
  pipeline: PipelineStage[];
  features: { title: string; body: string }[];
  fileTree?: string[];
  sequence: string[];
  metrics: { label: string; value: string }[];
}

export const DOSSIERS: Dossier[] = [
  {
    "slug": "cover-letter-ai",
    "title": "COVER LETTER AI",
    "category": "AI",
    "classification": "AI WRITING PRODUCT",
    "status": "PAYING USERS",
    "tagline": "Cover letters in your own voice.",
    "description": "A live product with paying users, built with a teammate. It learns how you write from your resume and past letters, researches the company, and drafts a letter using only facts from your own documents.",
    "stack": [
      {
        "tech": "FastAPI",
        "role": "Web app"
      },
      {
        "tech": "Supabase",
        "role": "Sign-in and row-level security"
      },
      {
        "tech": "LiteLLM + Groq",
        "role": "AI models with fallbacks"
      },
      {
        "tech": "PyMuPDF",
        "role": "PDF reading"
      }
    ],
    "repo": "https://github.com/shraddhab196-svg/cover-letter-ai",
    "link": {
      "label": "OPEN THE APP",
      "href": "https://cap2-hi8u.onrender.com/"
    },
    "pipeline": [
      {
        "id": "0",
        "name": "VOICE",
        "detail": "Resume and past letters build a style profile"
      },
      {
        "id": "1",
        "name": "RESEARCH",
        "detail": "Reads the job description and company site"
      },
      {
        "id": "2",
        "name": "ANGLE",
        "detail": "You pick what links you to the company"
      },
      {
        "id": "3",
        "name": "REFINE",
        "detail": "Draft is fact-checked, then revised in plain words"
      }
    ],
    "features": [
      {
        "title": "Nothing invented",
        "body": "Every project, number and skill comes from your own documents."
      },
      {
        "title": "Your voice",
        "body": "Tone, rhythm and habits learned from letters you wrote."
      },
      {
        "title": "Model fallbacks",
        "body": "Another model takes over when one is rate-limited or failing."
      },
      {
        "title": "Private by design",
        "body": "Row-level security, so users only see their own rows."
      }
    ],
    "sequence": [
      "Upload your resume and past letters",
      "Paste the job and company website",
      "Choose an angle",
      "Revise and accept the letter"
    ],
    "metrics": [
      {
        "label": "USERS",
        "value": "PAYING"
      },
      {
        "label": "REVISIONS",
        "value": "3"
      },
      {
        "label": "MAX UPLOAD",
        "value": "5 MB"
      },
      {
        "label": "LICENSE",
        "value": "MIT"
      }
    ]
  },
  {
    slug: "d-rag",
    category: "AI",
    title: "D-RAG",
    classification: "PRODUCTION RAG ENGINE",
    status: "DEPLOYED",
    tagline: "Ask questions about your PDFs. Get answers grounded in them.",
    description:
      "A production-grade Retrieval-Augmented Generation system with two operating modes: an asynchronous FastAPI + Redis Queue API for production, and a synchronous CLI for development. Every answer is grounded in document content, with conversational memory, multi-query expansion, cross-encoder reranking and context compression keeping the LLM honest.",
    repo: "https://github.com/dev2180/D-RAG",
    stack: [
      { tech: "FastAPI", role: "Async HTTP API server" },
      { tech: "Redis / Valkey + RQ", role: "Job queue & chat memory" },
      { tech: "Qdrant", role: "Hybrid dense + sparse vector DB" },
      { tech: "SentenceTransformers", role: "Dense embeddings · all-MiniLM-L6-v2 · 384-dim" },
      { tech: "FastEmbed BM25", role: "Sparse keyword-exact embeddings" },
      { tech: "CrossEncoder", role: "ms-marco-MiniLM reranking" },
      { tech: "Ollama · llama3.2", role: "Grounded answer generation" },
      { tech: "pypdf + NLTK", role: "PDF parsing & sentence-aware chunking" },
    ],
    pipeline: [
      { id: "query", name: "QUERY", detail: "User question + session history" },
      { id: "optimizer", name: "OPTIMIZER", detail: "3 diverse query variants · anaphora resolution" },
      { id: "retriever", name: "HYBRID RETRIEVER", detail: "Dense + BM25 merged via Reciprocal Rank Fusion" },
      { id: "reranker", name: "RERANKER", detail: "CrossEncoder re-scores all candidates" },
      { id: "compressor", name: "COMPRESSOR", detail: "Score threshold + keyword overlap · ≥1 chunk guaranteed" },
      { id: "llm", name: "LLM", detail: "Ollama streams a grounded, cited answer" },
    ],
    features: [
      { title: "Multi-query expansion", body: "The optimizer rewrites every question into 3 diverse variants and resolves pronouns against chat history — maximizing retrieval coverage before a single vector is searched." },
      { title: "Hybrid RRF search", body: "Dense semantic vectors and BM25 sparse keyword vectors are searched in parallel inside Qdrant, then merged with Reciprocal Rank Fusion — semantic recall with keyword-exact precision." },
      { title: "CrossEncoder reranking", body: "A ms-marco cross-encoder re-scores every candidate chunk against the original query, filtering 60% of low-quality chunks before they reach the LLM." },
      { title: "Context compression", body: "Two-pass filtering by score threshold and keyword overlap cuts token waste, with a guaranteed minimum of one chunk so the LLM never answers blind." },
      { title: "Async job architecture", body: "POST /api/chat enqueues a job and returns instantly; RQ workers process the pipeline and clients poll /api/result/{job_id}. The API never blocks on a 2-second LLM call." },
      { title: "Hash-based ingestion", body: "SHA-256 file hashing skips unchanged PDFs and reconciles deleted ones, so the vector store always mirrors the document folder exactly." },
      { title: "Per-stage observability", body: "A LatencyTracker context manager times every pipeline stage, and a trace log records the full 'thinking process' of each answer." },
      { title: "Strict layer isolation", body: "Every module has explicit 'must NOT' boundaries with abstract base interfaces — embedders and LLMs are swappable without touching the engine." },
    ],
    fileTree: [
      "app/",
      "├─ api/         routes · schemas",
      "├─ rag/         engine · retriever · optimizer · reranker · compressor · citations",
      "├─ embedding/   dense (MiniLM) · sparse (BM25)",
      "├─ ingestion/   pdf_loader · chunker · hasher · pipeline",
      "├─ llm/         ollama_client (blocking + streaming)",
      "├─ queue/       redis + RQ connection",
      "├─ chat/        redis-backed session memory",
      "├─ tasks/       rag_chat_task (worker entry)",
      "├─ utils/       latency tracker · trace logger",
      "├─ vectorstore/ qdrant hybrid RRF wrapper",
      "└─ workers/     cross-platform worker bootstrap",
      "tests/          chunker · compressor · optimizer · reranker · e2e",
    ],
    sequence: [
      "Client POSTs /api/chat with session id + query",
      "FastAPI enqueues rag_chat_task → returns job_id instantly",
      "RQ worker dequeues → RAGEngine.answer()",
      "history → optimize → hybrid search → rerank → compress → prompt → Ollama",
      "Result stored in Redis with citations + per-stage metrics",
      "Client polls GET /api/result/{job_id} → grounded answer",
    ],
    metrics: [
      { label: "Retrieval coverage", value: "+40%" },
      { label: "Low-quality chunks filtered", value: "−60%" },
      { label: "Embedding dimensions", value: "384" },
      { label: "Query variants per question", value: "3×" },
    ],
  },
  {
    "slug": "eye-break",
    "category": "APPS",
    "title": "EYE BREAK",
    "classification": "WINDOWS EYE-REST APP",
    "status": "RELEASED",
    "tagline": "A 20-20-20 break that drops you past a black hole.",
    "description": "Available on the Microsoft Store. Every 20 minutes your eyes close over the whole screen. You fall into a ray-traced black hole for 20 seconds, a white star is born in the darkness, and a third eye opens you back to your work. Your apps keep running underneath.",
    "repo": "https://github.com/dev2180/eye-break",
    "link": {
      "label": "GET IT ON MICROSOFT STORE",
      "href": "https://apps.microsoft.com/detail/9NDBNVH4FW59"
    },
    "stack": [
      {
        "tech": "C# / .NET 9",
        "role": "Application"
      },
      {
        "tech": "WPF",
        "role": "Windows UI and tray panel"
      },
      {
        "tech": "Microsoft Store",
        "role": "Distribution"
      },
      {
        "tech": "WebView2",
        "role": "Hosts the ray-traced black hole"
      },
      {
        "tech": "GitHub Actions",
        "role": "CI and releases"
      }
    ],
    "pipeline": [
      {
        "id": "0",
        "name": "TIMER",
        "detail": "Counts down 20 minutes"
      },
      {
        "id": "1",
        "name": "EYELIDS",
        "detail": "Close across every monitor"
      },
      {
        "id": "2",
        "name": "BLACK HOLE",
        "detail": "20 seconds of ray-traced rest"
      },
      {
        "id": "3",
        "name": "THIRD EYE",
        "detail": "Opens you back to your screen"
      }
    ],
    "features": [
      {
        "title": "Real-time ray tracing",
        "body": "Gravitational lensing, Doppler beaming and a turbulent accretion disk, with a ring timer."
      },
      {
        "title": "Infinite mode",
        "body": "Float by the black hole with music and calm quotes, on a session timer that chimes at both ends."
      },
      {
        "title": "Stays out of your way",
        "body": "Covers every monitor and is hidden from screen shares and recordings by default."
      },
      {
        "title": "Updates itself",
        "body": "One-file installer with no admin rights needed; new versions show an Update button."
      }
    ],
    "fileTree": [
      "eye-break/",
      "├─ src/EyeBreak/        the app (WPF, .NET 9)",
      "│  └─ web/blackhole.html  ray-traced black hole",
      "├─ src/EyeBreak.Setup/  installer",
      "├─ build/               installer scripts",
      "└─ tools/preview/       animation prototypes"
    ],
    "sequence": [
      "Install EyeBreak-Setup.exe",
      "The tray panel shows the time to your next break",
      "Every 20 minutes the eyelids close",
      "Rest for 20 seconds, or skip from the tray",
      "The third eye opens you back to work"
    ],
    "metrics": [
      {
        "label": "BREAK EVERY",
        "value": "20 MIN"
      },
      {
        "label": "REST FOR",
        "value": "20 SEC"
      },
      {
        "label": "INSTALLER",
        "value": "1 FILE"
      },
      {
        "label": "LICENSE",
        "value": "MIT"
      }
    ]
  },
  {
    "slug": "daily-research-paper",
    "category": "AI",
    "title": "RESEARCH PULSE",
    "classification": "AUTOMATED AI RESEARCH DIGEST",
    "status": "LIVE",
    "tagline": "The day's AI/ML research, ranked and summarised while you sleep.",
    "description": "A fully automated research digest. A daily job gathers new arXiv papers, trending repositories and Hacker News threads, has an LLM rank and summarise them, publishes the board to GitHub Pages and emails it at the cadence you choose.",
    "repo": "https://github.com/dev2180/daily-research-paper",
    "link": {
      "label": "OPEN LIVE BOARD",
      "href": "https://dev2180.github.io/daily-research-paper/"
    },
    "stack": [
      {
        "tech": "Python",
        "role": "Pipeline"
      },
      {
        "tech": "GitHub Actions",
        "role": "Daily schedule"
      },
      {
        "tech": "Groq · GPT-OSS 120B",
        "role": "Ranking and summaries"
      },
      {
        "tech": "Next.js",
        "role": "Digest web app"
      },
      {
        "tech": "Gmail SMTP",
        "role": "Email delivery"
      }
    ],
    "pipeline": [
      {
        "id": "0",
        "name": "FETCH",
        "detail": "arXiv, GitHub and Hacker News"
      },
      {
        "id": "1",
        "name": "AGGREGATE",
        "detail": "Merge, dedupe, find papers with no code"
      },
      {
        "id": "2",
        "name": "SUMMARISE",
        "detail": "One LLM call ranks and summarises"
      },
      {
        "id": "3",
        "name": "PUBLISH",
        "detail": "Static board on GitHub Pages"
      },
      {
        "id": "4",
        "name": "MAIL",
        "detail": "Daily, weekly or paused"
      }
    ],
    "features": [
      {
        "title": "Ranked lead paper",
        "body": "Ordered by novelty, applicability and community impact."
      },
      {
        "title": "No code yet",
        "body": "Flags hot papers without a GitHub implementation, an unclaimed thing to build."
      },
      {
        "title": "Two edition styles",
        "body": "Alternates between a ranked roundup and a deep dive into one paper."
      },
      {
        "title": "Cadence control",
        "body": "Switch between daily, weekly and paused from the page itself."
      }
    ],
    "sequence": [
      "A scheduled workflow starts each morning",
      "Sources are fetched and merged",
      "The model ranks and summarises",
      "The board is rebuilt and published",
      "An email goes out if your cadence says so"
    ],
    "metrics": [
      {
        "label": "RUNNING COST",
        "value": "$0"
      },
      {
        "label": "LLM CALLS / RUN",
        "value": "1"
      },
      {
        "label": "RUNS",
        "value": "DAILY"
      },
      {
        "label": "HOSTING",
        "value": "PAGES"
      }
    ]
  },
  {
    "slug": "edit-war-detective",
    "category": "AI",
    "title": "EDIT-WAR DETECTIVE",
    "classification": "TOOL-CALLING AGENT",
    "status": "HACKATHON BUILD",
    "tagline": "Investigates Wikipedia edit wars on a tiny token budget.",
    "description": "A noir-detective agent that answers questions such as when it is safe to edit a page without being reverted. It pulls the raw revision history through a keyword-only retrieval pipeline and aggregates it in code before anything reaches the model. Built for the 100xEngineers Token Optimization Hackathon.",
    "repo": "https://github.com/dev2180/edit-war-detective",
    "link": {
      "label": "OPEN LIVE PAGE",
      "href": "https://dev2180.github.io/edit-war-detective/"
    },
    "stack": [
      {
        "tech": "Python",
        "role": "Core engine"
      },
      {
        "tech": "Groq",
        "role": "Agent loop and tool calls"
      },
      {
        "tech": "Wikipedia API",
        "role": "Revision history"
      },
      {
        "tech": "pytest",
        "role": "Offline, fixture-driven tests"
      }
    ],
    "pipeline": [
      {
        "id": "0",
        "name": "FETCH",
        "detail": "Full revision history, cached"
      },
      {
        "id": "1",
        "name": "INDEX",
        "detail": "Monthly casefiles"
      },
      {
        "id": "2",
        "name": "RETRIEVE",
        "detail": "Keyword and metadata filters"
      },
      {
        "id": "3",
        "name": "COMPRESS",
        "detail": "Deterministic pre-aggregation"
      },
      {
        "id": "4",
        "name": "VERDICT",
        "detail": "The agent answers in character"
      }
    ],
    "features": [
      {
        "title": "Extreme compression",
        "body": "1,193,518 tokens of history reduced to 61 on the 2026 FIFA World Cup article."
      },
      {
        "title": "Code before model",
        "body": "Counting and aggregation happen deterministically, so the model only reads the result."
      },
      {
        "title": "No vector database",
        "body": "Keyword-only retrieval over monthly casefiles with metadata filters."
      },
      {
        "title": "Tested offline",
        "body": "59 tests run from fixtures with no network calls."
      }
    ],
    "sequence": [
      "Name an article and ask a question",
      "Revision history is fetched and chunked",
      "The index is filtered to the relevant months",
      "Code aggregates the evidence",
      "The detective delivers a verdict"
    ],
    "metrics": [
      {
        "label": "COMPRESSION",
        "value": "19,566×"
      },
      {
        "label": "TOKENS IN",
        "value": "1.19M"
      },
      {
        "label": "TOKENS OUT",
        "value": "61"
      },
      {
        "label": "TESTS",
        "value": "59"
      }
    ]
  },
  {
    "slug": "vedic-mcp",
    "category": "TOOLS",
    "title": "VEDIC MCP",
    "classification": "MCP SERVER",
    "status": "LIVE",
    "tagline": "Gives Claude and ChatGPT the maths and charts of Vedic astrology.",
    "description": "Released as a Python library on PyPI (pip install vedic-mcp). A Model Context Protocol server: it does the calculations and draws the charts, and the assistant does the reading. Swiss Ephemeris positions, stated conventions and logic checks on every chart. A hobby and research project, built to learn.",
    "link": {
      "label": "VIEW ON PYPI",
      "href": "https://pypi.org/project/vedic-mcp/"
    },
    "stack": [
      {
        "tech": "Python",
        "role": "Server"
      },
      {
        "tech": "Swiss Ephemeris",
        "role": "Planet positions"
      },
      {
        "tech": "PyPI",
        "role": "Published library"
      },
      {
        "tech": "Gradio",
        "role": "Hosted MCP endpoint"
      },
      {
        "tech": "Hugging Face Spaces",
        "role": "Hosting"
      },
      {
        "tech": "GitHub Actions",
        "role": "Tests and deploy"
      }
    ],
    "pipeline": [
      {
        "id": "0",
        "name": "ASK",
        "detail": "A question in Claude or ChatGPT"
      },
      {
        "id": "1",
        "name": "TOOL CALL",
        "detail": "The assistant picks an MCP tool"
      },
      {
        "id": "2",
        "name": "COMPUTE",
        "detail": "Positions, dashas and charts"
      },
      {
        "id": "3",
        "name": "CHECK",
        "detail": "Chart logic is verified"
      },
      {
        "id": "4",
        "name": "CARD",
        "detail": "Drawn inside the chat"
      }
    ],
    "features": [
      {
        "title": "About 50 read-only tools",
        "body": "Charts, dasha timelines, transits, panchanga and planet strength."
      },
      {
        "title": "19 divisional charts",
        "body": "D1 through D60."
      },
      {
        "title": "Honest about ambiguity",
        "body": "A report shows where a chart depends on a choice, such as birth-time sensitivity."
      },
      {
        "title": "Your data, erasable",
        "body": "Birth details can be saved to your account and erased at any time."
      }
    ],
    "sequence": [
      "Add the connector in Claude or ChatGPT",
      "Sign in once",
      "Ask for a chart or timeline",
      "The server computes and draws it",
      "The assistant explains the result"
    ],
    "metrics": [
      {
        "label": "TOOLS",
        "value": "~50"
      },
      {
        "label": "DIVISIONAL CHARTS",
        "value": "19"
      },
      {
        "label": "TESTS",
        "value": "~350"
      },
      {
        "label": "PROTOCOL",
        "value": "MCP"
      }
    ]
  },
  {
    "slug": "roomscan-pro",
    "category": "APPS",
    "title": "ROOMSCAN PRO",
    "classification": "SPATIAL ANDROID APP",
    "status": "IN DEVELOPMENT",
    "tagline": "Room scans and 3D models for field technicians.",
    "description": "An Android app in development for room scanning, measurement correction and 3D room models, aimed at technicians working on site. The source is private.",
    "stack": [
      {
        "tech": "Kotlin",
        "role": "Application"
      },
      {
        "tech": "Jetpack Compose",
        "role": "Interface"
      }
    ],
    "pipeline": [
      {
        "id": "0",
        "name": "SCAN",
        "detail": "Capture the room"
      },
      {
        "id": "1",
        "name": "CORRECT",
        "detail": "Fix measurements"
      },
      {
        "id": "2",
        "name": "MODEL",
        "detail": "Build a 3D room model"
      }
    ],
    "features": [
      {
        "title": "Room scanning",
        "body": "Capture a room from the phone."
      },
      {
        "title": "Measurement correction",
        "body": "Technicians can fix measurements rather than accept a raw scan."
      },
      {
        "title": "3D room models",
        "body": "The result is a model of the room, not just a list of numbers."
      },
      {
        "title": "Built for site work",
        "body": "Designed around field technicians."
      }
    ],
    "sequence": [
      "Scan the room",
      "Review and correct the measurements",
      "Generate the 3D model"
    ],
    "metrics": [
      {
        "label": "PLATFORM",
        "value": "ANDROID"
      },
      {
        "label": "LANGUAGE",
        "value": "KOTLIN"
      },
      {
        "label": "OUTPUT",
        "value": "3D"
      },
      {
        "label": "SOURCE",
        "value": "PRIVATE"
      }
    ]
  },
  {
    slug: "deadcrypt",
    category: "TOOLS",
    title: "DEADCRYPT",
    classification: "DATA-TO-VIDEO CODEC",
    status: "OPERATIONAL",
    tagline: "Any file, hidden in plain sight as TV static.",
    description:
      "A systems-level Python tool that encodes arbitrary files into videos of static-like RGB pixel frames — the look of a dead TV channel — and decodes them back, byte-perfect. Raw bytes become pixel values, pixel frames become video, and FFmpeg's lossless FFV1 codec guarantees that what comes out is exactly what went in.",
    repo: "https://github.com/dev2180/DeadCrypt",
    stack: [
      { tech: "Python", role: "Core encoder / decoder logic" },
      { tech: "NumPy", role: "Byte → RGB pixel array mapping" },
      { tech: "Pillow", role: "Frame image construction" },
      { tech: "FFmpeg · FFV1", role: "Lossless video encoding" },
    ],
    pipeline: [
      { id: "file", name: "ANY FILE", detail: "Raw bytes read from disk" },
      { id: "bytes", name: "BYTE STREAM", detail: "Sequential byte values 0–255" },
      { id: "pixels", name: "RGB PIXELS", detail: "Bytes mapped to pixel channel values" },
      { id: "frames", name: "FRAMES", detail: "Pixels packed into YouTube-standard resolutions" },
      { id: "video", name: "FFV1 VIDEO", detail: "Lossless codec — zero data corruption" },
    ],
    features: [
      { title: "Lossless round-trip", body: "FFV1 is a lossless codec, so encode → decode returns a byte-identical file. The decoder doubles as an integrity verifier." },
      { title: "Resolution presets", body: "Output targets standard YouTube resolutions, so an encoded file looks like any other video to a platform." },
      { title: "Static-noise aesthetic", body: "Frames look like classic TV 'no signal' static — data hiding in the most ignorable visual texture that exists." },
      { title: "Zero-config workflow", body: "encoder.py and decoder.py auto-create encoded/ and decoded/ directories and walk you through file selection numerically." },
    ],
    fileTree: [
      "DeadCrypt/",
      "├─ encoder.py    file → static-frame video",
      "├─ decoder.py    video → original file",
      "├─ encoded/      output videos",
      "└─ decoded/      restored files",
    ],
    sequence: [
      "Run encoder.py and point it at any file",
      "Bytes are mapped into RGB pixel values via NumPy",
      "Pixels are packed into frames at the chosen resolution",
      "FFmpeg writes a lossless FFV1 video to encoded/",
      "decoder.py reverses every step → byte-identical file in decoded/",
    ],
    metrics: [
      { label: "Data integrity", value: "100%" },
      { label: "Codec", value: "FFV1" },
      { label: "Input formats", value: "ANY" },
      { label: "Visual cover", value: "TV STATIC" },
    ],
  },
];

export function getDossier(slug: string) {
  return DOSSIERS.find((d) => d.slug === slug);
}
