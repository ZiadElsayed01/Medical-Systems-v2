import { Company } from "@/types";
import { CompaniesCarousel } from "./companies-carousel";

interface CompaniesShowcaseProps {
  companiesPromise: Promise<Company[]>;
  banner: boolean;
}

export async function CompaniesShowcase({
  companiesPromise,
  banner
}: CompaniesShowcaseProps) {
  const companies = await companiesPromise;
  return (
    <section className={banner ? "py-0" : "py-24 relative"}>
      <CompaniesCarousel companies={companies} banner={banner} />
    </section>
  );
}
