import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Code2, Database, GitBranch, Sparkles, Download } from "lucide-react";
import { profile } from "../data";

export default function Hero({ onOpenTerminal }: { onOpenTerminal: () => void }) {
  const reduced = useReducedMotion();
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
            <p className="text-xl md:text-2xl tracking-tight leading-relaxed text-text-primary">I build thoughtful web products, explore blockchain and AI, and turn ideas into software people can use.</p>
            <div className="flex flex-wrap gap-3 mt-6">
              <a href="#work" className="hero-primary rounded-full px-5 py-3 text-sm inline-flex items-center gap-2">Explore work <ArrowDown size={16}/></a>
              <a href="/resume.pdf" download className="border border-stroke rounded-full px-5 py-3 text-sm inline-flex items-center gap-2">Résumé <Download size={16}/></a>
            </div>
          </div>
        </motion.div>
        <motion.div initial={reduced ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .85, delay: .12 }} className="hero-title">
          <span className="hero-word"><motion.span initial={reduced ? false : { y: "110%" }} animate={{ y: 0 }} transition={{ duration: .9, ease: [0.22, 1, 0.36, 1] }}>Full Stack<span className="hero-inline-icon hero-code" aria-hidden="true"><Code2 /></span></motion.span></span><span className="hero-word hero-title-accent"><motion.span initial={reduced ? false : { y: "110%" }} animate={{ y: 0 }} transition={{ duration: .9, delay: .15, ease: [0.22, 1, 0.36, 1] }}>Developer<span className="hero-period">.<span className="hero-inline-icon hero-spark" aria-hidden="true"><Sparkles /></span></span></motion.span></span>
          <span className="hero-orbit hero-db" aria-hidden="true"><Database /></span><span className="hero-orbit hero-git" aria-hidden="true"><GitBranch /></span>
        </motion.div>
        <div className="flex justify-between items-center gap-4 border-t border-stroke mt-10 pt-5 text-sm text-muted">
          <a href="#work" className="flex items-center gap-2">Selected projects <ArrowDown size={15}/></a>
          <button onClick={onOpenTerminal} className="flex items-center gap-2 hover:text-text-primary">Interactive terminal <ArrowUpRight size={15}/></button>
        </div>
      </div>
    </section>
  );
}
