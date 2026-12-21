import { motion } from "framer-motion";
import { Code2, Layout, Server, Database, Boxes, Wrench, type LucideIcon } from "lucide-react";
import { skillGroups } from "../data";

const skillIcons: Record<string, LucideIcon> = {
  Languages: Code2,
  Frontend: Layout,
  Backend: Server,
  Databases: Database,
  Blockchain: Boxes,
  Tools: Wrench,
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay: i * 0.06,
      ease: [0.25, 0.1, 0.25, 1] as const,
    },
  }),
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-bg py-14 md:py-20 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          custom={0}
          className="mb-12 md:mb-14"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-emerald-300/60" />
            <span className="text-xs text-muted uppercase tracking-[0.3em]">
              Skills
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-body font-medium tracking-tight text-text-primary">
            Tools &{" "}
            <span className="font-display italic">
              technologies
            </span>
          </h2>
        </motion.div>

        {/* Skill Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">

          {skillGroups.map((group, i) => {
            const Icon = skillIcons[group.label];
            return (
              <motion.div
                key={group.label}
                custom={i}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-80px" }}
                variants={fadeUp}
                className="portfolio-card rounded-2xl p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="section-icon"><Icon size={20} /></span>
                  <h3 className="font-medium text-text-primary">{group.label}</h3>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-stroke bg-stroke/40 px-3 py-1.5 text-xs text-text-primary/90"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
