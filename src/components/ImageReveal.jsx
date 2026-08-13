import { motion } from "framer-motion";

/**
 * Wraps an <img> with a scroll-triggered mask + scale reveal.
 * Use for any editorial image that should feel intentional on entry.
 */
export default function ImageReveal({ src, alt, className = "", imgClassName = "", delay = 0 }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <motion.div
        initial={{ scaleY: 1 }}
        whileInView={{ scaleY: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.9, delay, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-0 bg-parchment origin-top z-10"
      />
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        initial={{ scale: 1.18 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 1.4, delay, ease: [0.22, 1, 0.36, 1] }}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
