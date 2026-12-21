import { motion } from "framer-motion";
import { education, experiences } from "../data";

export default function Experience() {
  return (
    <section id="experience" className="editorial-section">
      <div className="editorial-container">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="mb-12 md:mb-16">
          <p className="editorial-label">Experience</p>
          <h2 className="editorial-heading">Experience &amp; <em>education</em></h2>
        </motion.div>

        {experiences.map((experience, index) => (
          <motion.article key={experience.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: index * .08 }} className="editorial-rule py-9 md:py-12 grid md:grid-cols-[.8fr_1.4fr] gap-6 md:gap-12 lg:gap-20">
            <div>
              <p className="text-xs text-muted mb-4">{experience.period}</p>
              <h3 className="font-display text-4xl leading-none text-text-primary">{experience.title}</h3>
              <p className="text-text-primary mt-4">{experience.org}</p>
              <p className="text-sm text-muted mt-1">{experience.location}</p>
            </div>
            <div>
              <p className="text-sm md:text-base text-muted leading-relaxed">{experience.description}</p>
              <ul className="mt-6 space-y-3">
                {experience.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm md:text-base text-muted leading-relaxed">
                    <span className="w-4 h-px bg-[#797980] shrink-0 mt-3" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs leading-relaxed text-muted mt-6">{experience.stack.join(" · ")}</p>
            </div>
          </motion.article>
        ))}
        <motion.article initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .6 }} className="editorial-rule py-9 md:py-12 grid md:grid-cols-[.8fr_1.4fr] gap-5 md:gap-12 lg:gap-20 border-b border-stroke">
          <div>
            <p className="text-xs text-muted mb-4">{education.period}</p>
            <h3 className="font-display text-4xl leading-none text-text-primary">Education</h3>
          </div>
          <div>
            <p className="text-xl md:text-2xl font-medium text-text-primary">{education.degree}</p>
            <p className="mt-3 text-muted">{education.institution} · {education.location}</p>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
