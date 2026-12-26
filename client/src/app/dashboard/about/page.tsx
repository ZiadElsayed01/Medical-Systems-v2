import { AboutForm } from "@/components/dashboard/about/about-form";
import AboutSkeleton from "@/components/dashboard/about/skeletons/about-form-skeleton";
import { getAbout } from "@/lib/about-actions";
import { Suspense } from "react";

export default async function AboutPage() {
  const aboutPromise = getAbout();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold md:text-4xl">
          Medical Systems Information
        </h1>
        <p className="mt-1 text-muted-foreground">
          Manage your organization&apos;s about information
        </p>
      </div>

      <Suspense fallback={<AboutSkeleton />}>
        <AboutForm aboutPromise={aboutPromise} />
      </Suspense>
    </div>
  );
}
