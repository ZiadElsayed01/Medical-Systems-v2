import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";

export default function ProductsSkeleton() {
  return (
    <div className="px-6 py-8">
      <div className="w-full mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar Skeleton */}
          <div className="lg:col-span-1">
            <Card className="bg-white p-4 h-fit space-y-4">
              <Skeleton className="h-6 w-40" />

              <div className="flex flex-col gap-2">
                {Array.from({ length: 6 }).map((_, i) => (
                  <Skeleton key={i} className="h-9 w-full rounded-md" />
                ))}
              </div>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Title */}
            <Skeleton className="h-10 w-48 mb-6" />

            {/* Search Bar */}
            <div className="flex gap-3 mb-6">
              <Skeleton className="h-11 flex-1 rounded-md" />
              <Skeleton className="h-11 w-28 rounded-md" />
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <Card
                  key={i}
                  className="overflow-hidden h-full mx-1 gap-0 mb-5 p-0"
                >
                  <Skeleton className="aspect-square w-full" />

                  <div className="p-4 flex flex-col gap-2">
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-5 w-full" />
                    <Skeleton className="h-5 w-5/6" />

                    <div className="flex gap-2 mt-3">
                      <Skeleton className="h-9 w-28 rounded-md" />
                      <Skeleton className="h-9 w-28 rounded-md" />
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
