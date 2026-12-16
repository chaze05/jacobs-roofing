import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { LogoMark } from "@/components/logo";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-charcoal px-5 py-20 text-white">
      <div
        aria-hidden="true"
        className="blueprint-grid pointer-events-none absolute inset-0 opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-orange/15 blur-3xl"
      />
      <div className="relative mx-auto max-w-xl text-center">
        <div className="flex justify-center">
          <LogoMark className="h-14 w-14" />
        </div>
        <p className="mt-6 text-xs font-bold uppercase tracking-[0.32em] text-orange">
          Error 404
        </p>
        <h1 className="mt-3 font-heading text-5xl font-bold uppercase leading-[0.92] tracking-tight sm:text-6xl">
          This page is off <span className="text-orange">the blueprint.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-white/65">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Head back to
          the homepage to explore Jacob&apos;s Roofing products and request a quotation.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-orange px-6 py-3.5 text-sm font-bold text-charcoal transition hover:bg-orange-bright"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Homepage
          </Link>
          <Link
            href="/#products"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-bold text-white transition hover:border-orange hover:text-orange"
          >
            Explore Products
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
}
