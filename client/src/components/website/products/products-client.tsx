"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { ProductCard } from "@/components/shared/product-card";
import { ProductsPageLayout } from "@/components/website/products/products-page-layout";
import { ProductsPagination } from "@/components/website/products/products-pagination";
import { buildProductsHref } from "@/components/website/products/products-routing";
import { ProductsSearchBar } from "@/components/website/products/products-search-bar";
import { ProductsGridSkeleton } from "@/components/website/products/skeletons/products-grid-skeleton";
import { cn } from "@/lib/utils";
import { Product, Company } from "@/types";
import {
  Building2,
  Check,
  LayoutGrid,
  RotateCcw,
} from "lucide-react";
import Image from "next/image";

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
  const options = [
    { id: "all", name: "All companies", value: "", logo: "" },
    ...companies.map((company) => ({
      id: company.id,
      name: company.name,
      value: company.name,
      logo: (company.logoUrl as string) || "",
    })),
  ];

  return (
    // Vertical list beside the products on desktop, one swipeable row on mobile
    <div className="lg:sticky lg:top-24 lg:overflow-hidden lg:rounded-xl lg:border lg:bg-white">
      <div className="mb-3 flex items-center justify-between gap-2 lg:mb-0 lg:border-b lg:px-4 lg:py-3">
        <div>
          <h2 className="text-lg font-semibold leading-tight">
            Filter by company
          </h2>
          <p className="text-xs text-muted-foreground">
            {companies.length} partners
          </p>
        </div>
        {activeCompany && (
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
      <div className="scrollbar-none flex gap-2 overflow-x-auto pb-2 lg:max-h-[calc(100vh-14rem)] lg:flex-col lg:gap-1 lg:overflow-y-auto lg:p-2">
        {options.map(({ id, name, value, logo }) => {
          const isActive = value === (activeCompany ?? "");
          const Fallback = value ? Building2 : LayoutGrid;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onCompanyChange(value)}
              aria-pressed={isActive}
              className={cn(
                "flex shrink-0 cursor-pointer items-center gap-3 whitespace-nowrap rounded-full border py-1.5 pl-1.5 pr-4 text-left text-[15px] font-medium transition-colors lg:w-full lg:whitespace-normal lg:rounded-lg lg:border-transparent lg:p-2",
                isActive
                  ? "border-primary bg-accent text-primary"
                  : "hover:bg-accent hover:text-primary",
              )}
            >
              <span className="relative grid size-9 shrink-0 place-items-center overflow-hidden rounded-full border bg-white lg:rounded-md">
                {logo ? (
                  <Image
                    src={logo}
                    alt=""
                    fill
                    sizes="36px"
                    className="object-contain"
                  />
                ) : (
                  <Fallback className="size-4" strokeWidth={1.75} />
                )}
              </span>
              <span className="min-w-0 flex-1 leading-snug">{name}</span>
              {isActive && <Check className="hidden size-4 shrink-0 lg:block" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
