import { Reveal } from "@/components/motion/reveal";
import { Company } from "@/types";
import { CompanyWebsiteCard } from "./company-website-card";

interface PartnersProductsProps {
  companiesPromise: Promise<Company[]>;
}

export default async function CompaniesWebsiteGrid({
  companiesPromise,
}: PartnersProductsProps) {
  const companies = await companiesPromise;

  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-4">
      {companies.map((company, i) => (
        <Reveal key={company.id} delay={Math.min(i, 8) * 0.05}>
          <CompanyWebsiteCard company={company} />
        </Reveal>
      ))}
    </div>
  );
}
