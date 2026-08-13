import { motion } from "framer-motion";
import Button from "../components/Button";

export default function CustomFurniture() {
  return (
    <section className="relative bg-ink text-parchment overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <motion.div
          initial={{ scale: 1.1, opacity: 0.6 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="h-[50vh] lg:h-auto"
        >
          <img
            src="https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=1800&auto=format&fit=crop"
            alt="Custom furniture piece crafted for a client's space"
            className="w-full h-full object-cover"
          />
        </motion.div>

        <div className="container-edge lg:px-16 py-20 lg:py-0 flex flex-col justify-center">
          <span className="eyebrow text-parchment/50 mb-6">Custom Furniture</span>
          <h2 className="font-display text-4xl md:text-6xl leading-[1.05] mb-8">
            Made for
            <br />
            your space.
          </h2>
          <p className="text-parchment/65 text-base md:text-lg max-w-md mb-10 leading-relaxed">
            Furniture designed around your space, your lifestyle, and your vision —
            fabricated in-house and fitted to the room it was drawn for.
          </p>
          <Button as="a" href="#contact" variant="light" className="w-fit">
            Create Something Custom
          </Button>
        </div>
      </div>
    </section>
  );
}
