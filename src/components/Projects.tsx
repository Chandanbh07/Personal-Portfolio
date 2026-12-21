import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { projects, type Project } from "../data";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.06, ease: [0.25, 0.1, 0.25, 1] as const },
  }),
};

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      {project.liveDemo && (
        <a href={project.liveDemo} target="_blank" rel="noreferrer" className="editorial-link">
          Live demo <ArrowUpRight size={16} />
        </a>
      )}
      <a href={project.github} target="_blank" rel="noreferrer" className="editorial-link text-muted">
        <Github size={15} /> GitHub
      </a>
    </div>
  );
}

function FeaturedProject({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article custom={index} initial="hidden" whileInView="show" variants={fadeUp} viewport={{ once: true }} className="flex flex-col min-w-0">
      <a href={project.liveDemo ?? project.github} target="_blank" rel="noreferrer" className="project-image block overflow-hidden aspect-video" aria-label={`Explore ${project.title}`}>
        <img src={project.image} alt={`${project.title} interface`} loading="lazy" className="w-full h-full object-contain" />
      </a>
      <div className="pt-6 pb-8 flex flex-col flex-1">
        <p className="text-[11px] tracking-[0.12em] uppercase text-muted mb-3">{project.category}</p>
        <h3 className="font-display text-4xl sm:text-5xl leading-none text-text-primary">{project.title}</h3>
        <p className="text-sm md:text-base text-muted leading-relaxed mt-4">{project.description}</p>
        <p className="text-xs leading-relaxed text-muted mt-5 mb-6">{project.stack.join(" · ")}</p>
        <div className="mt-auto">
          <ProjectLinks project={project} />
        </div>
      </div>
    </motion.article>
  );
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article custom={index} initial="hidden" whileInView="show" variants={fadeUp} viewport={{ once: true }} className="editorial-rule py-7 md:py-9 grid md:grid-cols-[.85fr_1.35fr_auto] gap-4 md:gap-10 items-start">
      <div>
        <p className="text-[11px] tracking-[0.12em] uppercase text-muted mb-3">{project.category}</p>
        <h3 className="font-display text-3xl sm:text-4xl leading-tight text-text-primary">{project.title}</h3>
      </div>
      <div>
        <p className="text-sm md:text-base text-muted leading-relaxed">{project.description}</p>
        <p className="text-xs leading-relaxed text-muted mt-3">{project.stack.join(" · ")}</p>
      </div>
      <ProjectLinks project={project} />
    </motion.article>
  );
}

export default function Projects() {
  const featuredProjects = projects.filter((project) => project.image);
  const otherProjects = projects.filter((project) => !project.image);

  return (
    <section id="work" className="editorial-section">
      <div className="editorial-container">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} custom={0} className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-5">
          <div>
            <p className="editorial-label">Selected work</p>
            <h2 className="editorial-heading">Featured <em>projects</em></h2>
          </div>
          <p className="max-w-sm text-sm md:text-base text-muted leading-relaxed">A selection of things I've built, from machine learning experiments to full-stack products.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10">
          {featuredProjects.map((project, index) => <FeaturedProject key={project.title} project={project} index={index} />)}
        </div>

        {otherProjects.length > 0 && (
          <div className="mt-8 md:mt-12 border-b border-stroke">
            <h3 className="font-display text-3xl sm:text-4xl mb-6 text-text-primary">More projects</h3>
            {otherProjects.map((project, index) => <ProjectRow key={project.title} project={project} index={index} />)}
          </div>
        )}
      </div>
    </section>
  );
}
