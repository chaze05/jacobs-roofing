import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const shellClass = "mx-auto w-full max-w-[80rem] px-5 sm:px-8 lg:px-10";

export const PRODUCT_QUOTE_EVENT = "jacobs-roofing:product-quote";

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  const top = target.getBoundingClientRect().top + window.scrollY - 84;
  window.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

export function requestQuoteForProduct(slug: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<string>(PRODUCT_QUOTE_EVENT, { detail: slug }));
  window.setTimeout(() => scrollToSection("quote"), 40);
}
