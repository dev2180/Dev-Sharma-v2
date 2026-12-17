"use client";

import { useEffect, useRef, useState } from "react";

/**
 * GRID OS sound engine — everything is synthesized live with the
 * Web Audio API. No audio files, no copyright, instant load.
 *
 *  - UI SFX: clicks, hovers, keystrokes, boot blips, confirm chimes
 *  - The soundtrack is a YouTube embed (see SoundSystem below).
 *
 * Other components trigger SFX via:  window.dispatchEvent(new CustomEvent("sfx", { detail: "click" }))
 */

type SfxName = "click" | "hover" | "type" | "boot" | "confirm" | "deny" | "whoosh" | "menu";

class GridAudio {
  ctx: AudioContext;
  master: GainNode;
  sfxBus: GainNode;
  lastHover = 0;

  constructor() {
    this.ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.9;
    this.master.connect(this.ctx.destination);

    this.sfxBus = this.ctx.createGain();
    this.sfxBus.gain.value = 0.5;
    this.sfxBus.connect(this.master);

  }

  /* ── tiny synth helpers ─────────────────────────────────────── */
  blip(freq: number, dur: number, type: OscillatorType, vol: number, when = 0, slideTo?: number) {
    const t0 = this.ctx.currentTime + when;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(this.sfxBus);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  noiseBurst(dur: number, vol: number, freq: number, when = 0) {
    const t0 = this.ctx.currentTime + when;
    const len = Math.max(1, Math.floor(this.ctx.sampleRate * dur));
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const flt = this.ctx.createBiquadFilter();
    flt.type = "bandpass";
    flt.frequency.value = freq;
    flt.Q.value = 1.1;
    const g = this.ctx.createGain();
    g.gain.value = vol;
    src.connect(flt); flt.connect(g); g.connect(this.sfxBus);
    src.start(t0);
  }

  play(name: SfxName) {
    if (this.ctx.state === "suspended") this.ctx.resume();
    switch (name) {
      case "click":
        this.blip(1250, 0.06, "square", 0.16);
        this.blip(2400, 0.04, "sine", 0.1, 0.012);
        break;
      case "hover": {
        const now = performance.now();
        if (now - this.lastHover < 90) return; // throttle
        this.lastHover = now;
        this.blip(1850, 0.035, "sine", 0.055);
        break;
      }
      case "menu": {
        // game-menu scrub tick: dry, instant, percussive
        const now = performance.now();
        if (now - this.lastHover < 70) return;
        this.lastHover = now;
        this.blip(1320, 0.045, "square", 0.14);
        this.blip(660, 0.03, "square", 0.07, 0.005);
        break;
      }
      case "type":
        this.blip(900 + Math.random() * 500, 0.025, "square", 0.05);
        break;
      case "boot":
        this.blip(160, 0.5, "sawtooth", 0.12, 0, 420);
        this.blip(640, 0.18, "square", 0.08, 0.1);
        this.noiseBurst(0.3, 0.06, 1400, 0);
        break;
      case "confirm":
        this.blip(523, 0.12, "triangle", 0.16);
        this.blip(784, 0.14, "triangle", 0.16, 0.09);
        this.blip(1047, 0.3, "triangle", 0.14, 0.18);
        break;
      case "deny":
        this.blip(220, 0.16, "sawtooth", 0.14, 0, 160);
        break;
      case "whoosh":
        this.noiseBurst(0.5, 0.1, 600);
        break;
    }
  }
}

const TRACK = "rOECerZHT7w"; // "Morning Light", Epic Spectrum

interface YTPlayer { playVideo(): void; pauseVideo(): void; setVolume(v: number): void; seekTo(s: number, allowSeekAhead: boolean): void; getCurrentTime(): number; destroy?(): void }
type YTApi = { Player: new (el: string, opts: object) => YTPlayer };
let ytPromise: Promise<YTApi> | null = null;
function loadYouTube(): Promise<YTApi> {
  const w = window as unknown as { YT?: YTApi; onYouTubeIframeAPIReady?: () => void };
  if (w.YT?.Player) return Promise.resolve(w.YT);
  return (ytPromise ??= new Promise((resolve) => {
    w.onYouTubeIframeAPIReady = () => resolve(w.YT as YTApi);
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(tag);
  }));
}

export function SoundSystem() {
  const audioRef = useRef<GridAudio | null>(null);
  const [musicOn, setMusicOn] = useState(false);
  const [hint, setHint] = useState(false);

  const enabledRef = useRef(false);
  const ytRef = useRef<YTPlayer | null>(null);

  useEffect(() => {
    // Nothing is created or played until the visitor turns sound on.
    const play = (name: SfxName) => {
      if (enabledRef.current) audioRef.current?.play(name);
    };
    const onSfx = (e: Event) => play((e as CustomEvent).detail as SfxName);
    const onPointerDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("a, button, [role='button'], summary")) play("click");
    };
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest(".navbar-grid a, .navbar-grid button")) play("menu");
      else if (target.closest("a, button, [role='button'], summary")) play("hover");
    };
    window.addEventListener("sfx", onSfx);
    window.addEventListener("pointerdown", onPointerDown, true);
    window.addEventListener("mouseover", onMouseOver, true);

    return () => {
      window.removeEventListener("sfx", onSfx);
      window.removeEventListener("pointerdown", onPointerDown, true);
      window.removeEventListener("mouseover", onMouseOver, true);
      ytRef.current?.destroy?.();
      ytRef.current = null;
      audioRef.current?.ctx.close();
      audioRef.current = null;
    };
  }, []);

  // Start the track (from the beginning, or from where it was a moment ago on another page).
  const startMusic = () => {
    audioRef.current ??= new GridAudio();
    enabledRef.current = true;
    setMusicOn(true);
    setHint(false);
    try { localStorage.setItem("music", "on"); } catch {}
    if (ytRef.current) { ytRef.current.playVideo(); return; }
    let resume = 0;
    try {
      const saved = JSON.parse(sessionStorage.getItem("music-pos") || "null");
      if (saved && Date.now() - saved.at < 120000) resume = saved.t;
    } catch {}
    loadYouTube().then((YT) => {
      ytRef.current = new YT.Player("yt-music", {
        videoId: TRACK,
        playerVars: { autoplay: 1, controls: 0, loop: 1, playlist: TRACK, playsinline: 1, rel: 0, disablekb: 1, fs: 0, modestbranding: 1 },
        events: {
          onReady: (e: { target: YTPlayer }) => {
            e.target.setVolume(55);
            if (resume > 1) e.target.seekTo(resume, true);
            if (enabledRef.current) e.target.playVideo(); else e.target.pauseVideo();
          },
          onStateChange: (e: { data: number; target: YTPlayer }) => {
            if (e.data === 0) e.target.playVideo();
            // only the icon pauses it: if the browser paused it by itself, carry on
            if (e.data === 2 && enabledRef.current) window.setTimeout(() => { if (enabledRef.current) e.target.playVideo(); }, 150);
          },
        },
      });
    });
  };

  const toggleMusic = () => {
    if (musicOn) {
      enabledRef.current = false;
      setMusicOn(false);
      try { localStorage.setItem("music", "off"); } catch {}
      ytRef.current?.pauseVideo();
    } else {
      startMusic();
    }
  };

  // The browser only allows sound after a tap or key press, so the track begins on the visitor's
  // first one, anywhere on the page, unless they have paused it with the icon before.
  useEffect(() => {
    let pref: string | null = null;
    try { pref = localStorage.getItem("music"); } catch {}
    if (pref === "off") return;
    setHint(true);
    const first = (e: Event) => {
      if ((e.target as HTMLElement | null)?.closest?.(".sound-toggle")) return;
      cleanup();
      if (!enabledRef.current) startMusic();
    };
    const evs = ["pointerdown", "mousedown", "touchstart", "touchend", "click", "keydown"] as const;
    const cleanup = () => evs.forEach((n) => window.removeEventListener(n, first, true));
    evs.forEach((n) => window.addEventListener(n, first, true));
    return cleanup;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // remember the position so the track carries on across page loads, and recover after the tab was hidden
  useEffect(() => {
    const save = window.setInterval(() => {
      const y = ytRef.current;
      if (y && enabledRef.current) { try { sessionStorage.setItem("music-pos", JSON.stringify({ t: y.getCurrentTime(), at: Date.now() })); } catch {} }
    }, 1000);
    const onVis = () => { if (!document.hidden && enabledRef.current) ytRef.current?.playVideo(); };
    document.addEventListener("visibilitychange", onVis);
    return () => { window.clearInterval(save); document.removeEventListener("visibilitychange", onVis); };
  }, []);

  return (
    <>
    <div className="yt-host" aria-hidden="true"><div id="yt-music" /></div>
    <button
      onClick={toggleMusic}
      type="button"
      aria-label={musicOn ? "Turn sound off" : "Turn sound on"}
      title={musicOn ? "Turn sound off" : "Turn sound on"}
      className="sound-toggle flex items-center justify-center"
      data-playing={musicOn ? "true" : undefined}
      data-hint={hint && !musicOn ? "true" : undefined}
    >
      <span className="sound-label" aria-hidden="true">{musicOn ? "Now playing · Morning Light" : hint ? "Tap anywhere for music" : "Sound on"}</span>
      {musicOn ? (
        <span className="flex items-end" style={{ gap: 3, height: 16 }}>
          {[60, 100, 45, 80].map((h, i) => (
            <span
              key={i}
              style={{
                width: 3,
                height: `${h}%`,
                background: "var(--primary)",
                boxShadow: "0 0 6px rgba(255,115,32,0.7)",
                animation: `soundbar 0.7s ease-in-out ${i * 0.12}s infinite alternate`,
              }}
            />
          ))}
          <style>{`@keyframes soundbar { from { transform: scaleY(0.3);} to { transform: scaleY(1);} }`}</style>
        </span>
      ) : (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,115,32,0.7)" strokeWidth="2" strokeLinecap="round">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <line x1="23" y1="9" x2="17" y2="15" />
          <line x1="17" y1="9" x2="23" y2="15" />
        </svg>
      )}
    </button>
    </>
  );
}
