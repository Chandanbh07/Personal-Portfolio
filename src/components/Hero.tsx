import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Hls from "hls.js";
import { ArrowDown, ArrowUpRight, Download, Terminal } from "lucide-react";
import { profile } from "../data";

const HLS_SRC = "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

interface HeroProps {
  onOpenTerminal: () => void;
}

export default function Hero({ onOpenTerminal }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const showFallback = () => setVideoReady(false);
    video.addEventListener("error", showFallback);
    let hls: Hls | undefined;

    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = HLS_SRC;
    } else if (Hls.isSupported()) {
      hls = new Hls();
      hls.on(Hls.Events.ERROR, (_event, data) => {
        if (data.fatal) {
          showFallback();
          hls?.stopLoad();
        }
      });
      hls.loadSource(HLS_SRC);
      hls.attachMedia(video);
    }

    return () => {
      video.removeEventListener("error", showFallback);
      hls?.destroy();
      video.removeAttribute("src");
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const context = gsap.context(() => {
      gsap.from(".hero-reveal", {
        opacity: 0,
        y: 24,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
      });
    }, heroRef);
    return () => context.revert();
  }, []);

  return (
    <section ref={heroRef} id="home" className="hero-shell relative isolate min-h-[100svh] overflow-hidden flex items-center">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className={`absolute inset-0 hero-fallback transition-opacity duration-700 ${videoReady ? "opacity-0" : "opacity-100"}`} />
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          onPlaying={() => setVideoReady(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${videoReady ? "opacity-100" : "opacity-0"}`}
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-bg to-transparent" />
      </div>
      <nav aria-label="Main navigation" className="fixed top-0 left-0 right-0 z-50 flex justify-center px-2 pt-4 md:pt-6">
        <div className="flex items-center gap-0.5 sm:gap-2 rounded-full border border-white/15 bg-surface/90 p-1.5 sm:p-2 backdrop-blur-xl shadow-xl shadow-black/20">
          <a href="#home" aria-label="Home" className="grid h-8 w-8 sm:h-10 sm:w-10 shrink-0 place-items-center rounded-full border border-sky-300/40 font-display italic text-sky-200">
            {profile.initials}
          </a>
          {NAV_LINKS.map((link) => (
            <a key={link.label} href={link.href} className="rounded-full px-1.5 sm:px-3 py-2 text-[11px] sm:text-sm text-muted hover:bg-white/5 hover:text-white transition-colors">
              {link.label}
            </a>
          ))}
          <button type="button" onClick={onOpenTerminal} className="flex items-center gap-1.5 rounded-full bg-white/10 px-2 sm:px-4 py-2 text-xs sm:text-sm text-white hover:bg-sky-300/20 transition-colors" aria-label="Open interactive terminal">
            <Terminal size={15} /> <span className="hidden sm:inline">Terminal</span>
          </button>
        </div>
      </nav>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8 pt-32 pb-24 text-center">
        <div>
          <p className="hero-reveal flex justify-center items-center gap-2 mb-7 text-xs sm:text-sm text-sky-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]"/> Open to software engineering opportunities
          </p>
          <h1 className="hero-reveal font-display italic text-[clamp(3rem,7vw,7rem)] leading-[0.86] tracking-tight text-text-primary">
            {profile.name}
          </h1>
          <p className="hero-reveal mt-7 text-xl sm:text-2xl font-medium text-text-primary">{profile.role}</p>
          <p className="hero-reveal mt-3 mx-auto max-w-lg text-base sm:text-lg leading-relaxed text-muted">
            {profile.tagline} Based in {profile.location}.
          </p>
          <div className="hero-reveal mt-8 flex flex-wrap justify-center items-center gap-3">
            <a href="#work" className="inline-flex items-center gap-2 rounded-full bg-text-primary px-5 py-3 text-sm font-medium text-bg transition hover:bg-sky-200">
              Explore my work <ArrowUpRight size={17}/>
            </a>
            <a href="/resume.pdf" download className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm text-text-primary transition hover:border-sky-300">
              Resume <Download size={16}/>
            </a>
            <button type="button" onClick={onOpenTerminal} className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm text-sky-200 hover:bg-white/5">
              <Terminal size={17}/> Interactive terminal
            </button>
          </div>
        </div>
      </div>
      <a href="#work" aria-label="Scroll to featured projects" className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 rounded-full border border-white/10 p-3 text-muted hover:text-white hover:border-white/30 transition-colors">
        <ArrowDown size={18}/>
      </a>
    </section>
  );
}
