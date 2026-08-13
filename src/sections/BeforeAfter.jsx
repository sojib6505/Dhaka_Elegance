import { useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";

const BEFORE_IMG =
  "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?q=80&w=1800&auto=format&fit=crop";
const AFTER_IMG =
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1800&auto=format&fit=crop";

export default function BeforeAfter() {
  const containerRef = useRef(null);
  const [pos, setPos] = useState(50);
  const dragging = useRef(false);

  const updateFromClientX = useCallback((clientX) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, pct)));
  }, []);

  const onPointerDown = (e) => {
    dragging.current = true;
    updateFromClientX(e.clientX);
  };
  const onPointerMove = (e) => {
    if (!dragging.current) return;
    updateFromClientX(e.clientX);
  };
  const stopDrag = () => {
    dragging.current = false;
  };

  return (
    <section className="container-edge py-24 md:py-36">
      <SectionHeading
        eyebrow="Execution Capability"
        lines={["From ordinary to", "extraordinary."]}
        align="center"
        className="mb-14 mx-auto"
      />

      <div
        ref={containerRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={stopDrag}
        onPointerLeave={stopDrag}
        className="relative w-full aspect-[16/10] md:aspect-[16/8] max-w-5xl mx-auto overflow-hidden select-none cursor-ew-resize touch-none"
      >
        <img
          src={AFTER_IMG}
          alt="After — space redesigned by Dhaka Elegance"
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <img
            src={BEFORE_IMG}
            alt="Before — original space"
            className="w-full h-full object-cover"
            draggable={false}
          />
        </div>

        <div className="absolute top-5 left-5 text-xs tracking-widest2 uppercase bg-ink/70 text-parchment px-3 py-1.5">
          Before
        </div>
        <div className="absolute top-5 right-5 text-xs tracking-widest2 uppercase bg-brass text-ink px-3 py-1.5">
          After
        </div>

        <motion.div
          className="absolute top-0 bottom-0 w-px bg-parchment"
          style={{ left: `${pos}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-parchment shadow-lg flex items-center justify-center text-ink text-sm">
            ↔
          </div>
        </motion.div>
      </div>
    </section>
  );
}
