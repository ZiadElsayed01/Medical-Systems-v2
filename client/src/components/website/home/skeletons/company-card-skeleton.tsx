import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function CompanyCardSkeleton() {
  return (
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {Array.from({ length: 8 }).map((_, i) => (
        <Card key={i} className="overflow-hidden h-96 mx-1 gap-0 mb-5 p-0">
          <div className="aspect-square">
            <Skeleton className="w-full h-full" />
          </div>

          <CardContent className="py-4 flex flex-col gap-2">
            <Skeleton className="h-7 w-3/4" />
            <Skeleton className="h-5 w-full" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
