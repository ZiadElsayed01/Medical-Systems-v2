import { Reveal } from "@/components/motion/reveal";
import { Rail } from "@/components/shared/rail";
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
    <Reveal className={banner ? "py-4" : "py-12 md:py-20"}>
      <Rail>
        {!banner && <SectionHeader title="Our Global Partners" />}

        <Suspense fallback={<CompaniesCarouselSkeleton />}>
          <CompaniesShowcase
            companiesPromise={companiesPromise}
            banner={banner}
          />
        </Suspense>
      </Rail>
    </Reveal>
  );
}
