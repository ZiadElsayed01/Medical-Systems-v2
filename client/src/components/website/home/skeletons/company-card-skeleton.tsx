import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function CompanyCardSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <Card key={i} className="gap-0 p-0">
          <Skeleton className="aspect-16/10 rounded-none" />
          <div className="flex flex-col items-center gap-3 p-4">
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-11 w-full" />
          </div>
        </Card>
      ))}
    </div>
  );
}
