import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";

const TEXTURES = [
  {
    label: "Natural Wood",
    image: "https://images.unsplash.com/photo-1509644851169-2acc08aa25b5?q=80&w=1000&auto=format&fit=crop",
  },
  {
    label: "Marble",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1000&auto=format&fit=crop",
  },
  {
    label: "Woven Fabric",
    image: "https://images.unsplash.com/photo-1615529182904-14819c35db37?q=80&w=1000&auto=format&fit=crop",
  },
  {
    label: "Brushed Metal",
    image: "https://images.unsplash.com/photo-1616627561950-9f746e330187?q=80&w=1000&auto=format&fit=crop",
  },
  {
    label: "Joinery Detail",
    image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=1000&auto=format&fit=crop",
  },
];

export default function Craftsmanship() {
  return (
    <section className="py-24 md:py-36 bg-parchment overflow-hidden">
      <div className="container-edge mb-14">
        <SectionHeading eyebrow="Material &amp; Craftsmanship" lines={["Details make", "the space."]} />
      </div>

      <motion.div
        className="flex gap-4 md:gap-6 px-6 md:px-12 lg:px-20"
        initial={{ x: 0 }}
        whileInView={{ x: -60 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {TEXTURES.map((t) => (
          <div key={t.label} className="flex-shrink-0 w-[62vw] sm:w-[34vw] lg:w-[19vw]">
            <div className="aspect-[3/4] overflow-hidden">
              <img src={t.image} alt={t.label} loading="lazy" className="w-full h-full object-cover" />
            </div>
            <p className="mt-4 text-sm text-taupe tracking-wide">{t.label}</p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
