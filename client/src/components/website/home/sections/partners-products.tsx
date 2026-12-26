import { Reveal } from "@/components/motion/reveal";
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
    <Reveal className="py-24 bg-white px-4 md:px-0">
      <SectionHeader title="Explore Our Partners Products" />

      <Suspense fallback={<CompanyCardSkeleton />}>
        <CompaniesWebsiteGrid companiesPromise={companiesPromise} />
      </Suspense>
    </Reveal>
  );
}
