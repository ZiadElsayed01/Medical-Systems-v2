"use client";

import { ProductGrid } from "@/components/dashboard/products";
import { useProducts } from "@/hooks/use-products";
import ProductGridSkeleton from "@/components/dashboard/products/skeletons/product-grid-skeleton";
import { PageHeader } from "@/components/shared/page-header";
import { useState } from "react";

// Disable Next.js caching for this page
export const dynamic = "force-dynamic";

export default function ProductsPage() {
  const [currentPage, setCurrentPage] = useState(0);
  const pageSize = 12;
  const { productsPage, loading, error, refetch } = useProducts(
    currentPage,
    pageSize,
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  if (error) {
    return (
      <div className="px-6 py-6 space-y-4 w-full">
        <PageHeader
          title="Products"
          description="Manage your medical equipment inventory"
          addButtonHref="/dashboard/products/add"
          addButtonText="Add Product"
        />
        <div className="text-red-500 text-center py-8">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="px-6 py-6 space-y-4 w-full">
      <PageHeader
        title="Products"
        description="Manage your medical equipment inventory"
        addButtonHref="/dashboard/products/add"
        addButtonText="Add Product"
      />

      {loading ? (
        <ProductGridSkeleton />
      ) : (
        <ProductGrid
          productsPage={productsPage}
          currentPage={currentPage}
          onPageChange={handlePageChange}
          refetch={refetch}
        />
      )}
    </div>
  );
}
