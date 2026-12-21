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
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 hero-lighting" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-bg to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8 pt-28 sm:pt-32 pb-24 text-center">
        <div>
          <div className="hero-reveal mx-auto mb-2 w-[250px] sm:w-[360px] max-w-full"><img className="w-full h-auto" src="/hero-prism.svg" width="440" height="228" alt="" /></div>
          <p className="hero-reveal flex justify-center items-center gap-2 mb-5 text-xs sm:text-sm text-violet-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]"/> Open to software engineering opportunities
          </p>
          <h1 className="hero-reveal font-display italic text-[clamp(2.85rem,6.2vw,6.5rem)] leading-[0.93] tracking-tight text-text-primary">
            {profile.name}
          </h1>
          <p className="hero-reveal mt-5 text-xl sm:text-2xl font-medium text-violet-100">{profile.role}</p>
          <p className="hero-reveal mt-3 mx-auto max-w-lg text-base sm:text-lg leading-relaxed text-muted">
            {profile.tagline} Based in {profile.location}.
          </p>
          <div className="hero-reveal mt-7 flex flex-wrap justify-center items-center gap-3">
            <a href="#work" className="inline-flex items-center gap-2 hero-primary rounded-full px-5 py-3 text-sm font-medium transition">
              Explore my work <ArrowUpRight size={17}/>
            </a>
            <a href="/resume.pdf" download className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm text-text-primary transition hover:border-violet-300">
              Download résumé <Download size={16}/>
            </a>
            <button type="button" onClick={onOpenTerminal} className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm text-violet-200 hover:bg-white/5">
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
