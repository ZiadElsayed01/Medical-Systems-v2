"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { ProductCard } from "@/components/shared/product-card";
import { ProductsPageLayout } from "@/components/website/products/products-page-layout";
import { ProductsPagination } from "@/components/website/products/products-pagination";
import { buildProductsHref } from "@/components/website/products/products-routing";
import { ProductsSearchBar } from "@/components/website/products/products-search-bar";
import { ProductsGridSkeleton } from "@/components/website/products/skeletons/products-grid-skeleton";
import { Product, Company } from "@/types";

interface ProductsClientProps {
  initialProducts: Product[];
  totalPages: number;
  initialCompanies: Company[];
  selectedCompany: string;
  currentPage: number;
  nameQuery: string;
  shouldFocus: boolean;
}

export function ProductsClient({
  initialProducts,
  totalPages,
  initialCompanies,
  selectedCompany,
  currentPage,
  nameQuery,
  shouldFocus,
}: ProductsClientProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const qLower = nameQuery.trim().toLowerCase();
  const safePage = Math.min(Math.max(1, currentPage), Math.max(1, totalPages));

  const handleCompanyChange = (company: string) => {
    startTransition(() => {
      router.push(
        buildProductsHref({
          company: company || null,
          q: nameQuery || null,
          page: 1,
        }),
      );
    });
  };

  if (initialProducts.length === 0 && !selectedCompany && !qLower) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-3xl font-semibold">
        No Products Found
      </div>
    );
  }

  return (
    <ProductsPageLayout
      aside={
        <CompanyFilterContent
          companies={initialCompanies}
          activeCompany={selectedCompany}
          onCompanyChange={handleCompanyChange}
        />
      }
    >
      <div>
        <h1 className="mb-6 text-4xl font-bold">
          Products
        </h1>
        <ProductsSearchBar
          initialQuery={nameQuery}
          activeCompany={selectedCompany}
          shouldFocus={shouldFocus}
        />
        {selectedCompany && (
          <p className="mb-4 text-sm text-muted-foreground">
            Showing products for{" "}
            <span className="font-medium">{selectedCompany}</span>
          </p>
        )}
        {isPending ? (
          <ProductsGridSkeleton />
        ) : initialProducts.length === 0 ? (
          <div className="rounded-xl border p-10 text-center">
            <p className="text-muted-foreground">
              {qLower ? "No products match that name." : "No products found."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {initialProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
        <ProductsPagination
          currentPage={safePage}
          totalPages={totalPages}
          company={selectedCompany || undefined}
          searchQuery={nameQuery}
        />
      </div>
    </ProductsPageLayout>
  );
}

// Separate component for the company filter to handle client-side interactions
function CompanyFilterContent({
  companies,
  activeCompany,
  onCompanyChange,
}: {
  companies: Company[];
  activeCompany?: string;
  onCompanyChange: (company: string) => void;
}) {
  return (
    <div className="h-fit rounded-xl border bg-white p-4 lg:sticky lg:top-24">
      <h2 className="mb-4 text-xl font-semibold">
        Filter by company
      </h2>
      <div className="flex max-h-64 flex-col gap-1 overflow-y-auto scroll-smooth pr-1 lg:max-h-96">
        <button
          onClick={() => onCompanyChange("")}
          className={`w-full shrink-0 cursor-pointer rounded-lg px-3 py-2.5 text-left text-[15px] font-medium transition-colors ${
            activeCompany === ""
              ? "bg-primary text-white"
              : "hover:bg-accent hover:text-primary"
          }`}
        >
          All companies
        </button>

        {companies.map((company) => {
          const isActive = company.name === activeCompany;
          return (
            <button
              key={company.id}
              onClick={() => onCompanyChange(company.name)}
              className={`w-full shrink-0 cursor-pointer truncate rounded-lg px-3 py-2.5 text-left text-[15px] font-medium transition-colors ${
                isActive
                  ? "bg-primary text-white"
                  : "hover:bg-accent hover:text-primary"
              }`}
              title={company.name}
            >
              {company.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
