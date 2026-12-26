import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/**
 * The one ruler of the public site: 1280px wide, 32px side margin on desktop,
 * 16px on mobile. Every block on every page sits between the same two edges.
 */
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
