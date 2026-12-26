import { Skeleton } from "@/components/ui/skeleton";

export default function AboutHeroSkeleton() {
  return (
    <div className="relative overflow-hidden h-screen bg-slate-100">
      <div className="relative mx-auto px-4 sm:px-6 lg:px-20 py-20 flex flex-col justify-center h-screen">
        {/* Badge */}
        <Skeleton className="h-6 w-28 mb-6 rounded-md bg-slate-300/40" />

        {/* Title */}
        <div className="space-y-3">
          <Skeleton className="h-10 w-[80%] bg-slate-300/40" />
          <Skeleton className="h-10 w-[60%] bg-slate-300/40" />
        </div>

        {/* Paragraph */}
        <div className="mt-6 space-y-3 max-w-3xl">
          <Skeleton className="h-5 w-full bg-slate-300/40" />
          <Skeleton className="h-5 w-[90%] bg-slate-300/40" />
          <Skeleton className="h-5 w-[75%] bg-slate-300/40" />
        </div>

        {/* Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <Skeleton className="h-10 w-40 rounded-md bg-slate-300/40" />
          <Skeleton className="h-10 w-44 rounded-md bg-slate-300/40" />
        </div>
      </div>
    </div>
  );
}
