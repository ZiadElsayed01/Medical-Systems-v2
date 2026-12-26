import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function AboutSkeleton() {
  return (
    <Card className="space-y-4 p-6">
      <Skeleton className="h-10 w-56" />
      <Skeleton className="h-20 w-full" />
      <Skeleton className="h-32 w-full" />
      <Skeleton className="ml-auto h-11 w-64" />
    </Card>
  );
}
