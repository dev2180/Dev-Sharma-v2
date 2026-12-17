import type { Metadata, Viewport } from "next";
import { Big_Shoulders_Display, JetBrains_Mono, Manrope } from "next/font/google";
import "./globals.css";
import "./cinema.css";
import { SmoothScroller } from "@/components/SmoothScroller";
import { RevealController } from "@/components/RevealController";
import { UiEffects } from "@/components/UiEffects";
import { ORIGIN, SITE_URL } from "@/lib/site";
import { SoundSystem } from "@/components/SoundSystem";
import { Polish } from "@/components/Polish";
import { asset } from "@/lib/basePath";

const display = Big_Shoulders_Display({ weight: ["700", "900"], subsets: ["latin"], variable: "--font-display" });
const body = Manrope({ subsets: ["latin"], variable: "--font-body" });
const mono = JetBrains_Mono({ weight: "400", subsets: ["latin"], variable: "--font-mono" });

const TITLE = "Dev Sharma: GenAI Engineer and Projects";
const DESCRIPTION =
  "GenAI engineer building agentic pipelines, RAG systems, MCP servers and apps. See the projects, demos, source code and work history.";
const OG_IMAGES = [{ url: `${SITE_URL}/og.png`, width: 1200, height: 630, alt: "Dev Sharma, GenAI Engineer" }];

export const metadata: Metadata = {
  metadataBase: new URL(ORIGIN),
  title: TITLE,
  description: DESCRIPTION,
  authors: [{ name: "Dev Sharma", url: `${SITE_URL}/` }],
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: { type: "website", url: `${SITE_URL}/`, siteName: "Dev Sharma", title: TITLE, description: DESCRIPTION, images: OG_IMAGES },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: OG_IMAGES },
};

export const viewport: Viewport = { themeColor: "#060507" };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta
          name="google-site-verification"
          content="FeNCSRZOQnG4CZk6pjHUdW-NSasu1uE8BxWzt4tXr80"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // hold the opening animation until setup work is done (TitleSequence releases it)
              document.documentElement.classList.add("intro-wait");
              try { if (sessionStorage.getItem("skip-intro")) { sessionStorage.removeItem("skip-intro"); document.documentElement.classList.add("seen-intro"); } } catch (e) {}
              setTimeout(function() { document.documentElement.classList.remove("intro-wait"); }, 4000);
              (function() {
              var r = sessionStorage.getItem('redirect');
              if (r) { sessionStorage.removeItem('redirect'); window.history.replaceState(null, '', r); }
              })();
              // Auto-recover from chunk load/network errors
              window.addEventListener('error', function(e) {
                try {
                  if (e.message && (e.message.indexOf('ChunkLoadError') !== -1 || e.message.indexOf('Loading chunk') !== -1)) {
                    var now = Date.now();
                    var urlParams = new URLSearchParams(window.location.search);
                    var lastReload = urlParams.get('r');
                    if (!lastReload) {
                      try { lastReload = window.sessionStorage ? window.sessionStorage.getItem('last_chunk_reload') : null; } catch (err) {}
                    }
                    if (!lastReload || (now - parseInt(lastReload, 10)) > 10000) {
                      try { if (window.sessionStorage) window.sessionStorage.setItem('last_chunk_reload', now.toString()); } catch (err) {}
                      var newSearch = new URLSearchParams(window.location.search);
                      newSearch.set('r', now.toString());
                      window.location.search = newSearch.toString();
                    }
                  }
                } catch (handlerErr) {}
              });
            `,
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className={`${display.variable} ${body.variable} ${mono.variable} font-body antialiased`}
      >
        <a href="#content" className="skip-link">Skip to content</a>
        <UiEffects />
        <SoundSystem />
        <Polish />
        <SmoothScroller />
        <RevealController />
        <div id="content">{children}</div>
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
