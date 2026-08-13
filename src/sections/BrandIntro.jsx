import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import ImageReveal from "../components/ImageReveal";

export default function BrandIntro() {
  return (
    <section id="about" className="container-edge py-24 md:py-36">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
        <div className="lg:col-span-7 lg:pr-10">
          <SectionHeading
            eyebrow="Who We Are"
            lines={["We don't just design", "spaces. We create", "experiences around", "the way you live."]}
          />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 text-taupe text-base md:text-lg leading-relaxed max-w-lg"
          >
            Dhaka Elegance is a full-service interior design studio based in Dhaka,
            working across residential and commercial spaces throughout Bangladesh.
            We handle every stage in-house — consultation, space planning, 3D
            visualization, material sourcing, custom furniture, and final execution —
            so nothing is lost in translation between the idea and the room you
            actually live in.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-14 grid grid-cols-3 gap-6 max-w-lg border-t border-taupe/20 pt-8"
          >
            {[
              ["120+", "Spaces delivered"],
              ["9", "Years in practice"],
              ["100%", "In-house execution"],
            ].map(([stat, label]) => (
              <div key={label}>
                <p className="font-display text-3xl md:text-4xl text-ink">{stat}</p>
                <p className="text-xs text-taupe mt-1 leading-snug">{label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-6 lg:mt-16">
          <ImageReveal
            src="https://images.unsplash.com/photo-1615529182904-14819c35db37?q=80&w=1400&auto=format&fit=crop"
            alt="Detail of natural wood furniture crafted by Dhaka Elegance"
            className="aspect-[4/5] w-4/5 ml-auto"
          />
          <ImageReveal
            src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1400&auto=format&fit=crop"
            alt="Minimal living room styled by Dhaka Elegance"
            className="aspect-[5/4] w-3/5"
            delay={0.15}
          />
        </div>
      </div>
    </section>
  );
}
