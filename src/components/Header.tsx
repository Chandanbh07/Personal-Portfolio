import { Terminal } from "lucide-react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { profile } from "../data";

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Header({ onOpenTerminal }: { onOpenTerminal: () => void }) {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 170, damping: 32, mass: 0.4 });
  const reducedMotion = useReducedMotion();
  return (
    <nav aria-label="Main navigation" className="site-header fixed inset-x-0 top-0 z-50 border-b border-white/10">
      <div className="mx-auto max-w-7xl flex items-center justify-between gap-0 sm:gap-2 md:gap-8 px-2 sm:px-8 lg:px-12 py-3 md:py-4">
        <a href="#home" aria-label="Home" className="flex items-center justify-center shrink-0 h-8 w-7 sm:h-9 sm:w-9 font-display italic text-2xl text-text-primary">
          {profile.initials}
        </a>
        <div className="flex items-center gap-0 sm:gap-1 md:gap-4">
          {NAV_LINKS.map((link) => (
            <a key={link.label} href={link.href} className="rounded-sm px-1 sm:px-1.5 md:px-3 py-2 text-[9.5px] min-[360px]:text-[11px] sm:text-sm text-muted hover:text-white transition-colors">
              {link.label}
            </a>
          ))}
        </div>
        <button type="button" onClick={onOpenTerminal} className="shrink-0 flex items-center gap-2 border border-white/15 px-2 sm:px-4 py-2 rounded-md text-xs sm:text-sm text-text-primary hover:bg-white/10 transition-colors" aria-label="Open interactive terminal">
          <Terminal size={15} /> <span className="hidden sm:inline">Terminal</span>
        </button>
      </div>
      {!reducedMotion && <motion.div className="site-scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />}
    </nav>
  );
}
