import { AboutForm } from "@/components/dashboard/about/about-form";
import AboutSkeleton from "@/components/dashboard/about/skeletons/about-form-skeleton";
import { getAbout } from "@/lib/about-actions";
import { Suspense } from "react";

export default async function AboutPage() {
  const aboutPromise = getAbout();
  return (
    <div className="px-6 py-6 space-y-4 w-full">
      <div>
        <h1 className="text-4xl font-bold bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Medical Systems Information
        </h1>
        <p className="text-gray-600 mt-2 text-lg">
          Manage your organization&apos;s about information
        </p>
      </div>

      <Suspense fallback={<AboutSkeleton />}>
        <AboutForm aboutPromise={aboutPromise} />
      </Suspense>
    </div>
  );
}
