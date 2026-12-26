import { CompanyCard } from "./company-card";
import { Company } from "@/types";

interface CompanyGridProps {
  companies: Company[];
}

export function CompanyGrid({ companies }: CompanyGridProps) {
  if (companies.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-input bg-white py-16 text-center">
        <p className="text-lg text-muted-foreground">
          No Companies Found, Please Add One
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {companies.map((company) => (
        <CompanyCard key={company.id} company={company} />
      ))}
    </div>
  );
}
