import { ProductsClient } from "@/components/website/products/products-client";
import ProductsSkeleton from "@/components/website/products/skeletons/products-skeleton";
import { getCompanies } from "@/lib/company-actions";
import { getProducts } from "@/lib/product-actions";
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
  const [productsPage, companies] = await Promise.all([
    getProducts(currentPage, 9, {
      companyName: selectedCompany || undefined,
      search: nameQuery || undefined,
    }),
    getCompanies(),
  ]);

  return (
    <ProductsClient
      initialProducts={productsPage.data}
      totalPages={Math.max(1, productsPage.meta.totalPages)}
      initialCompanies={companies}
      selectedCompany={selectedCompany}
      currentPage={productsPage.meta.page || currentPage}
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
