import { Rail } from "@/components/shared/rail";
import type { ReactNode } from "react";

interface ProductsPageLayoutProps {
  aside: ReactNode;
  children: ReactNode;
}

export function ProductsPageLayout({
  aside,
  children,
}: ProductsPageLayoutProps) {
  return (
    <Rail className="py-10">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[16rem_1fr]">
        <div>{aside}</div>
        <div className="min-w-0">{children}</div>
      </div>
    </Rail>
  );
}
