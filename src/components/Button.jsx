import { motion } from "framer-motion";

/**
 * Shared CTA button with a brass fill sweep on hover.
 * variant: "dark" (ink bg) | "light" (parchment bg) | "outline" (transparent)
 */
export default function Button({
  children,
  variant = "dark",
  as = "button",
  href,
  onClick,
  className = "",
  arrow = true,
}) {
  const base =
    "group relative inline-flex items-center gap-3 px-7 py-3.5 text-sm tracking-wide font-medium overflow-hidden";

  const variants = {
    dark: "bg-ink text-parchment group-hover:text-ink",
    light: "bg-parchment text-ink border border-ink/15",
    outline: "bg-transparent text-ink border border-ink/30",
  };

  const textHover =
    variant === "dark" ? "group-hover:text-ink" : "";

  const Comp = as === "a" ? "a" : "button";

  return (
    <Comp
      href={as === "a" ? href : undefined}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${className}`}
    >
      <span className={`relative z-10 transition-colors duration-500 ease-elegant ${textHover}`}>
        {children}
      </span>
      {arrow && (
        <motion.span
          className={`relative z-10 inline-block transition-colors duration-500 ease-elegant ${textHover}`}
          whileHover={{ x: 4 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          →
        </motion.span>
      )}
      <span className="absolute inset-0 bg-brass origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-elegant" />
    </Comp>
  );
}
