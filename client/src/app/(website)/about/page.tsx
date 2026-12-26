import AboutHero from "@/components/website/about/about-hero";
import KeyFeatures from "@/components/website/about/key-features";
import AboutHeroSkeleton from "@/components/website/about/skeletons/about-hero-skeleton";
import Partners from "@/components/website/home/sections/partners";
import { getCompanies } from "@/lib/company-actions";
import { Suspense } from "react";

// Force dynamic rendering
export const dynamic = "force-dynamic";

export default function About() {
  const companiesPromise = getCompanies();
  return (
    <div className="min-h-screen">
      <Suspense fallback={<AboutHeroSkeleton />}>
        <AboutHero />
      </Suspense>

      <KeyFeatures />

      <Partners companiesPromise={companiesPromise} banner={false} />
    </div>
  );
}
