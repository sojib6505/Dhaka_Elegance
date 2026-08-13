import { motion } from "framer-motion";
import Button from "../components/Button";

export default function FinalCTA() {
  return (
    <section className="relative bg-ink text-parchment py-32 md:py-44 overflow-hidden">
      <motion.div
        initial={{ opacity: 0.15 }}
        whileInView={{ opacity: 0.3 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0"
      >
        <img
          src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=2000&auto=format&fit=crop"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/95 to-ink/70" />

      <div className="relative container-edge text-center flex flex-col items-center">
        <span className="eyebrow text-parchment/50 mb-8">Let's Begin</span>
        <h2 className="font-display text-5xl md:text-7xl leading-[1.05] mb-8 max-w-3xl">
          Ready to transform
          <br />
          your space?
        </h2>
        <p className="text-parchment/65 text-base md:text-lg max-w-md mb-12">
          Let's turn your vision into a space you'll love to live in.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button as="a" href="#contact" variant="light">
            Book a Consultation
          </Button>
          <Button as="a" href="#projects" variant="outline" className="!text-parchment !border-parchment/35">
            Explore Our Projects
          </Button>
        </div>
      </div>
    </section>
  );
}
