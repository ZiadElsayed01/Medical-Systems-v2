import { Rail } from "@/components/shared/rail";
import { Skeleton } from "@/components/ui/skeleton";

export default function ContactSkeleton() {
  return (
    <Rail className="grid gap-6 py-12 md:py-20 lg:grid-cols-2">
      <div className="space-y-4">
        <Skeleton className="h-9 w-56" />
        <Skeleton className="h-5 w-full" />
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-24 rounded-xl" />
        ))}
      </div>
      <Skeleton className="h-[36rem] rounded-xl" />
    </Rail>
  );
}
