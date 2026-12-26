"use client";

import { useState } from "react";
import { ProductCard } from "@/components/shared/product-card";
import { ProductsPageLayout } from "@/components/website/products/products-page-layout";
import { ProductsPagination } from "@/components/website/products/products-pagination";
import { ProductsSearchBar } from "@/components/website/products/products-search-bar";
import { ProductsGridSkeleton } from "@/components/website/products/skeletons/products-grid-skeleton";
import { Product, Company } from "@/types";

interface ProductsClientProps {
  initialProducts: Product[];
  initialCompanies: Company[];
  selectedCompany: string;
  currentPage: number;
  nameQuery: string;
  shouldFocus: boolean;
}

export function ProductsClient({
  initialProducts,
  initialCompanies,
  selectedCompany,
  currentPage,
  nameQuery,
  shouldFocus,
}: ProductsClientProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [products] = useState(initialProducts);
  const [companies] = useState(initialCompanies);
  const [activeCompany, setActiveCompany] = useState(selectedCompany);
  const pageSize = 9;
  const qLower = nameQuery.trim().toLowerCase();

  let filtered = activeCompany
    ? products.filter((p) => p.companyName === activeCompany)
    : products;

  if (qLower) {
    filtered = filtered.filter((p) => p.name.toLowerCase().includes(qLower));
  }

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const start = (safePage - 1) * pageSize;
  const pageItems = filtered.slice(start, start + pageSize);

  // Simulate loading state when company changes
  const handleCompanyChange = (company: string) => {
    setIsLoading(true);
    setActiveCompany(company);
    // Simulate network delay for demo purposes
    setTimeout(() => {
      setIsLoading(false);
    }, 300);
  };

  if (products.length === 0) {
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
          companies={companies}
          activeCompany={activeCompany}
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
          activeCompany={activeCompany}
          shouldFocus={shouldFocus}
        />
        {activeCompany && (
          <p className="text-sm text-slate-600 mb-4">
            Showing products for{" "}
            <span className="font-medium">{activeCompany}</span>
          </p>
        )}
        {isLoading ? (
          <ProductsGridSkeleton />
        ) : pageItems.length === 0 ? (
          <div className="border border-slate-200 bg-white p-6">
            <p className="text-slate-600">
              {qLower ? "No products match that name." : "No products found."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pageItems.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
        <ProductsPagination
          currentPage={safePage}
          totalPages={totalPages}
          company={activeCompany || undefined}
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
  const handleCompanyClick = (companyName: string) => {
    onCompanyChange(companyName);
    // Update URL without full page reload
    const url = new URL(window.location.href);
    if (companyName) {
      url.searchParams.set("company", companyName);
    } else {
      url.searchParams.delete("company");
    }
    url.searchParams.set("page", "1");
    window.history.pushState({}, "", url.toString());
  };

  return (
    <div className="bg-white p-4 h-fit border rounded-lg">
      <h2 className="text-xl uppercase font-semibold text-slate-700 mb-4">
        Filter by company
      </h2>
      <div className="flex flex-col gap-1 max-h-64 overflow-y-auto pr-1 scroll-smooth">
        <button
          onClick={() => handleCompanyClick("")}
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
              onClick={() => handleCompanyClick(company.name)}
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
