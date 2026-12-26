import { Card, CardContent, CardHeader } from "@/components/ui/card";

export function CompanySkeleton() {
  return (
    <div className="space-y-6 w-full">
      {/* Masonry-style Grid Skeleton */}
      <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
        {Array.from({ length: 8 }).map((_, index) => (
          <Card
            key={index}
            className="rounded-md border-none gap-0 flex flex-col p-0 animate-pulse break-inside-avoid mb-6"
          >
            <CardHeader className="p-0">
              <div className="flex items-center justify-center aspect-square bg-gray-100 animate-pulse" />
            </CardHeader>

            <CardContent className="flex flex-col grow py-4 space-y-4">
              {/* Title */}
              <div className="h-5 w-3/4 bg-gray-100 rounded animate-pulse" />

              {/* Buttons */}
              <div className="flex gap-2 mt-auto">
                <div className="h-10 w-full bg-gray-100 rounded animate-pulse" />
                <div className="h-10 w-full bg-gray-100 rounded animate-pulse" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
