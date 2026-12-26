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
    <div className="px-6 py-8">
      <div className="w-full mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">{aside}</div>
          <div className="lg:col-span-3">{children}</div>
        </div>
      </div>
    </div>
  );
}
