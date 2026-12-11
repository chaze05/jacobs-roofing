import { About } from "@/components/about";
import { FeaturedProduct } from "@/components/featured-product";
import { Gallery } from "@/components/gallery";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { ProductGrid } from "@/components/product-grid";
import { WhyChooseUs } from "@/components/why-choose-us";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <ProductGrid />
        <FeaturedProduct />
        <WhyChooseUs />
        <Gallery />
      </main>
    </>
  );
}
