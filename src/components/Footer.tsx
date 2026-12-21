import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { editorialReveal } from "./editorialMotion";
import { profile } from "../data";

const QUICK_LINKS = [
  { label: "Email", href: `mailto:${profile.email}` },
  { label: "Phone", href: `tel:${profile.phone.replace(/\s/g, "")}` },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "GitHub", href: profile.github },
];

export default function Footer() {
  return (
    <footer className="border-t border-stroke">
      <div className="editorial-container">
        <motion.div {...editorialReveal} className="py-16 md:py-20 grid md:grid-cols-[1fr_auto] gap-8 items-end">
          <div>
            <p className="editorial-label">Let's talk</p>
            <h2 className="editorial-heading">Got a project <em>in mind?</em></h2>
          </div>
          <a href={`mailto:${profile.email}`} className="editorial-link break-all border-b border-white/30 pb-2">
            {profile.email} <ArrowUpRight size={18} className="shrink-0"/>
          </a>
        </motion.div>
        <div className="editorial-rule py-6 flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between">
          <div className="flex items-center gap-5 flex-wrap">
            {QUICK_LINKS.map((link) => (
              <a key={link.label} href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="text-sm text-muted hover:text-text-primary transition-colors">
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2 text-sm text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-green-400"/> Available for projects
          </div>
        </div>
      </div>
    </footer>
  );
}
