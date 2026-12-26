import { Reveal } from "@/components/motion/reveal";
import { Rail } from "@/components/shared/rail";
import SectionHeader from "@/components/shared/section-header";
import { Company } from "@/types";
import { Suspense } from "react";
import CompaniesWebsiteGrid from "../companies-grid";
import CompanyCardSkeleton from "../skeletons/company-card-skeleton";

interface PartnersProductsProps {
  companiesPromise: Promise<Company[]>;
}

export default async function PartnersProducts({
  companiesPromise,
}: PartnersProductsProps) {
  return (
    <Reveal className="bg-muted py-12 md:py-20">
      <Rail>
        <SectionHeader title="Explore Our Partners Products" />

        <Suspense fallback={<CompanyCardSkeleton />}>
          <CompaniesWebsiteGrid companiesPromise={companiesPromise} />
        </Suspense>
      </Rail>
    </Reveal>
  );
}
