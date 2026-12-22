import { lazy, Suspense, useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown, ArrowUpRight, Download, Terminal } from "lucide-react";
import { profile } from "../data";

const Sculpture = lazy(() => import("./Sculpture"));

interface HeroProps {
  onOpenTerminal: () => void;
}

export default function Hero({ onOpenTerminal }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const [firstName, ...lastName] = profile.name.split(" ");

  useEffect(() => {
    const hero = heroRef.current;

    if (!hero) return;

    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".hero-reveal", {
        opacity: 0,
        y: 18,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
      });
    }, hero);

    return () => media.revert();
  }, []);

  return (
    <section ref={heroRef} id="home" className="hero-shell relative isolate overflow-hidden min-h-[100svh] flex items-center">
      <Suspense fallback={<div className="sculpture-stage"><div className="sculpture-fallback" /></div>}><Sculpture /></Suspense>
      <div aria-hidden="true" className="hero-grid absolute inset-0 pointer-events-none" />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12 pt-28 sm:pt-32 pb-8 sm:pb-28">
        <div className="hero-copy max-w-[710px]">
          <p className="hero-reveal flex items-center gap-3 text-xs sm:text-sm text-muted mb-7">
            <span className="h-px w-8 bg-current" />
            {profile.role} · {profile.location}
          </p>
          <h1 className="hero-reveal font-body font-normal text-[clamp(2.25rem,9.5vw,3.75rem)] sm:text-[clamp(3.75rem,5.6vw,5.3rem)] leading-[0.97] tracking-[-0.055em] text-text-primary">
            <span className="block">{firstName}</span>
            <span className="block mt-1 font-display italic text-[1.2em] tracking-[-0.025em] text-[#dfc4a4]">{lastName.join(" ")}</span>
          </h1>
          <div className="hero-reveal hero-spectrum mt-7" aria-hidden="true" />
          <p className="hero-reveal mt-6 max-w-[430px] text-base sm:text-lg leading-relaxed text-muted">
            {profile.tagline}
          </p>
          <div className="hero-reveal mt-8 flex flex-wrap gap-3">
            <a href="#work" className="hero-primary inline-flex items-center gap-2 rounded-md px-5 py-3.5 text-sm font-medium transition">
              Explore my work <ArrowUpRight size={17}/>
            </a>
            <a href="/resume.pdf" download className="inline-flex items-center gap-2 rounded-md border border-white/20 px-5 py-3.5 text-sm text-text-primary transition hover:bg-white/10">
              Download résumé <Download size={16}/>
            </a>
          </div>
          <div className="hero-reveal mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <span className="flex items-center gap-2 text-muted"><span className="h-1.5 w-1.5 rounded-full bg-[#bd9b72]"/> Open to software engineering opportunities</span>
            <button type="button" onClick={onOpenTerminal} className="inline-flex items-center gap-2 text-text-primary hover:text-[#e9cba3] transition-colors">
              <Terminal size={17}/> Interactive terminal
            </button>
          </div>
        </div>
      </div>
      <a href="#work" aria-label="Scroll to featured projects" className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 flex items-center gap-2 text-xs text-muted hover:text-white transition-colors">
        <ArrowDown size={15}/> Scroll to explore
      </a>
    </section>
  );
}
