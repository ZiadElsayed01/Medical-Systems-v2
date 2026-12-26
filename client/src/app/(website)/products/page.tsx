import { ProductsClient } from "@/components/website/products/products-client";
import ProductsSkeleton from "@/components/website/products/skeletons/products-skeleton";
import { getCompanies } from "@/lib/company-actions";
import { getAllProducts } from "@/lib/product-actions";
import { Suspense } from "react";

// Disable Next.js caching for this page
export const dynamic = "force-dynamic";

interface ProductsPageProps {
  searchParams: Promise<{
    company?: string;
    page?: string;
    q?: string;
    focus?: string;
  }>;
}

interface ProductsResultsProps {
  selectedCompany: string;
  currentPage: number;
  nameQuery: string;
  shouldFocus: boolean;
}

async function ProductsResults({
  selectedCompany,
  currentPage,
  nameQuery,
  shouldFocus,
}: ProductsResultsProps) {
  const products = await getAllProducts({
    page: currentPage - 1,
    size: 100,
  });
  const companies = await getCompanies();

  return (
    <ProductsClient
      initialProducts={products.content}
      initialCompanies={companies}
      selectedCompany={selectedCompany}
      currentPage={currentPage}
      nameQuery={nameQuery}
      shouldFocus={shouldFocus}
    />
  );
}

export default async function Products({ searchParams }: ProductsPageProps) {
  const sp = await searchParams;
  const selectedCompany = sp.company?.trim() || "";
  const nameQuery = sp.q?.trim() || "";
  const requestedPage = Number(sp.page || "1");
  const currentPage =
    Number.isFinite(requestedPage) && requestedPage > 0 ? requestedPage : 1;

  return (
    <Suspense fallback={<ProductsSkeleton />}>
      <ProductsResults
        selectedCompany={selectedCompany}
        currentPage={currentPage}
        nameQuery={nameQuery}
        shouldFocus={sp.focus === "true"}
      />
    </Suspense>
  );
}
