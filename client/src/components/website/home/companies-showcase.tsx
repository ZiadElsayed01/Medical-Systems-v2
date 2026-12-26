import { Company } from "@/types";
import { CompaniesCarousel } from "./companies-carousel";

interface CompaniesShowcaseProps {
  companiesPromise: Promise<Company[]>;
  banner: boolean;
}

export async function CompaniesShowcase({
  companiesPromise,
  banner,
}: CompaniesShowcaseProps) {
  const companies = await companiesPromise;
  return <CompaniesCarousel companies={companies} banner={banner} />;
}
