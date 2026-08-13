import { motion } from "framer-motion";

/**
 * Single row in the interactive Services list.
 * On hover/active, reveals a floating preview image tracking the cursor (desktop),
 * and expands typography for emphasis.
 */
export default function ServiceItem({ service, isActive, onEnter, onLeave }) {
  return (
    <motion.div
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className="group relative border-b border-taupe/25 py-7 md:py-9 cursor-pointer"
    >
      <div className="flex items-center gap-6 md:gap-10">
        <span
          className={`text-sm font-medium transition-colors duration-300 ${
            isActive ? "text-brass" : "text-taupe"
          }`}
        >
          {service.number}
        </span>
        <motion.h3
          animate={{ x: isActive ? 16 : 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className={`font-display text-3xl md:text-5xl transition-colors duration-300 ${
            isActive ? "text-ink" : "text-ink/45"
          }`}
        >
          {service.title}
        </motion.h3>
        <motion.span
          animate={{ opacity: isActive ? 1 : 0, x: isActive ? 0 : -8 }}
          transition={{ duration: 0.35 }}
          className="hidden md:block text-taupe text-sm max-w-xs ml-auto mr-8"
        >
          {service.summary}
        </motion.span>
        <motion.span
          animate={{
            opacity: isActive ? 1 : 0,
            rotate: isActive ? 0 : -35,
          }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex-shrink-0 w-10 h-10 rounded-full border border-ink/20 items-center justify-center text-lg hidden md:flex"
        >
          →
        </motion.span>
      </div>
    </motion.div>
  );
}
