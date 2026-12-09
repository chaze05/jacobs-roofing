import Image from "next/image";
import { ArrowUpRight, Headset, Layers, MapPin, Ruler } from "lucide-react";
import { LogoMark } from "@/components/logo";
import { Reveal, Stagger, StaggerItem } from "@/components/reveal";
import { business } from "@/data/business";
import { cn, shellClass } from "@/lib/utils";

const highlights = [
  {
    icon: Ruler,
    title: "Customized Roofing Products",
    description:
      "Roofing and metal items supplied around your project's requirements, from lengths and profiles to finishing pieces.",
  },
  {
    icon: Layers,
    title: "Multiple Roofing Profiles",
    description:
      "Explore rib-type / long span, tile span, corrugated sheets, steel decking, cladding, and accessories.",
  },
  {
    icon: Headset,
    title: "Local Customer Support",
    description:
      "Talk directly with our team in Orani, Bataan about product options and your project inquiries.",
  },
];

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-white py-24 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-orange/10 blur-3xl"
      />
      <div
        className={cn(
          shellClass,
          "relative grid items-center gap-14 lg:grid-cols-12 lg:gap-16",
        )}
      >
        <Reveal className="relative lg:col-span-5">
          <div
            aria-hidden="true"
            className="absolute -left-4 -top-4 h-full w-full rounded-[2rem] border-2 border-orange/30"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-mist shadow-card">
            <Image
              src="/images/about-roofing.jpg"
              alt="Roofing worker installing metal roof sheets (illustrative reference photo)"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent"
            />
            <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-charcoal/70">
              Illustrative reference photo
            </span>
            <div className="absolute inset-x-5 bottom-5 flex items-center gap-4 rounded-2xl bg-charcoal/85 p-4 backdrop-blur-md">
              <LogoMark className="h-11 w-11" />
              <div>
                <p className="font-heading text-lg font-bold uppercase tracking-wide text-white">
                  Jacob&apos;s Roofing
                </p>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-orange">
                  {business.tagline}
                </p>
              </div>
            </div>
          </div>

          <div className="absolute -right-5 top-10 hidden rounded-2xl bg-white p-4 shadow-card lg:block">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-orange/15 text-orange-deep">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-charcoal/45">
                  Find Us In
                </p>
                <p className="font-heading text-lg font-bold uppercase leading-none text-charcoal">
                  Orani, Bataan
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-deep">
              About Us
            </p>
            <h2
              id="about-heading"
              className="mt-3 max-w-xl font-heading text-4xl font-bold uppercase leading-[0.92] tracking-tight text-charcoal sm:text-5xl lg:text-6xl"
            >
              Roofing Solutions{" "}
              <span className="text-orange">You Can Count On.</span>
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-charcoal/65 sm:text-base">
              Jacob&apos;s Roofing supplies and customizes roofing and related metal
              products for residential and commercial projects. Based in Orani, Bataan, we
              work with homeowners, contractors, builders, architects, and commercial
              customers sourcing roofing materials in Orani and surrounding areas.
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-charcoal/65 sm:text-base">
              From rib-type and long span roofing in Bataan to tile span roofing in Orani,
              steel decking, metal cladding, and accessories, our catalog is built around
              the profiles and pieces your project needs.
            </p>
          </Reveal>

          <Stagger className="mt-9 grid gap-4 sm:grid-cols-3">
            {highlights.map(({ icon: Icon, title, description }) => (
              <StaggerItem
                key={title}
                className="group rounded-2xl border border-charcoal/10 bg-mist/70 p-5 transition duration-300 hover:-translate-y-1 hover:border-orange/40 hover:bg-white hover:shadow-card"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-orange/15 text-orange-deep transition-colors duration-300 group-hover:bg-orange group-hover:text-charcoal">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-heading text-xl font-bold uppercase leading-tight text-charcoal">
                  {title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-charcoal/60 sm:text-[13px]">
                  {description}
                </p>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal delay={0.1} className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#products"
              className="group inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3.5 text-sm font-bold text-white transition hover:bg-orange hover:text-charcoal"
            >
              Browse Our Products
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="#quote"
              className="inline-flex items-center gap-2 rounded-full border border-charcoal/15 px-6 py-3.5 text-sm font-bold text-charcoal transition hover:border-orange hover:text-orange-deep"
            >
              Request a Quotation
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
