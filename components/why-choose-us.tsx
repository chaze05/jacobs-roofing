import Image from "next/image";
import { ArrowUpRight, Building2, Layers, MapPin, Phone, Ruler } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/reveal";
import { business } from "@/data/business";
import { cn, shellClass } from "@/lib/utils";

const reasons = [
  {
    number: "01",
    icon: Ruler,
    title: "Roofing Product Customization",
    description:
      "We supply and customize roofing and related metal products based on your project's requirements — from lengths and profiles to finishing pieces.",
  },
  {
    number: "02",
    icon: Layers,
    title: "Multiple Roofing Profiles",
    description:
      "From rib-type / long span and tile span to corrugated sheets, steel decking, cladding, and accessories, explore options for different roof designs.",
  },
  {
    number: "03",
    icon: Building2,
    title: "Residential & Commercial Options",
    description:
      "Products for homeowners, contractors, builders, architects, and commercial construction customers.",
  },
  {
    number: "04",
    icon: MapPin,
    title: "Convenient Local Location",
    description: `Visit us at ${business.address.short} and discuss your requirements directly with our team.`,
  },
];

export function WhyChooseUs() {
  return (
    <section
      id="why-us"
      aria-labelledby="why-us-heading"
      className="relative overflow-hidden bg-navy py-24 text-white sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="blueprint-grid pointer-events-none absolute inset-0 opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-orange/10 blur-3xl"
      />

      <div className={cn(shellClass, "relative grid gap-12 lg:grid-cols-12 lg:gap-16")}>
        <div className="lg:col-span-5">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange">
              Why Choose Us
            </p>
            <h2
              id="why-us-heading"
              className="mt-3 font-heading text-4xl font-bold uppercase leading-[0.92] tracking-tight sm:text-5xl lg:text-6xl"
            >
              A Better Fit <span className="text-orange">for Every Roof.</span>
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-white/65 sm:text-base">
              Every project has its own roofline, profile, and finishing needs. Jacob&apos;s
              Roofing helps you source and customize roofing materials that fit your plans
              — with a local team you can talk to in person.
            </p>
          </Reveal>

          <Reveal
            delay={0.12}
            className="relative mt-9 overflow-hidden rounded-[2rem] border border-white/10"
          >
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/why-choose-us.jpg"
                alt="Modern house with warm exterior lighting at dusk (illustrative reference photo)"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent"
              />
            </div>
            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-orange">
                  Local Supplier
                </p>
                <p className="mt-1 font-heading text-2xl font-bold uppercase leading-none">
                  Orani, Bataan
                </p>
              </div>
              <span className="rounded-full bg-white/90 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-charcoal/70">
                Illustrative reference
              </span>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Stagger className="grid gap-4 sm:grid-cols-2">
            {reasons.map(({ number, icon: Icon, title, description }) => (
              <StaggerItem
                key={number}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition duration-300 hover:-translate-y-1 hover:border-orange/50 hover:bg-white/[0.07]"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-orange/15 text-orange transition-colors duration-300 group-hover:bg-orange group-hover:text-charcoal">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-heading text-4xl font-bold leading-none text-white/10 transition-colors duration-300 group-hover:text-orange/30">
                    {number}
                  </span>
                </div>
                <h3 className="mt-5 font-heading text-2xl font-bold uppercase leading-tight">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  {description}
                </p>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal
            delay={0.1}
            className="mt-8 flex flex-col gap-5 rounded-2xl border border-orange/25 bg-orange/[0.08] p-6 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="font-heading text-2xl font-bold uppercase leading-none">
                Have project plans or a materials list?
              </p>
              <p className="mt-2 text-sm text-white/60">
                Send us your requirements and we&apos;ll help you with the next step.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <a
                href="#quote"
                className="inline-flex items-center gap-2 rounded-full bg-orange px-5 py-3 text-sm font-bold text-charcoal transition hover:bg-orange-bright"
              >
                Request a Quote
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`tel:${business.phones[0].tel}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-bold text-white transition hover:border-orange hover:text-orange"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Us
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
