"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight, Info, Palette } from "lucide-react";
import { Reveal } from "@/components/reveal";
import {
  featuredTileSpan as tile,
  tileSpanColors,
} from "@/data/products";
import { cn, requestQuoteForProduct, shellClass } from "@/lib/utils";

const specs = [
  { label: "Thickness", value: tile.thickness },
  { label: "Length", value: tile.length },
  { label: "Overall width", value: tile.overallWidth },
  { label: "Effective width", value: tile.effectiveWidth },
];

export function FeaturedProduct() {
  return (
    <section
      id="tile-span"
      aria-labelledby="tile-span-heading"
      className="relative overflow-hidden bg-white py-24 sm:py-28 lg:py-32"
    >
      <div className={cn(shellClass, "relative")}>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-charcoal text-white shadow-card-hover">
            <div
              aria-hidden="true"
              className="blueprint-grid pointer-events-none absolute inset-0 opacity-35"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-orange/15 blur-3xl"
            />

            <div className="relative grid lg:grid-cols-2">
              <div className="relative min-h-[340px] lg:min-h-[680px]">
                <Image
                  src={tile.image}
                  alt={tile.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/10 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-charcoal"
                />
                <span className="absolute left-6 top-6 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-charcoal/70">
                  Illustrative tile-profile reference
                </span>
                <div className="absolute inset-x-6 bottom-7 lg:right-14">
                  <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-orange">
                    Tile Span Roofing
                  </p>
                  <p className="mt-1 font-heading text-3xl font-bold uppercase leading-none">
                    Tile-inspired metal roofing
                  </p>
                </div>
              </div>

              <div className="p-7 sm:p-10 lg:p-12">
                <Reveal>
                  <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange">
                    {tile.eyebrow}
                  </p>
                  <h2
                    id="tile-span-heading"
                    className="mt-4 font-heading text-4xl font-bold uppercase leading-[0.92] tracking-tight sm:text-5xl"
                  >
                    Classic Tile Appeal.{" "}
                    <span className="text-orange">Modern Metal Performance.</span>
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-white/65 sm:text-[15px]">
                    {tile.description}
                  </p>
                </Reveal>

                <Reveal delay={0.08} className="mt-7 grid grid-cols-1 gap-3 min-[430px]:grid-cols-2">
                  {specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                    >
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/45">
                        {spec.label}
                      </p>
                      <p className="mt-1.5 font-heading text-2xl font-bold leading-none text-white">
                        {spec.value}
                      </p>
                    </div>
                  ))}
                </Reveal>

                <Reveal delay={0.12} className="mt-7">
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-white/70">
                    <Palette className="h-4 w-4 text-orange" aria-hidden="true" />
                    {tile.colorCount} advertised colors
                  </p>
                  <ul className="mt-4 grid grid-cols-3 gap-x-3 gap-y-3 sm:grid-cols-5">
                    {tileSpanColors.map((color) => (
                      <li
                        key={color.name}
                        className="flex flex-col items-center gap-2 text-center"
                      >
                        <motion.span
                          role="img"
                          aria-label={`${color.name} color swatch`}
                          whileHover={{ y: -3, scale: 1.06 }}
                          transition={{ type: "spring", stiffness: 350, damping: 20 }}
                          className="h-10 w-10 rounded-full border border-white/25 shadow-inner ring-2 ring-white/10"
                          style={{ backgroundColor: color.hex }}
                        />
                        <span className="text-[10px] font-semibold leading-tight text-white/65">
                          {color.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-[11px] leading-relaxed text-white/40">
                    {tile.swatchNote}
                  </p>
                </Reveal>

                <Reveal delay={0.16} className="mt-7">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <a
                      href="#quote"
                      onClick={(event) => {
                        event.preventDefault();
                        requestQuoteForProduct(tile.slug);
                      }}
                      className="group inline-flex items-center justify-center gap-2 rounded-full bg-orange px-6 py-3.5 text-sm font-bold text-charcoal transition hover:bg-orange-bright"
                    >
                      Inquire About Tile Span
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                    <a
                      href="#products"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-bold text-white transition hover:border-orange hover:text-orange"
                    >
                      Back to All Products
                    </a>
                  </div>
                  <p className="mt-4 flex items-start gap-2 text-[11px] leading-relaxed text-white/45">
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {tile.notice}
                  </p>
                </Reveal>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
