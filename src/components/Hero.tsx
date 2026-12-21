import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown, ArrowUpRight, Download, Terminal } from "lucide-react";
import { profile } from "../data";

interface HeroProps {
  onOpenTerminal: () => void;
}

export default function Hero({ onOpenTerminal }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);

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
      <div className="absolute inset-0 pointer-events-none hero-circuit-bg" aria-hidden="true">
        <div className="hero-horizon" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8 pt-24 sm:pt-28 pb-24 text-center">
        <div>
          <div className="hero-reveal mx-auto mb-4 sm:mb-5 w-full max-w-[900px] hero-circuit-art">
            <img src="/hero-circuit.svg" width="1200" height="282" alt="" className="w-full h-auto" />
          </div>
          <p className="hero-reveal flex justify-center items-center gap-2 mb-5 text-xs sm:text-sm text-emerald-200">
            <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]"/> Open to software engineering opportunities
          </p>
          <h1 className="hero-reveal font-body font-medium text-[clamp(2.35rem,10.4vw,3.75rem)] sm:text-[clamp(3rem,5.2vw,5.5rem)] leading-[1.02] tracking-[-0.055em] text-text-primary">
            {profile.name}
          </h1>
          <p className="hero-reveal mt-5 text-xl sm:text-2xl font-medium text-emerald-100">{profile.role}</p>
          <p className="hero-reveal mt-3 mx-auto max-w-lg text-base sm:text-lg leading-relaxed text-muted">
            {profile.tagline} Based in {profile.location}.
          </p>
          <div className="hero-reveal mt-7 flex flex-wrap justify-center items-center gap-3">
            <a href="#work" className="inline-flex items-center gap-2 hero-primary rounded-lg px-5 py-3 text-sm font-medium transition">
              Explore my work <ArrowUpRight size={17}/>
            </a>
            <a href="/resume.pdf" download className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-black/35 backdrop-blur-sm px-5 py-3 text-sm text-text-primary transition hover:border-emerald-300">
              Download résumé <Download size={16}/>
            </a>
            <button type="button" onClick={onOpenTerminal} className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm text-emerald-200 hover:bg-white/5">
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
