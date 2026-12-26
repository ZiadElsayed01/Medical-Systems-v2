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
      <div className="flex items-center justify-center h-screen text-gray-800 text-3xl">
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
        <h1 className="mb-4 text-4xl font-bold bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Products
        </h1>
        <ProductsSearchBar
          initialQuery={nameQuery}
          activeCompany={selectedCompany}
          shouldFocus={shouldFocus}
        />
        {selectedCompany && (
          <p className="text-sm text-slate-600 mb-4">
            Showing products for{" "}
            <span className="font-medium">{selectedCompany}</span>
          </p>
        )}
        {isPending ? (
          <ProductsGridSkeleton />
        ) : initialProducts.length === 0 ? (
          <div className="border border-slate-200 bg-white p-6">
            <p className="text-slate-600">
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
    <div className="bg-white p-4 h-fit border rounded-lg">
      <h2 className="text-xl uppercase font-semibold text-slate-700 mb-4">
        Filter by company
      </h2>
      <div className="flex flex-col gap-1 max-h-64 overflow-y-auto pr-1 scroll-smooth">
        <button
          onClick={() => onCompanyChange("")}
          className={`w-full cursor-pointer shrink-0 px-3 py-2 text-sm border rounded-md transition-colors text-left ${
            activeCompany === ""
              ? "bg-primary text-white border-primary"
              : "bg-white hover:bg-slate-50 border-slate-200"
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
              className={`w-full cursor-pointer shrink-0 px-3 py-2 text-sm border rounded-md transition-colors line-clamp-1 text-left ${
                isActive
                  ? "bg-primary text-white border-primary"
                  : "bg-white hover:bg-slate-50 border-slate-200"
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
