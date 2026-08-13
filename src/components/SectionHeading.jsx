import { motion } from "framer-motion";

/**
 * Reusable editorial section heading: eyebrow label + multi-line display title.
 * `lines` renders the title across intentional line breaks (array of strings).
 */
export default function SectionHeading({
  eyebrow,
  lines = [],
  align = "left",
  light = false,
  className = "",
}) {
  const alignClass = align === "center" ? "items-center text-center" : "items-start text-left";
  const textColor = light ? "text-parchment" : "text-ink";
  const eyebrowColor = light ? "text-parchment/60" : "text-taupe";

  return (
    <div className={`flex flex-col ${alignClass} ${className}`}>
      {eyebrow && (
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className={`eyebrow mb-5 ${eyebrowColor}`}
        >
          {eyebrow}
        </motion.span>
      )}
      <h2 className={`${textColor} text-4xl md:text-5xl lg:text-6xl leading-[1.08]`}>
        {lines.map((line, i) => (
          <span key={i} className="block overflow-hidden">
            <motion.span
              initial={{ y: "100%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              {line}
            </motion.span>
          </span>
        ))}
      </h2>
    </div>
  );
}
