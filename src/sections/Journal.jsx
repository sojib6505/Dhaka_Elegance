import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { blogs } from "../data/blogs";

export default function Journal() {
  return (
    <section id="journal" className="container-edge py-24 md:py-36">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-6">
        <SectionHeading eyebrow="Journal" lines={["Notes on", "living well."]} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
        {blogs.map((post, i) => (
          <motion.a
            key={post.id}
            href={`#/journal/${post.slug}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="group block"
          >
            <div className="aspect-[4/3] overflow-hidden mb-5">
              <img
                src={post.image}
                alt={post.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-elegant group-hover:scale-[1.06]"
              />
            </div>
            <p className="text-xs tracking-widest2 uppercase text-taupe mb-2">
              {post.category} · {post.date}
            </p>
            <h3 className="font-display text-2xl text-ink leading-snug mb-3">{post.title}</h3>
            <span className="text-sm text-ink/70 inline-flex items-center gap-2">
              Read Article
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </span>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
