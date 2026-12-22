import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Code2, Database, Sparkles, Download } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "../data";

const roles = [
  { first: "Full Stack", second: "Developer", Icon: Code2 },
  { first: "Software", second: "Engineer", Icon: Database },
  { first: "AI & Web", second: "Builder", Icon: Sparkles },
];

export default function Hero({ onOpenTerminal }: { onOpenTerminal: () => void }) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => setIndex(value => (value + 1) % roles.length), 4400);
    return () => window.clearInterval(timer);
  }, [reduced]);
  const { first, second, Icon } = roles[index];
  return (
    <section id="home" className="hero-shell relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 pt-28 md:pt-36 pb-16 md:pb-24">
        <motion.div initial={reduced ? false : { opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }} className="grid md:grid-cols-[1fr_1fr] gap-8 items-end mb-14 md:mb-20">
          <div>
            <p className="flex items-center gap-2 text-sm text-muted mb-5"><span className="h-2 w-2 rounded-full bg-emerald-600" /> Available for opportunities</p>
            <h1 className="font-medium text-3xl md:text-4xl leading-tight tracking-tight">{profile.name}</h1>
            <p className="mt-3 text-sm text-muted">{profile.location}</p>
          </div>
          <div>
            <p className="text-xl md:text-2xl tracking-tight leading-relaxed text-text-primary">I build AI tools, developer platforms, and real-time web apps, taking projects from prototype to deployment.</p>
            <div className="flex flex-wrap gap-3 mt-6">
              <a href="#work" className="hero-primary rounded-full px-5 py-3 text-sm inline-flex items-center gap-2">Explore work <ArrowDown size={16}/></a>
              <a href="/resume.pdf" download className="border border-stroke rounded-full px-5 py-3 text-sm inline-flex items-center gap-2">Résumé <Download size={16}/></a>
            </div>
          </div>
        </motion.div>
        <div className="hero-title role-stage" aria-label="Full Stack Developer, Software Engineer, AI and Web Builder">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={index} aria-hidden="true" className="role-lines" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: .42, ease: [0.22, 1, 0.36, 1] }}>
              <span className="role-line"><span>{first.slice(0, 1)}<span className="role-letter">{first.slice(1, 2)}<span className="letter-icon letter-icon-first"><Icon /></span></span>{first.slice(2)}</span></span>
              <span className="role-line hero-title-accent"><span>{second.slice(0, 3)}<span className="role-letter">{second.slice(3, 4)}<span className="letter-icon letter-icon-second"><Sparkles /></span></span>{second.slice(4)}<span className="hero-period">.</span></span></span>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex justify-between items-center gap-4 border-t border-stroke mt-10 pt-5 text-sm text-muted">
          <a href="#work" className="flex items-center gap-2">Selected projects <ArrowDown size={15}/></a>
          <button onClick={onOpenTerminal} className="flex items-center gap-2 hover:text-text-primary">Interactive terminal <ArrowUpRight size={15}/></button>
        </div>
      </div>
    </section>
  );
}
