import { useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { journeySteps } from "../data/process";

const EASE = [0.22, 1, 0.36, 1];

/**
 * Signature section: a sticky, scroll-driven walkthrough of the six-stage
 * interior journey. Scroll progress inside the tall wrapper maps to the
 * active step — image, copy, and the brass progress rail all update together.
 */
export default function Process() {
  const wrapperRef = useRef(null);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(
      journeySteps.length - 1,
      Math.floor(v * journeySteps.length)
    );
    setActive(idx);
  });

  const step = journeySteps[active];

  return (
    <section ref={wrapperRef} className="relative bg-ink" style={{ height: `${journeySteps.length * 70}vh` }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <AnimatePresence mode="sync">
          <motion.div
            key={step.id}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: EASE }}
            className="absolute inset-0"
          >
            <img src={step.image} alt={step.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-ink/55" />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 h-full container-edge flex flex-col justify-between py-20 md:py-24">
          <div className="flex items-start justify-between">
            <span className="eyebrow text-parchment/60">From Vision to Reality</span>
            <span className="text-parchment/50 text-sm">
              {String(active + 1).padStart(2, "0")} / {String(journeySteps.length).padStart(2, "0")}
            </span>
          </div>

          <div className="max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.6, ease: EASE }}
              >
                <span className="text-brass font-display text-2xl md:text-3xl">{step.number}</span>
                <h3 className="font-display text-parchment text-4xl md:text-6xl mt-2 mb-5">
                  {step.title}
                </h3>
                <p className="text-parchment/70 text-base md:text-lg max-w-lg">{step.description}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-2 md:gap-3">
            {journeySteps.map((s, i) => (
              <div key={s.id} className="flex-1 h-px bg-parchment/20 relative overflow-hidden">
                <motion.div
                  className="absolute inset-y-0 left-0 bg-brass"
                  initial={false}
                  animate={{ width: i < active ? "100%" : i === active ? "100%" : "0%" }}
                  transition={{ duration: i === active ? 0.5 : 0.3, ease: EASE }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
