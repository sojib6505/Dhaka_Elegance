import { motion } from "framer-motion";
import Button from "../components/Button";

const EASE = [0.22, 1, 0.36, 1];

export default function Hero() {
  return (
    <section id="home" className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-ink">
      <motion.div
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.2, ease: EASE }}
        className="absolute inset-0"
      >
        <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2400&auto=format&fit=crop"
          alt="A warm, minimal living room designed by Dhaka Elegance"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/50" />
        <div className="absolute inset-0 bg-ink/20" />
      </motion.div>

      <div className="relative z-10 h-full container-edge flex flex-col justify-end pb-16 md:pb-20">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.7, ease: EASE }}
          className="eyebrow text-parchment/70 mb-6"
        >
          Interior Design &amp; Complete Interior Solutions — Dhaka
        </motion.span>

        <h1 className="font-display text-parchment text-[13vw] leading-[0.95] md:text-[7.5vw] lg:text-[6.2vw] mb-8 md:mb-10">
          {["Spaces That", "Feel Like You."].map((line, i) => (
            <span key={i} className="block overflow-hidden">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.4 + i * 0.12, duration: 1, ease: EASE }}
                className="block"
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8, ease: EASE }}
          className="text-parchment/75 text-base md:text-lg max-w-md mb-10"
        >
          Complete interior solutions — from consultation and design to execution.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8, ease: EASE }}
          className="flex flex-wrap items-center gap-4"
        >
          <Button as="a" href="#contact" variant="light">
            Start Your Project
          </Button>
          <Button as="a" href="#projects" variant="outline" className="!text-parchment !border-parchment/35">
            Explore Our Work
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute right-6 md:right-12 bottom-16 md:bottom-20 hidden sm:flex flex-col items-center gap-3"
      >
        <span className="text-parchment/60 text-xs tracking-widest2 uppercase [writing-mode:vertical-rl]">
          Scroll
        </span>
        <span className="w-px h-14 bg-parchment/30 relative overflow-hidden">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-brass"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
    </section>
  );
}
