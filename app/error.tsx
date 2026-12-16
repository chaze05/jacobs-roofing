"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { LogoMark } from "@/components/logo";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-charcoal px-5 py-20 text-white">
      <div
        aria-hidden="true"
        className="blueprint-grid pointer-events-none absolute inset-0 opacity-50"
      />
      <div className="relative mx-auto max-w-xl text-center">
        <div className="flex justify-center">
          <LogoMark className="h-14 w-14" />
        </div>
        <span className="mt-6 inline-flex h-12 w-12 items-center justify-center rounded-full bg-orange/15 text-orange">
          <AlertTriangle className="h-6 w-6" aria-hidden="true" />
        </span>
        <h1 className="mt-4 font-heading text-5xl font-bold uppercase leading-[0.92] tracking-tight sm:text-6xl">
          Something went <span className="text-orange">off-plan.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-white/65">
          An unexpected error interrupted the page. Try loading it again, or call or
          message us directly at 0995 485 5470 / 0961 653 4672.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-orange px-6 py-3.5 text-sm font-bold text-charcoal transition hover:bg-orange-bright"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-bold text-white transition hover:border-orange hover:text-orange"
          >
            Back to Homepage
          </Link>
        </div>
      </div>
    </main>
  );
}
