"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { useCallback, useEffect, useState, type MouseEvent } from "react";
import { Logo } from "@/components/logo";
import { WhatsAppIcon } from "@/components/icons";
import { business } from "@/data/business";
import { cn, shellClass } from "@/lib/utils";

const navLinks = [
  { id: "home", label: "Home", href: "#home" },
  { id: "products", label: "Products", href: "#products" },
  { id: "about", label: "About Us", href: "#about" },
  { id: "gallery", label: "Gallery", href: "#gallery" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

const whatsappUrl = `${business.whatsapp.baseUrl}?text=${encodeURIComponent(
  business.whatsapp.defaultMessage,
)}`;

const menuList = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } },
};

const menuItem = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((section): section is HTMLElement => Boolean(section));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.1, 0.25, 0.5, 0.75] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const handleMobileNav = useCallback(
    (event: MouseEvent<HTMLAnchorElement>, href: string) => {
      event.preventDefault();
      setMenuOpen(false);

      const target = document.querySelector<HTMLElement>(href);
      if (!target) return;

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.setTimeout(() => {
        const top = target.getBoundingClientRect().top + window.scrollY - 84;
        window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
      }, 160);
    },
    [],
  );

  const solidHeader = scrolled || menuOpen;

  return (
    <>
      <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300",
        solidHeader
          ? "border-white/10 bg-charcoal/95 shadow-[0_18px_45px_-28px_rgba(0,0,0,0.95)] backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
    >
      <motion.span
        aria-hidden="true"
        style={{ scaleX: reduceMotion ? scrollYProgress : smoothProgress }}
        className="absolute inset-x-0 bottom-0 z-10 h-0.5 origin-left bg-orange"
      />
      <div className={cn(shellClass, "flex h-20 items-center justify-between gap-6 lg:h-24")}>
        <Logo compact />

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative block px-4 py-2 text-sm font-semibold transition-colors duration-200",
                      isActive ? "text-white" : "text-white/70 hover:text-white",
                    )}
                  >
                    {link.label}
                    {isActive ? (
                      <motion.span
                        layoutId="active-nav-indicator"
                        className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-orange"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#quote"
            className="group hidden items-center gap-2 rounded-full bg-orange px-5 py-2.5 text-sm font-bold text-charcoal transition duration-200 hover:bg-orange-bright sm:inline-flex"
          >
            Get a Quote
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-orange hover:text-orange lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-charcoal text-white lg:hidden"
          >
            <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-40" />
            <div className="relative flex h-20 items-center justify-between px-5 sm:px-8">
              <div onClick={() => setMenuOpen(false)}>
                <Logo compact />
              </div>
              <button
                type="button"
                autoFocus
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-orange hover:text-orange"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <motion.nav
              aria-label="Mobile primary"
              variants={menuList}
              initial="hidden"
              animate="show"
              className="relative flex flex-1 flex-col justify-between px-5 pb-8 pt-4 sm:px-8"
            >
              <ul>
                {navLinks.map((link, index) => (
                  <motion.li key={link.id} variants={menuItem}>
                    <a
                      href={link.href}
                      onClick={(event) => handleMobileNav(event, link.href)}
                      className={cn(
                        "group flex items-center justify-between border-b border-white/10 py-4 font-heading text-4xl font-bold uppercase tracking-wide transition-colors sm:text-5xl",
                        activeSection === link.id
                          ? "text-orange"
                          : "text-white hover:text-orange",
                      )}
                    >
                      <span>{link.label}</span>
                      <span className="font-body text-[11px] font-semibold tracking-[0.3em] text-white/30">
                        0{index + 1}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>

              <motion.div variants={menuItem} className="mt-8 space-y-3">
                <a
                  href="#quote"
                  onClick={(event) => handleMobileNav(event, "#quote")}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-orange px-6 py-4 text-sm font-bold uppercase tracking-wider text-charcoal transition hover:bg-orange-bright"
                >
                  Get a Quote
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={`tel:${business.phones[0].tel}`}
                    className="flex items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-3.5 text-sm font-semibold text-white transition hover:border-orange hover:text-orange"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    Call Us
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-3.5 text-sm font-semibold text-white transition hover:border-orange hover:text-orange"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    WhatsApp
                  </a>
                </div>
                <p className="pt-1 text-center text-xs text-white/45">
                  {business.address.short}
                </p>
              </motion.div>
            </motion.nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
