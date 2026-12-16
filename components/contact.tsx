import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import { FacebookIcon, ViberIcon, WhatsAppIcon } from "@/components/icons";
import { InquiryForm } from "@/components/inquiry-form";
import { Reveal } from "@/components/reveal";
import { business } from "@/data/business";
import { buildWhatsAppUrl } from "@/lib/inquiry";
import { cn, shellClass } from "@/lib/utils";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-mist py-24 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="blueprint-grid-dark pointer-events-none absolute inset-0 opacity-60"
      />
      <div className={cn(shellClass, "relative")}>
        <Reveal className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-deep">
            Contact Us
          </p>
          <h2
            id="contact-heading"
            className="mt-3 font-heading text-4xl font-bold uppercase leading-[0.92] tracking-tight text-charcoal sm:text-5xl lg:text-6xl"
          >
            Let&apos;s Build{" "}
            <span className="text-orange">Something That Lasts.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-charcoal/65 sm:text-base">
            Send us your roofing inquiry, call or message us, or visit our location in
            Orani, Bataan. Our team will be happy to help with your project requirements.
          </p>
        </Reveal>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-5 lg:col-span-5">
            <Reveal className="overflow-hidden rounded-3xl border border-charcoal/10 bg-white shadow-card">
              <div className="p-6 sm:p-7">
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange/15 text-orange-deep">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-charcoal/45">
                      Visit Our Location
                    </p>
                    <p className="mt-1.5 font-heading text-2xl font-bold uppercase leading-none text-charcoal">
                      Jacob&apos;s Roofing
                    </p>
                    <address className="mt-2 text-sm not-italic leading-relaxed text-charcoal/65">
                      {business.address.full}
                    </address>
                    <a
                      href={business.mapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-charcoal transition hover:text-orange-deep"
                    >
                      Open in Google Maps
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </div>
              <div className="relative h-64 border-t border-charcoal/10 sm:h-72">
                <iframe
                  title="Map showing Jacob's Roofing at 809 Commercial Building, National Road, Mulawin, Orani, Bataan"
                  src={business.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>
            </Reveal>

            <Reveal
              delay={0.06}
              className="rounded-3xl border border-charcoal/10 bg-white p-6 shadow-card sm:p-7"
            >
              <div className="flex items-center gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange/15 text-orange-deep">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-charcoal/45">
                    Call or Message
                  </p>
                  <p className="mt-1 font-heading text-2xl font-bold uppercase leading-none text-charcoal">
                    Let&apos;s talk about your roof.
                  </p>
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {business.phones.map((phone) => (
                  <a
                    key={phone.tel}
                    href={`tel:${phone.tel}`}
                    aria-label={`Call Jacob's Roofing at ${phone.label}`}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-charcoal/10 bg-mist/60 px-4 py-3.5 text-sm font-bold text-charcoal transition hover:border-orange hover:bg-orange/10"
                  >
                    <span className="flex items-center gap-2.5">
                      <Phone className="h-4 w-4 text-orange-deep" aria-hidden="true" />
                      {phone.label}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-orange-deep">
                      Call
                    </span>
                  </a>
                ))}
              </div>

              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-charcoal transition hover:bg-[#1fc05f]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp
                </a>
                <a
                  href={business.viber.href}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#7360f2]/30 bg-[#7360f2]/10 px-4 py-3 text-xs font-bold text-[#5a48d6] transition hover:bg-[#7360f2]/20 sm:text-sm"
                >
                  <ViberIcon className="h-4 w-4 shrink-0" />
                  Viber {business.viber.label}
                </a>
              </div>

              <a
                href={business.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-charcoal/15 px-4 py-3 text-sm font-bold text-charcoal transition hover:border-[#1877F2] hover:text-[#1877F2]"
              >
                <FacebookIcon className="h-4 w-4" />
                Visit Our Facebook Page
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Reveal>

            <Reveal
              delay={0.1}
              className="rounded-3xl border border-white/10 bg-charcoal p-6 text-white shadow-card sm:p-7"
            >
              <div className="flex items-center gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange/15 text-orange">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/45">
                    Business Hours
                  </p>
                  <p className="mt-1 font-heading text-2xl font-bold uppercase leading-none text-white">
                    Plan your visit.
                  </p>
                </div>
              </div>
              <dl className="mt-5 space-y-2.5">
                {business.hours.map((item) => (
                  <div
                    key={item.days}
                    className="flex items-center justify-between gap-4 border-b border-white/10 pb-2.5 last:border-0 last:pb-0"
                  >
                    <dt className="text-sm text-white/65">{item.days}</dt>
                    <dd className="whitespace-nowrap text-sm font-bold text-white">
                      {item.time}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs leading-relaxed text-white/45">
                You can send an inquiry anytime using the form — we&apos;ll get back to
                you during business hours.
              </p>
            </Reveal>
          </div>

          <div id="quote" className="scroll-mt-28 lg:col-span-7">
            <Reveal delay={0.08}>
              <InquiryForm />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
