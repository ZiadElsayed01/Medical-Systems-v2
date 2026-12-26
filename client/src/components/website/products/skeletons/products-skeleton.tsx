import { Skeleton } from "@/components/ui/skeleton";
import { ProductsPageLayout } from "../products-page-layout";
import { ProductsGridSkeleton } from "./products-grid-skeleton";

export default function ProductsSkeleton() {
  return (
    <ProductsPageLayout
      aside={
        <div className="space-y-4 rounded-xl border p-4">
          <Skeleton className="h-6 w-40" />
          <div className="flex flex-col gap-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-10 w-full" />
            ))}
          </div>
        </div>
      }
    >
      <Skeleton className="mb-6 h-10 w-48" />
      <div className="mb-6 flex gap-2">
        <Skeleton className="h-11 flex-1" />
        <Skeleton className="h-11 w-28" />
      </div>
      <ProductsGridSkeleton />
    </ProductsPageLayout>
  );
}
