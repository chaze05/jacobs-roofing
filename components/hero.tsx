"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "motion/react";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { useRef } from "react";
import { shellClass } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.15 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const lineReveal: Variants = {
  hidden: { opacity: 0, y: "105%" },
  show: { opacity: 1, y: "0%", transition: { duration: 0.85, ease: EASE } },
};

const highlights = [
  "Residential & commercial",
  "Customized roofing",
  "Local Orani support",
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const backgroundScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.13]);
  const blueprintY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-charcoal text-white"
    >
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 -z-20"
        style={reduceMotion ? undefined : { y: backgroundY, scale: backgroundScale }}
      >
        <Image
          src="/images/hero.jpg"
          alt="Modern luxury home exterior at dusk with warm architectural lighting (illustrative reference photo)"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(21,25,31,0.96)_0%,rgba(21,25,31,0.82)_38%,rgba(21,25,31,0.35)_78%,rgba(21,25,31,0.55)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(21,25,31,0.7)_0%,transparent_28%,transparent_68%,rgba(21,25,31,0.92)_100%)]"
      />

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        style={reduceMotion ? undefined : { y: blueprintY }}
      >
        <div className="blueprint-grid absolute inset-0 opacity-50 [mask-image:linear-gradient(to_right,transparent,black_25%,black_70%,transparent)]" />
        <div className="absolute inset-y-0 left-5 w-px bg-white/10 sm:left-8 lg:left-10" />
        <div className="absolute inset-y-0 right-5 hidden w-px bg-white/10 lg:block lg:right-10" />

        <div className="absolute right-[5.5rem] top-28 hidden items-center gap-3 lg:flex">
          <span className="h-px w-8 bg-white/25" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.32em] text-white/45">
            Orani · Bataan · PH
          </span>
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-orange" />
          </span>
        </div>

        <div className="absolute left-[2.25rem] top-1/2 hidden -translate-y-1/2 flex-col items-center gap-3 text-white/25 lg:flex">
          <span className="h-16 w-px bg-current" />
          <span className="h-1.5 w-1.5 rotate-45 border border-current" />
          <span className="h-16 w-px bg-current" />
        </div>

        <svg
          viewBox="0 0 380 150"
          fill="none"
          className="absolute bottom-10 right-10 hidden w-[22rem] text-white/25 xl:block"
        >
          <line x1="0" y1="136" x2="380" y2="136" stroke="currentColor" />
          <line x1="18" y1="128" x2="18" y2="144" stroke="currentColor" />
          <line x1="362" y1="128" x2="362" y2="144" stroke="currentColor" />
          <path
            d="M22 118 114 44l66 58 50-42 126 58"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path
            d="M52 118 114 66l54 47 42-34 98 39"
            stroke="#F28C28"
            strokeWidth="1.2"
            strokeDasharray="5 8"
            strokeLinejoin="round"
            opacity="0.85"
          />
          <circle cx="114" cy="44" r="3.5" fill="#F28C28" />
          <circle cx="230" cy="60" r="3.5" fill="#F28C28" />
          <path d="M114 20v14M107 27h14" stroke="currentColor" />
          <path d="M230 36v14M223 43h14" stroke="currentColor" />
          <text
            x="8"
            y="148"
            fill="currentColor"
            fontSize="8"
            letterSpacing="3"
            fontFamily="monospace"
          >
            ROOF PROFILE STUDY / 01
          </text>
        </svg>
      </motion.div>

      <div className={shellClass}>
        <motion.div
          variants={container}
          initial={reduceMotion ? false : "hidden"}
          animate={reduceMotion ? undefined : "show"}
          className="max-w-4xl pb-28 pt-32 sm:pb-32 lg:pt-36"
        >
          <motion.div variants={fadeUp} className="flex items-center gap-3">
            <span className="h-px w-10 bg-orange" aria-hidden="true" />
            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-orange sm:text-xs sm:tracking-[0.32em]">
              Roofing Supplier · Orani, Bataan
            </p>
          </motion.div>

          <h1
            id="hero-heading"
            className="mt-6 font-heading text-[3.5rem] font-bold uppercase leading-[0.87] tracking-[-0.01em] text-white sm:text-7xl lg:text-[6.25rem] xl:text-[7.1rem]"
          >
            <span className="block overflow-hidden pb-1">
              <motion.span variants={lineReveal} className="block">
                Built to last.
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span variants={lineReveal} className="block">
                Made to <span className="text-orange">protect.</span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
          >
            Discover quality roofing solutions designed to bring durability, style, and
            confidence to every construction project.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-6 flex flex-col items-start gap-1 font-heading text-lg font-semibold uppercase tracking-[0.14em] sm:flex-row sm:items-center sm:gap-x-3 sm:gap-y-2 sm:text-xl"
          >
            <span className="text-white">Jacob&apos;s Roofing</span>
            <span
              aria-hidden="true"
              className="hidden h-1.5 w-1.5 rounded-full bg-orange sm:block"
            />
            <span className="text-white/65">Tibay. Ganda. Sigurado.</span>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <motion.a
              href="#products"
              whileHover={reduceMotion ? undefined : { y: -2 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-orange px-7 py-4 text-sm font-bold text-charcoal shadow-[0_16px_40px_-16px_rgba(242,140,40,0.8)] transition-colors hover:bg-orange-bright"
            >
              Explore Our Products
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </motion.a>
            <motion.a
              href="#quote"
              whileHover={reduceMotion ? undefined : { y: -2 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-white/25 bg-white/[0.04] px-7 py-4 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:border-orange hover:text-orange"
            >
              Request a Quotation
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </motion.a>
          </motion.div>

          <motion.ul
            variants={fadeUp}
            className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/60"
          >
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-orange" aria-hidden="true" />
                {item}
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll down to learn about Jacob's Roofing"
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/55 transition-colors hover:text-orange sm:flex"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em]">Scroll</span>
        <span className="relative flex h-10 w-6 items-start justify-center rounded-full border border-white/30 p-1.5">
          <motion.span
            className="block h-1.5 w-1.5 rounded-full bg-orange"
            animate={reduceMotion ? undefined : { y: [0, 14, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </a>
    </section>
  );
}
