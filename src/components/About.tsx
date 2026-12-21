import { motion } from "framer-motion";
import { about } from "../data";

export default function About() {
  const heading = about.heading.split(" ");
  const lastWord = heading.pop();
  return (
    <section id="about" className="editorial-section">
      <div className="editorial-container">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="grid lg:grid-cols-[1.1fr_.9fr] gap-12 lg:gap-24 items-start">
          <div>
            <p className="editorial-label">{about.eyebrow}</p>
            <h2 className="editorial-heading">
              {heading.join(" ")} <em>{lastWord}</em>
            </h2>
            <div className="mt-8 space-y-5 max-w-2xl">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-sm md:text-base text-muted leading-relaxed">{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-7 gap-y-8 lg:mt-10">
            {about.stats.map((stat, index) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: index * .07 }} className="editorial-rule pt-6">
                <span className="block font-display text-5xl md:text-7xl leading-none text-text-primary">{stat.value}</span>
                <span className="block text-xs sm:text-sm text-muted mt-3">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
