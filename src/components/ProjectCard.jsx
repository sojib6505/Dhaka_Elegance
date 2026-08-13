import { motion } from "framer-motion";

/**
 * Large-format project card used in the Featured Projects horizontal rail.
 */
export default function ProjectCard({ project, className = "" }) {
  return (
    <motion.div
      className={`group relative flex-shrink-0 overflow-hidden ${className}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative h-full w-full overflow-hidden">
        <img
          src={project.image}
          alt={project.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-[1200ms] ease-elegant group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />
      </div>
      <div className="absolute inset-x-0 bottom-0 p-7 md:p-9 text-parchment">
        <p className="text-xs tracking-widest2 uppercase text-parchment/70 mb-2">
          {project.category} — {project.year}
        </p>
        <div className="flex items-end justify-between gap-4">
          <div>
            <h3 className="font-display text-2xl md:text-3xl leading-tight">{project.name}</h3>
            <p className="text-sm text-parchment/70 mt-1">{project.location}</p>
          </div>
          <span className="flex-shrink-0 w-11 h-11 rounded-full border border-parchment/40 flex items-center justify-center text-lg opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 ease-elegant">
            →
          </span>
        </div>
      </div>
    </motion.div>
  );
}
