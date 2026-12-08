"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { categoryLabels, type Product } from "@/data/products";
import { requestQuoteForProduct } from "@/lib/utils";

type ProductCardProps = {
  product: Product;
  onViewDetails: (product: Product) => void;
};

export function ProductCard({ product, onViewDetails }: ProductCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-charcoal/[0.06] bg-white shadow-card transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-card-hover"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-mist">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-charcoal/55 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
        />
        <span className="absolute left-4 top-4 rounded-full bg-charcoal/85 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
          {categoryLabels[product.category]}
        </span>
        <span className="absolute bottom-3 left-4 rounded-full bg-white/85 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-charcoal/70 backdrop-blur-sm">
          Reference photo
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="font-heading text-[1.7rem] font-bold leading-[1.02] text-charcoal">
          {product.name}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-charcoal/65">
          {product.shortDescription}
        </p>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-charcoal/10 pt-5">
          <button
            type="button"
            onClick={() => onViewDetails(product)}
            aria-label={`View details for ${product.name}`}
            className="group/btn inline-flex items-center gap-1.5 text-sm font-bold text-charcoal transition-colors hover:text-orange-deep"
          >
            View Details
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
          <a
            href="#quote"
            aria-label={`Request a quote for ${product.name}`}
            onClick={(event) => {
              event.preventDefault();
              requestQuoteForProduct(product.slug);
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-charcoal px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider text-white transition-colors duration-200 hover:bg-orange hover:text-charcoal"
          >
            Request a Quote
          </a>
        </div>
      </div>
    </motion.article>
  );
}
