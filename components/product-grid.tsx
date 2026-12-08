"use client";

import { AnimatePresence, motion } from "motion/react";
import { Info } from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { ProductCard } from "@/components/product-card";
import { ProductModal } from "@/components/product-modal";
import { Reveal } from "@/components/reveal";
import {
  categoryLabels,
  getProductsByCategory,
  productCategories,
  products,
  type Product,
  type ProductCategory,
} from "@/data/products";
import { cn, shellClass } from "@/lib/utils";

export function ProductGrid() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>("all");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts = useMemo(
    () => getProductsByCategory(activeCategory),
    [activeCategory],
  );
  const closeModal = useCallback(() => setSelectedProduct(null), []);

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="relative overflow-hidden bg-mist py-24 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="blueprint-grid-dark pointer-events-none absolute inset-0 opacity-60"
      />
      <div className={cn(shellClass, "relative")}>
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-deep">
              Our Products
            </p>
            <h2
              id="products-heading"
              className="mt-3 font-heading text-4xl font-bold uppercase leading-[0.92] tracking-tight text-charcoal sm:text-5xl lg:text-6xl"
            >
              Roofing &amp; metal products{" "}
              <span className="text-orange">built for your project.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-charcoal/65 sm:text-base lg:text-right">
            From long-span roofing sheets to steel decking and finishing accessories,
            Jacob&apos;s Roofing supplies and customizes products for residential and
            commercial projects. Select a category to explore the catalog.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-9 flex flex-col gap-4">
          <div
            role="group"
            aria-label="Filter products by category"
            className="flex flex-wrap items-center gap-2.5"
          >
            {productCategories.map((category) => {
              const active = category === activeCategory;
              const count =
                category === "all"
                  ? products.length
                  : getProductsByCategory(category).length;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={active}
                  className={cn(
                    "relative inline-flex items-center gap-2 overflow-hidden rounded-full px-5 py-2.5 text-sm font-bold transition-colors duration-200",
                    active
                      ? "text-charcoal"
                      : "border border-charcoal/10 bg-white/70 text-charcoal/65 hover:border-orange/50 hover:text-charcoal",
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="active-product-filter"
                      className="absolute inset-0 rounded-full bg-orange"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  <span className="relative z-10">{categoryLabels[category]}</span>
                  <span
                    className={cn(
                      "relative z-10 rounded-full px-1.5 py-0.5 text-[10px] font-bold",
                      active
                        ? "bg-charcoal/15 text-charcoal"
                        : "bg-charcoal/5 text-charcoal/50",
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="flex items-start gap-2 text-xs leading-relaxed text-charcoal/50">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Product photos are illustrative references until actual Jacob&apos;s Roofing
            photos are supplied. Actual profiles, colors, and finishes may vary.
          </p>
        </Reveal>

        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.slug}
                product={product}
                onViewDetails={setSelectedProduct}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProductModal product={selectedProduct} onClose={closeModal} />
    </section>
  );
}
