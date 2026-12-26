import Link from "next/link";
import { buildProductsHref } from "./products-routing";
import { Company } from "@/types";
import { Card } from "@/components/ui/card";

interface CompanyFilterAsideProps {
  companies: Company[];
  activeCompany?: string;
  /** Current product name search — kept when switching company */
  searchQuery?: string;
}

export function CompanyFilterAside({
  companies,
  activeCompany,
  searchQuery = "",
}: CompanyFilterAsideProps) {
  const active = activeCompany?.trim() || "";
  const q = searchQuery.trim() || undefined;

  return (
    <Card className=" bg-white p-4 h-fit">
      <h2 className="text-xl uppercase font-semibold text-slate-700">
        Filter by company
      </h2>
      <div className="scrollbar-none flex flex-col gap-1 max-h-72 overflow-y-auto scroll-smooth">
        <Link
          href={buildProductsHref({ company: null, page: 1, q })}
          className={[
            "w-full shrink-0 px-3 py-2 text-sm border rounded-md transition-colors",
            active === ""
              ? "bg-primary text-white border-primary"
              : "bg-white hover:bg-slate-50 border-slate-200",
          ].join(" ")}
        >
          All companies
        </Link>

        {companies.map((company) => {
          const isActive = company.name === active;
          return (
            <Link
              key={company.id}
              href={buildProductsHref({ company: company.name, page: 1, q })}
              className={[
                "w-full shrink-0 px-3 py-2 text-sm border rounded-md transition-colors line-clamp-1",
                isActive
                  ? "bg-primary text-white border-primary"
                  : "bg-white hover:bg-slate-50 border-slate-200",
              ].join(" ")}
              title={company.name}
            >
              {company.name}
            </Link>
          );
        })}
      </div>
    </Card>
  );
}
