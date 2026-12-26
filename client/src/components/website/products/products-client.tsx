"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Building2, Check, RotateCcw } from "lucide-react";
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
  const hasFilter = Boolean(activeCompany);

  return (
    <aside className="h-fit overflow-hidden rounded-2xl border border-border bg-white shadow-xs lg:sticky lg:top-24">
      <div className="flex items-center justify-between gap-2 border-b border-border bg-muted/40 px-4 py-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Building2 className="size-4" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-base font-semibold leading-tight text-foreground">
              Filter by company
            </h2>
            <p className="text-xs text-muted-foreground">
              {companies.length} partners
            </p>
          </div>
        </div>

        {hasFilter && (
          <button
            type="button"
            onClick={() => onCompanyChange("")}
            className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
            title="Reset filter"
          >
            <RotateCcw className="size-3" />
            Reset
          </button>
        )}
      </div>

      <div className="scrollbar-none flex max-h-72 flex-col gap-1 overflow-y-auto scroll-smooth p-2.5 lg:max-h-[calc(100vh-14rem)]">
        <button
          type="button"
          onClick={() => onCompanyChange("")}
          className={`flex w-full shrink-0 cursor-pointer items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-all ${
            activeCompany === ""
              ? "bg-primary text-white shadow-xs"
              : "text-foreground/85 hover:bg-accent hover:text-primary"
          }`}
        >
          <span>All companies</span>
          {activeCompany === "" && (
            <Check className="size-4 shrink-0" aria-hidden="true" />
          )}
        </button>

        {companies.map((company) => {
          const isActive = company.name === activeCompany;
          return (
            <button
              type="button"
              key={company.id}
              onClick={() => onCompanyChange(company.name)}
              className={`flex w-full shrink-0 cursor-pointer items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-all ${
                isActive
                  ? "bg-primary text-white shadow-xs"
                  : "text-foreground/85 hover:bg-accent hover:text-primary"
              }`}
              title={company.name}
            >
              <span className="truncate">{company.name}</span>
              {isActive && (
                <Check className="size-4 shrink-0" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>
    </aside>
  );
}
