import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import ServiceItem from "../components/ServiceItem";
import { services } from "../data/services";

export default function Services() {
  const [active, setActive] = useState(null);
  const shown = services[active ?? 0];

  return (
    <section id="services" className="container-edge py-24 md:py-36">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
        <SectionHeading eyebrow="What We Do" lines={["Services, resolved", "end to end."]} />
        <p className="text-taupe text-sm max-w-xs md:text-right">
          Hover any service to preview the work behind it.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        <div className="lg:col-span-8" onMouseLeave={() => setActive(null)}>
          {services.map((service, i) => (
            <ServiceItem
              key={service.id}
              service={service}
              isActive={active === i}
              onEnter={() => setActive(i)}
              onLeave={() => {}}
            />
          ))}
        </div>

        <div className="lg:col-span-4 hidden lg:block">
          <div className="sticky top-32 aspect-[4/5] overflow-hidden bg-taupe/10">
            <AnimatePresence mode="wait">
              <motion.img
                key={shown.id}
                src={shown.image}
                alt={shown.title}
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
