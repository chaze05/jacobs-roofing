import Link from "next/link";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  showTagline?: boolean;
  compact?: boolean;
};

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      className={cn("h-10 w-10 shrink-0", className)}
    >
      <rect width="48" height="48" rx="13" fill="#F28C28" />
      <path
        d="M8.5 27.5 24 13.5l15.5 14"
        fill="none"
        stroke="#15191F"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15 27.5 24 19.6l9 7.9"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 27v10"
        stroke="#15191F"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({ className, showTagline = false, compact = false }: LogoProps) {
  return (
    <Link
      href="#home"
      aria-label="Jacob's Roofing — back to top"
      className={cn("group inline-flex items-center gap-3", className)}
    >
      <LogoMark className="transition-transform duration-300 group-hover:-translate-y-0.5" />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-heading font-bold uppercase tracking-[0.06em] text-white",
            compact ? "text-lg sm:text-xl" : "text-xl sm:text-2xl",
          )}
        >
          Jacob&apos;s <span className="text-orange">Roofing</span>
        </span>
        {showTagline ? (
          <span className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.28em] text-white/60">
            Tibay. Ganda. Sigurado.
          </span>
        ) : null}
      </span>
    </Link>
  );
}
