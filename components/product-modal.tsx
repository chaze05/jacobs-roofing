"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { categoryLabels, type Product } from "@/data/products";
import { requestQuoteForProduct } from "@/lib/utils";

type ProductModalProps = {
  product: Product | null;
  onClose: () => void;
};

export function ProductModal({ product, onClose }: ProductModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!product) return;

    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 40);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(focusTimer);
      lastFocusedRef.current?.focus();
    };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product ? (
        <motion.div
          key="product-modal"
          className="fixed inset-0 z-[80] overflow-y-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div
            className="fixed inset-0 bg-charcoal/75 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />
          <div className="relative flex min-h-full items-center justify-center p-4 sm:p-6">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="product-modal-title"
              initial={{ opacity: 0, y: 26, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-2"
            >
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close product details"
                className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-charcoal/80 text-white backdrop-blur-sm transition hover:bg-orange hover:text-charcoal"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="relative aspect-[4/3] bg-mist md:aspect-auto md:min-h-[580px]">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-transparent md:bg-gradient-to-r"
                />
                <span className="absolute bottom-4 left-4 rounded-full bg-white/85 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-charcoal/70 backdrop-blur-sm">
                  Illustrative reference photo
                </span>
              </div>

              <div className="flex flex-col p-6 sm:p-8 lg:p-9">
                <span className="inline-flex w-fit items-center rounded-full bg-orange/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-orange-deep">
                  {categoryLabels[product.category]}
                </span>
                <h3
                  id="product-modal-title"
                  className="mt-4 font-heading text-3xl font-bold leading-[0.98] text-charcoal sm:text-4xl"
                >
                  {product.name}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-charcoal/70 sm:text-[15px]">
                  {product.description}
                </p>

                {product.highlights.length ? (
                  <ul className="mt-5 space-y-2.5">
                    {product.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm font-medium text-charcoal/80"
                      >
                        <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-orange/15">
                          <Check className="h-3 w-3 text-orange-deep" aria-hidden="true" />
                        </span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                ) : null}

                {product.specs?.length ? (
                  <dl className="mt-6 grid gap-2 rounded-2xl border border-charcoal/10 bg-mist p-4 sm:grid-cols-2">
                    {product.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className={
                          spec.value.length > 40 ? "sm:col-span-2" : undefined
                        }
                      >
                        <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-charcoal/45">
                          {spec.label}
                        </dt>
                        <dd className="mt-0.5 text-sm font-semibold text-charcoal">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                ) : null}

                {product.note ? (
                  <p className="mt-5 text-xs leading-relaxed text-charcoal/50">
                    {product.note}
                  </p>
                ) : null}

                <div className="mt-auto flex flex-col gap-3 pt-7 sm:flex-row sm:items-center">
                  <a
                    href="#quote"
                    onClick={(event) => {
                      event.preventDefault();
                      requestQuoteForProduct(product.slug);
                      onClose();
                    }}
                    className="group inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-orange px-6 py-3.5 text-sm font-bold text-charcoal transition hover:bg-orange-bright"
                  >
                    Request a Quote
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
