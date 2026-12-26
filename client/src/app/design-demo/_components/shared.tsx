import { cn } from "@/lib/utils";
import type { CSSProperties, ReactNode } from "react";

/** The approved design tokens, scoped to the demo so the live site is untouched. */
export const tokens = {
  "--primary": "#1950ea",
  "--brand": "#1878a8",
  "--brand-deep": "#0e3247",
  "--surface": "#f4f8fb",
  "--background": "#ffffff",
  "--foreground": "#101418",
  "--card": "#ffffff",
  "--muted": "#f4f8fb",
  "--muted-foreground": "#53616d",
  "--accent": "#eef4f9",
  "--border": "#e1e8ee",
  "--input": "#cfd9e1",
  "--ring": "#1950ea",
  "--radius": "0.625rem",
  "--sidebar": "#ffffff",
  "--sidebar-accent": "#eef4f9",
  "--sidebar-accent-foreground": "#101418",
  "--sidebar-border": "#e1e8ee",
} as CSSProperties;

/** The one ruler: 1280px wide, 32px side margin on desktop, 16px on mobile. */
export function Rail({
  children,
  className,
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-7xl px-4 md:px-8", className)}>
      {children}
    </div>
  );
}

/** Shallow cupped curve, taken from the two hands in the logo. */
export function Cup({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 12"
      className={cn("h-3 w-16 text-(--brand)", className)}
      aria-hidden
    >
      <path
        d="M3 3 Q32 15 61 3"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <div className="mb-8 flex flex-col items-center gap-3 text-center md:mb-10">
      <h2 className="text-[28px] font-bold leading-tight md:text-4xl">
        {children}
      </h2>
      <Cup />
    </div>
  );
}

export const btn = "h-11 px-5 text-[15px]";
