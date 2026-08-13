import { useState, useEffect } from "react";
import SectionHeading from "../components/SectionHeading";
import Testimonial from "../components/Testimonial";
import { testimonials } from "../data/testimonials";

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="container-edge py-24 md:py-36">
      <SectionHeading eyebrow="Client Voices" lines={["What clients", "say."]} className="mb-14" />

      <Testimonial testimonial={testimonials[index]} />

      <div className="flex gap-2 mt-10">
        {testimonials.map((t, i) => (
          <button
            key={t.id}
            type="button"
            aria-label={`Show testimonial ${i + 1}`}
            onClick={() => setIndex(i)}
            className="h-px w-10 relative bg-taupe/25"
          >
            <span
              className="absolute inset-y-0 left-0 bg-ink transition-all duration-500"
              style={{ width: i === index ? "100%" : "0%" }}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
