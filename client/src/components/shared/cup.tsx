import { cn } from "@/lib/utils";

/** Shallow cupped curve, taken from the two hands in the logo. */
export function Cup({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 12"
      className={cn("h-3 w-16 text-brand", className)}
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
