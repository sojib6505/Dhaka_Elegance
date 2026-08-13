import { motion, AnimatePresence } from "framer-motion";

/**
 * Displays a single large-format testimonial with crossfade between entries.
 */
export default function Testimonial({ testimonial }) {
  return (
    <div className="relative min-h-[220px] md:min-h-[180px]">
      <AnimatePresence mode="wait">
        <motion.div
          key={testimonial.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-display text-3xl md:text-5xl leading-[1.25] text-ink max-w-4xl">
            “{testimonial.quote}”
          </p>
          <div className="mt-8 flex items-center gap-3 text-sm">
            <span className="text-ink font-medium">{testimonial.name}</span>
            <span className="w-1 h-1 rounded-full bg-taupe" />
            <span className="text-taupe">{testimonial.project}</span>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
