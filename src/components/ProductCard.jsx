import { useState } from "react";
import { motion } from "framer-motion";

/**
 * Product card for the Furniture & Decor grid.
 * Wishlist state is local-only for now; will connect to future cart/wishlist API.
 */
export default function ProductCard({ product }) {
  const [wished, setWished] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-taupe/10">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-elegant group-hover:scale-[1.06]"
        />
        <button
          type="button"
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          onClick={() => setWished((w) => !w)}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-parchment/90 backdrop-blur flex items-center justify-center text-sm transition-colors"
        >
          <span className={wished ? "text-brass" : "text-ink/50"}>{wished ? "♥" : "♡"}</span>
        </button>
        <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-elegant">
          <button
            type="button"
            className="w-full bg-ink text-parchment text-xs tracking-widest2 uppercase py-3"
          >
            View Product
          </button>
        </div>
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs tracking-widest2 uppercase text-taupe mb-1">{product.category}</p>
          <h3 className="font-display text-xl text-ink">{product.name}</h3>
        </div>
        <p className="text-sm text-ink/70 whitespace-nowrap pt-1">
          ৳{product.price.toLocaleString("en-BD")}
        </p>
      </div>
    </motion.div>
  );
}
