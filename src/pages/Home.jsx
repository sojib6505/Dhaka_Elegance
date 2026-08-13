import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Hero from "../sections/Hero";
import BrandIntro from "../sections/BrandIntro";
import Process from "../sections/Process";
import Services from "../sections/Services";
import FeaturedProjects from "../sections/FeaturedProjects";
import BeforeAfter from "../sections/BeforeAfter";
import FeaturedProducts from "../sections/FeaturedProducts";
import CustomFurniture from "../sections/CustomFurniture";
import Craftsmanship from "../sections/Craftsmanship";
import Testimonials from "../sections/Testimonials";
import Journal from "../sections/Journal";
import FinalCTA from "../sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <BrandIntro />
        <Process />
        <Services />
        <FeaturedProjects />
        <BeforeAfter />
        <FeaturedProducts />
        <CustomFurniture />
        <Craftsmanship />
        <Testimonials />
        <Journal />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
