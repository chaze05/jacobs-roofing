import { About } from "@/components/about";
import { BackToTop } from "@/components/back-to-top";
import { Contact } from "@/components/contact";
import { FeaturedProduct } from "@/components/featured-product";
import { FloatingContact } from "@/components/floating-contact";
import { Footer } from "@/components/footer";
import { Gallery } from "@/components/gallery";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { ProductGrid } from "@/components/product-grid";
import { WhyChooseUs } from "@/components/why-choose-us";
import { getLocalBusinessJsonLd, serializeJsonLd } from "@/lib/schema";

export default function Home() {
  const jsonLd = serializeJsonLd(getLocalBusinessJsonLd());

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <ProductGrid />
        <FeaturedProduct />
        <WhyChooseUs />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <FloatingContact />
      <BackToTop />
    </>
  );
}
