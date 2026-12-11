"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Info, Maximize2, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { Reveal } from "@/components/reveal";
import { galleryItems } from "@/data/gallery";
import { cn, shellClass } from "@/lib/utils";

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const isOpen = activeIndex !== null;
  const activeItem = activeIndex === null ? null : galleryItems[activeIndex];

  const openLightbox = (index: number, event: MouseEvent<HTMLButtonElement>) => {
    triggerRef.current = event.currentTarget;
    setActiveIndex(index);
  };

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showNext = useCallback(() => {
    setActiveIndex((index) =>
      index === null ? index : (index + 1) % galleryItems.length,
    );
  }, []);

  const showPrevious = useCallback(() => {
    setActiveIndex((index) =>
      index === null ? index : (index - 1 + galleryItems.length) % galleryItems.length,
    );
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowRight") showNext();
      if (event.key === "ArrowLeft") showPrevious();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeLightbox, showNext, showPrevious]);

  useEffect(() => {
    if (!isOpen) {
      if (triggerRef.current) {
        triggerRef.current.focus();
        triggerRef.current = null;
      }
      return;
    }
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 60);
    return () => window.clearTimeout(focusTimer);
  }, [isOpen]);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative overflow-hidden bg-white py-24 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="blueprint-grid-dark pointer-events-none absolute inset-0 opacity-50"
      />
      <div className={cn(shellClass, "relative")}>
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-deep">
              Gallery
            </p>
            <h2
              id="gallery-heading"
              className="mt-3 font-heading text-4xl font-bold uppercase leading-[0.92] tracking-tight text-charcoal sm:text-5xl lg:text-6xl"
            >
              Profiles, finishes <span className="text-orange">&amp; details.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-charcoal/65 sm:text-base lg:text-right">
            A visual reference of metal roofing profiles, tile-span finishes, steel
            structures, and roofing accessories. Click any image to view it larger.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-8">
          <p className="flex items-start gap-2 rounded-2xl border border-charcoal/10 bg-mist px-4 py-3 text-xs leading-relaxed text-charcoal/55">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Gallery images are illustrative references from free-license sources — not
            actual Jacob&apos;s Roofing customer projects. Genuine business and project
            photos will be added when supplied.
          </p>
        </Reveal>

        <div className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {galleryItems.map((item, index) => (
            <Reveal
              key={item.id}
              delay={(index % 3) * 0.06}
              className="mb-5 break-inside-avoid"
            >
              <button
                type="button"
                onClick={(event) => openLightbox(index, event)}
                aria-label={`Open image: ${item.title} (illustrative reference)`}
                aria-haspopup="dialog"
                className="group relative block w-full overflow-hidden rounded-3xl bg-mist text-left shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-card-hover"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/10 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100"
                />
                <span className="absolute left-4 top-4 rounded-full bg-charcoal/75 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                  Reference
                </span>
                <span className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-charcoal opacity-0 transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="absolute inset-x-4 bottom-4 block sm:translate-y-1.5 sm:transition-transform sm:duration-300 sm:group-hover:translate-y-0">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-orange">
                    {item.category}
                  </span>
                  <span className="mt-1 block font-heading text-xl font-bold uppercase leading-none text-white">
                    {item.title}
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {isOpen && activeItem && activeIndex !== null ? (
          <motion.div
            key="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Gallery image viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[90] flex flex-col bg-charcoal/95 backdrop-blur-md"
          >
            <div className="relative flex items-center justify-between px-5 py-5 sm:px-8">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-white/60">
                <span className="text-orange">
                  {String(activeIndex + 1).padStart(2, "0")}
                </span>{" "}
                / {String(galleryItems.length).padStart(2, "0")}
              </p>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery viewer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-orange hover:bg-orange hover:text-charcoal"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div
              className="relative flex flex-1 items-center justify-center px-14 pb-5 sm:px-20"
              onClick={closeLightbox}
            >
              <button
                type="button"
                aria-label="Previous image"
                onClick={(event) => {
                  event.stopPropagation();
                  showPrevious();
                }}
                className="absolute left-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-charcoal/60 text-white transition hover:border-orange hover:bg-orange hover:text-charcoal sm:left-6"
              >
                <ArrowLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <AnimatePresence mode="wait">
                <motion.figure
                  key={activeItem.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="flex max-h-full flex-col items-center"
                  onClick={(event) => event.stopPropagation()}
                >
                  <Image
                    src={activeItem.src}
                    alt={activeItem.alt}
                    width={activeItem.width}
                    height={activeItem.height}
                    sizes="(min-width: 1024px) 80vw, 92vw"
                    className="max-h-[64svh] w-auto max-w-full rounded-2xl object-contain shadow-2xl sm:max-h-[70svh]"
                  />
                  <figcaption className="mt-4 max-w-2xl text-center">
                    <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-orange">
                      {activeItem.category}
                    </span>
                    <p className="mt-1 font-heading text-xl font-bold uppercase tracking-wide text-white sm:text-2xl">
                      {activeItem.title}
                    </p>
                    <p className="mt-1 text-xs text-white/50">
                      Illustrative reference photo — not an actual customer project.
                    </p>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>

              <button
                type="button"
                aria-label="Next image"
                onClick={(event) => {
                  event.stopPropagation();
                  showNext();
                }}
                className="absolute right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-charcoal/60 text-white transition hover:border-orange hover:bg-orange hover:text-charcoal sm:right-6"
              >
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
