"use client";

import { AnimatePresence, motion } from "motion/react";
import { MessageCircle, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ViberIcon, WhatsAppIcon } from "@/components/icons";
import { business } from "@/data/business";
import { buildWhatsAppUrl } from "@/lib/inquiry";

export function FloatingContact() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {open ? (
          <motion.div
            id="floating-contact-menu"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-end gap-2.5"
          >
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-full border border-charcoal/10 bg-white py-1.5 pl-4 pr-1.5 text-xs font-bold text-charcoal shadow-card transition hover:border-orange hover:text-orange-deep"
            >
              Chat on WhatsApp
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] text-charcoal">
                <WhatsAppIcon className="h-4 w-4" />
              </span>
            </a>
            <a
              href={business.viber.href}
              className="flex items-center gap-3 rounded-full border border-charcoal/10 bg-white py-1.5 pl-4 pr-1.5 text-xs font-bold text-charcoal shadow-card transition hover:border-orange hover:text-orange-deep"
            >
              Open Viber
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#7360f2] text-white">
                <ViberIcon className="h-4 w-4" />
              </span>
            </a>
            <a
              href={`tel:${business.phones[0].tel}`}
              className="flex items-center gap-3 rounded-full border border-charcoal/10 bg-white py-1.5 pl-4 pr-1.5 text-xs font-bold text-charcoal shadow-card transition hover:border-orange hover:text-orange-deep"
            >
              Call {business.phones[0].label}
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-charcoal text-white">
                <Phone className="h-4 w-4" />
              </span>
            </a>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="floating-contact-menu"
        aria-label={
          open ? "Close contact options" : "Open contact options: WhatsApp, Viber, or call"
        }
        className="relative inline-flex h-14 w-14 items-center justify-center rounded-full bg-orange text-charcoal shadow-[0_18px_40px_-14px_rgba(242,140,40,0.85)] transition hover:scale-105 hover:bg-orange-bright"
      >
        {!open ? (
          <span
            aria-hidden="true"
            className="absolute inset-0 -z-10 animate-ping rounded-full bg-orange/40 motion-reduce:hidden"
          />
        ) : null}
        {open ? (
          <X className="h-6 w-6" aria-hidden="true" />
        ) : (
          <MessageCircle className="h-6 w-6" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
