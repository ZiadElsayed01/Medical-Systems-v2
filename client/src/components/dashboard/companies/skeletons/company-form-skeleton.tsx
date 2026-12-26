import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function CompanyFormSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-9 w-44" />
      <Skeleton className="h-10 w-64" />
      <Card className="space-y-4 p-6">
        <Skeleton className="h-11 w-full" />
        <Skeleton className="h-11 w-full" />
        <Skeleton className="h-60 w-full" />
        <Skeleton className="ml-auto h-11 w-64" />
      </Card>
    </div>
  );
}
