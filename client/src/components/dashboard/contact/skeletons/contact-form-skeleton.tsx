import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function ContactSkeleton() {
  return (
    <Card className="space-y-4 p-6">
      <Skeleton className="h-10 w-56" />
      {Array.from({ length: 4 }).map((_, i) => (
        <Skeleton key={i} className="h-11 w-full" />
      ))}
      <Skeleton className="ml-auto h-11 w-64" />
    </Card>
  );
}
