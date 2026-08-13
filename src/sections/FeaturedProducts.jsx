import SectionHeading from "../components/SectionHeading";
import ProductCard from "../components/ProductCard";
import Button from "../components/Button";
import { products } from "../data/products";

export default function FeaturedProducts() {
  return (
    <section id="shop" className="container-edge py-24 md:py-36">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-6">
        <SectionHeading eyebrow="Furniture &amp; Decor" lines={["Objects that complete", "a space."]} />
        <Button as="a" href="#shop" variant="outline">
          View All Products
        </Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-12 md:gap-x-8 md:gap-y-16">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
