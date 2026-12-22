import { Terminal } from "lucide-react";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Header({ onOpenTerminal }: { onOpenTerminal: () => void }) {
  const [atHero, setAtHero] = useState(true);
  useEffect(() => {
    const hero = document.getElementById("home");
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => setAtHero(entry.isIntersecting), { rootMargin: "-10% 0px -45% 0px" });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);
  return (
    <nav aria-label="Main navigation" className={`portfolio-nav portfolio-nav-travel fixed inset-x-0 top-0 z-50 flex justify-center px-2 pointer-events-none ${atHero ? "at-hero" : "past-hero"}`}>
      <div className="pointer-events-auto max-w-full flex items-center gap-0 min-[360px]:gap-0.5 sm:gap-2 rounded-full border border-stroke bg-white/95 backdrop-blur-lg p-1.5 sm:p-2 shadow-xl shadow-slate-900/10">
        <a href="#home" aria-label="Home" className="flex h-8 sm:h-10 shrink-0 items-center rounded-full px-2 sm:px-4 font-semibold tracking-tight text-[#375e4f]">
          Chandan
        </a>
        {NAV_LINKS.map((link) => (
          <a key={link.label} href={link.href} className="rounded-full px-1 min-[360px]:px-1 md:px-3 py-2 text-[10px] min-[360px]:text-[10px] sm:text-sm text-muted hover:bg-[#e8eee1] hover:text-text-primary transition-colors">
            {link.label}
          </a>
        ))}
        <button type="button" onClick={onOpenTerminal} className="flex items-center gap-1.5 rounded-full bg-[#e8eee1] px-2 sm:px-4 py-2 text-xs sm:text-sm text-text-primary hover:bg-[#dce7d6] transition-colors" aria-label="Open interactive terminal">
          <Terminal size={15} /> <span className="hidden sm:inline">Terminal</span>
        </button>
      </div>
    </nav>
  );
}
