import { Reveal } from "@/components/motion/reveal";
import SectionHeader from "@/components/shared/section-header";
import { CompaniesShowcase } from "@/components/website/home/companies-showcase";
import { Company } from "@/types";
import { Suspense } from "react";
import CompaniesCarouselSkeleton from "../skeletons/companies-carousel-skeleton";

interface PartnersProps {
  companiesPromise: Promise<Company[]>;
  banner: boolean;
}

export default async function Partners({
  companiesPromise,
  banner,
}: PartnersProps) {
  return (
    <Reveal className={banner ? "py-0 bg-white" : "py-24 bg-white"}>
      {!banner && <SectionHeader title="Our Global Partners" />}

      <Suspense fallback={<CompaniesCarouselSkeleton />}>
        <CompaniesShowcase
          companiesPromise={companiesPromise}
          banner={banner}
        />
      </Suspense>
    </Reveal>
  );
}
