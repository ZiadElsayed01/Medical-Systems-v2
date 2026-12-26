import { Rail } from "@/components/shared/rail";
import { Skeleton } from "@/components/ui/skeleton";

export default function AboutHeroSkeleton() {
  return (
    <Rail className="py-4 pb-12 md:pb-20">
      <Skeleton className="min-h-[32rem] rounded-xl" />
    </Rail>
  );
}
