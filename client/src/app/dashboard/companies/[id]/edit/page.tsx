import { CompanyForm } from "@/components/dashboard/companies";
import CompanyFormSkeleton from "@/components/dashboard/companies/skeletons/company-form-skeleton";
import { getCompaniesById } from "@/lib/company-actions";
import { Suspense } from "react";
import { notFound } from "next/navigation";

// Force dynamic rendering
export const dynamic = "force-dynamic";

interface EditCompanyPageProps {
  params: Promise<{ id: string }>;
}

async function EditCompanyContent({ id }: { id: string }) {
  const company = await getCompaniesById({ id });

  if (!company) {
    notFound();
  }

  return <CompanyForm mode="edit" companyPromise={Promise.resolve(company)} />;
}

export default async function EditCompanyPage({
  params,
}: EditCompanyPageProps) {
  const { id } = await params;

  return (
    <Suspense fallback={<CompanyFormSkeleton />}>
      <EditCompanyContent id={id} />
    </Suspense>
  );
}
