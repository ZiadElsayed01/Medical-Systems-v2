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
    // Centered wrap keeps a short last row symmetrical.
    <div className="flex flex-wrap justify-center gap-6">
      {companies.map((company, i) => (
        <Reveal
          key={company.id}
          delay={Math.min(i, 8) * 0.05}
          className="w-full sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4.5rem)/4)]"
        >
          <CompanyWebsiteCard company={company} />
        </Reveal>
      ))}
    </div>
  );
}
