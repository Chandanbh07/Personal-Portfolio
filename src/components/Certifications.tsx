import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { certifications, publication } from "../data";

export default function Certifications() {
  return (
    <section id="certifications" className="editorial-section">
      <div className="editorial-container">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="mb-12 md:mb-16">
          <p className="editorial-label">Certifications</p>
          <h2 className="editorial-heading">Credentials &amp; <em>research</em></h2>
        </motion.div>

        <div className="border-b border-stroke">
          {certifications.map((cert, index) => (
            <motion.a href={cert.href} target="_blank" rel="noreferrer" key={cert.title} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: index * .06 }} className="group editorial-rule flex justify-between items-center gap-4 py-6 md:py-8 transition-colors hover:text-[#a4b6ef]">
              <div className="min-w-0">
                <h3 className="font-display text-2xl sm:text-3xl text-text-primary">{cert.title}</h3>
                <p className="text-sm text-muted mt-2">{cert.issuer}</p>
              </div>
              <ArrowUpRight size={21} className="shrink-0 text-muted group-hover:text-text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </motion.a>
          ))}
        </div>

        <motion.a href={publication.href} target="_blank" rel="noreferrer" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .7 }} className="group mt-12 editorial-rule grid md:grid-cols-[.55fr_1.45fr] gap-4 md:gap-12 py-8 border-b border-stroke">
          <p className="text-xs tracking-[.14em] uppercase text-muted">Published paper</p>
          <div>
            <h3 className="font-display text-3xl md:text-4xl text-text-primary leading-tight">{publication.title}</h3>
            <p className="text-sm text-muted mt-4 mb-5">{publication.venue}</p>
            <span className="editorial-link">Read paper <ArrowUpRight size={16}/></span>
          </div>
        </motion.a>
      </div>
    </section>
  );
}
