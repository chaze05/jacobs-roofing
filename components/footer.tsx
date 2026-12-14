import { Clock, MapPin, Phone } from "lucide-react";
import { FacebookIcon, WhatsAppIcon } from "@/components/icons";
import { Logo } from "@/components/logo";
import { business } from "@/data/business";
import { products } from "@/data/products";
import { buildWhatsAppUrl } from "@/lib/inquiry";
import { cn, shellClass } from "@/lib/utils";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Products", href: "#products" },
  { label: "About Us", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
  { label: "Get a Quote", href: "#quote" },
];

const headingClass =
  "font-heading text-lg font-bold uppercase tracking-[0.14em] text-white";
const linkClass =
  "text-sm text-white/60 transition-colors duration-200 hover:text-orange";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-charcoal text-white">
      <div
        aria-hidden="true"
        className="blueprint-grid pointer-events-none absolute inset-0 opacity-30"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-orange via-orange-bright to-orange"
      />

      <div className={cn(shellClass, "relative py-16 sm:py-20")}>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo showTagline />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              Quality roofing and metal products for residential and commercial projects
              in Orani, Bataan and surrounding areas.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={business.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-bold text-white transition hover:border-orange hover:text-orange"
              >
                <FacebookIcon className="h-4 w-4" />
                Facebook
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-bold text-white transition hover:border-orange hover:text-orange"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className={headingClass}>Quick Links</h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className={headingClass}>Products</h3>
            <ul className="mt-4 space-y-2">
              {products.map((product) => (
                <li key={product.slug}>
                  <a
                    href="#products"
                    className="flex items-center gap-2 text-[13px] text-white/60 transition-colors duration-200 hover:text-orange"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rounded-full bg-orange/70"
                    />
                    {product.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className={headingClass}>Contact</h3>
            <ul className="mt-4 space-y-4 text-sm text-white/65">
              <li className="flex gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-orange"
                  aria-hidden="true"
                />
                <span className="leading-relaxed">{business.address.full}</span>
              </li>
              <li className="flex gap-3">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-orange"
                  aria-hidden="true"
                />
                <span className="flex flex-col gap-1">
                  {business.phones.map((phone) => (
                    <a
                      key={phone.tel}
                      href={`tel:${phone.tel}`}
                      className="font-semibold text-white transition hover:text-orange"
                    >
                      {phone.label}
                    </a>
                  ))}
                </span>
              </li>
              <li className="flex gap-3">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-orange"
                  aria-hidden="true"
                />
                <span className="space-y-2.5">
                  {business.hours.map((item) => (
                    <span key={item.days} className="block leading-tight">
                      <span className="block text-[11px] uppercase tracking-[0.12em] text-white/45">
                        {item.days}
                      </span>
                      <span className="mt-0.5 block font-semibold text-white">
                        {item.time}
                      </span>
                    </span>
                  ))}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Jacob&apos;s Roofing. All rights reserved.</p>
          <p>Tibay. Ganda. Sigurado. · Orani, Bataan, Philippines</p>
        </div>
      </div>
    </footer>
  );
}
