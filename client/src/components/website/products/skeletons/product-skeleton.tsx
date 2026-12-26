import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProductSkeleton() {
  return (
    <div className="p-6 space-y-6">
      {/* Back Button */}
      <Skeleton className="h-10 w-32 rounded-md" />

      {/* Title Section */}
      <Card className="p-6 space-y-4">
        <Skeleton className="h-10 w-2/3" />
        <Skeleton className="h-5 w-1/2" />

        <div className="flex gap-3">
          <Skeleton className="h-7 w-24 rounded-md" />
          <Skeleton className="h-7 w-28 rounded-md" />
        </div>
      </Card>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Product Info */}
        <div className="col-span-2">
          <Card className="p-4 space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-6 w-40" />
              </div>
            </div>

            <div className="space-y-2">
              <Skeleton className="h-4 w-40" />
              <Skeleton className="h-24 w-full rounded-md" />
            </div>

            <div className="space-y-2">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-32 w-full rounded-md" />
            </div>

            <div className="space-y-2">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-24 w-full rounded-md" />
            </div>

            <div className="space-y-2">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-24 w-full rounded-md" />
            </div>

            <div className="space-y-2">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-48 w-full rounded-md" />
            </div>
          </Card>
        </div>

        {/* Images */}
        <div className="col-span-2 lg:col-span-1">
          <Card>
            <CardContent className="p-4 space-y-4">
              {/* Main Image */}
              <Skeleton className="aspect-square w-full rounded-md" />

              {/* Thumbnails */}
              <div className="flex gap-2">
                <Skeleton className="w-20 h-20 rounded-md" />
                <Skeleton className="w-20 h-20 rounded-md" />
                <Skeleton className="w-20 h-20 rounded-md" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
