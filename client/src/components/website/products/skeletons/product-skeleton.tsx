import { Rail } from "@/components/shared/rail";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export default function ProductSkeleton({
  className,
}: {
  className?: string;
}) {
  return (
    <Rail className={cn("space-y-6 py-8", className)}>
      <Skeleton className="h-10 w-40" />

      <Card className="space-y-3 p-6">
        <Skeleton className="h-10 w-2/3" />
        <Skeleton className="h-5 w-1/2" />
        <Skeleton className="h-7 w-32" />
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="space-y-6 p-4 lg:col-span-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="space-y-2">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-24 w-full" />
            </div>
          ))}
        </Card>

        <Card className="h-fit space-y-4 p-4">
          <Skeleton className="aspect-square w-full" />
          <div className="flex gap-2">
            <Skeleton className="size-20" />
            <Skeleton className="size-20" />
            <Skeleton className="size-20" />
          </div>
        </Card>
      </div>
    </Rail>
  );
}
