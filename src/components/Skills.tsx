import { motion } from "framer-motion";
import { skillGroups } from "../data";

export default function Skills() {
  return (
    <section id="skills" className="editorial-section">
      <div className="editorial-container">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="mb-12 md:mb-16">
          <p className="editorial-label">Skills</p>
          <h2 className="editorial-heading">Tools &amp; <em>technologies</em></h2>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
          {skillGroups.map((group, index) => (
            <motion.div key={group.label} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: index * .06 }} className="editorial-rule pt-6">
              <h3 className="font-display text-3xl md:text-4xl text-text-primary">{group.label}</h3>
              <ul className="flex flex-wrap gap-x-4 gap-y-3 mt-5 pb-4 text-sm text-muted">
                {group.items.map((skill) => <li key={skill} className="inline-flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-[#77777d]" />{skill}</li>)}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
