"use client";

import { CompanyGrid } from "@/components/dashboard/companies";
import { CompanySkeleton } from "@/components/dashboard/companies/skeletons/company-skeleton";
import { PageHeader } from "@/components/shared/page-header";
import { useCompanies } from "@/hooks/use-companies";

export default function CompaniesPage() {
  const { companies, loading, error } = useCompanies();

  if (error) {
    return (
      <div className="px-6 py-6 space-y-4 w-full">
        <PageHeader
          title="Companies"
          description="Manage your medical equipment suppliers and partners"
          addButtonHref="/dashboard/companies/add"
          addButtonText="Add Company"
        />
        <div className="text-red-500 text-center py-8">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="px-6 py-6 space-y-4 w-full">
      <PageHeader
        title="Companies"
        description="Manage your medical equipment suppliers and partners"
        addButtonHref="/dashboard/companies/add"
        addButtonText="Add Company"
      />
      {loading ? <CompanySkeleton /> : <CompanyGrid companies={companies} />}
    </div>
  );
}
