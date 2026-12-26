"use client";
import { Input } from "@/components/ui/input";
import { deleteProduct, getProducts } from "@/lib/product-actions";
import { ProductPage } from "@/types/index";
import { Search } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import { ProductCard } from "./product-card";
import { ProductPagePagination } from "./product-page-pagination";

interface ProductGridProps {
  productsPage: ProductPage | null;
  currentPage?: number;
  onPageChange?: (page: number) => void;
  refetch?: () => void;
}

export function ProductGrid({
  productsPage,
  currentPage: externalCurrentPage = 0,
  onPageChange: externalOnPageChange,
  refetch,
}: ProductGridProps) {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const [nameSearch, setNameSearch] = useState("");

  // Use external props directly when provided, fallback to internal state
  const currentPage = externalOnPageChange
    ? externalCurrentPage
    : externalCurrentPage;
  const productsData = productsPage;

  const filtered = useMemo(() => {
    if (!productsData) return [];
    const q = nameSearch.trim().toLowerCase();
    if (!q) return productsData.content;
    return productsData.content.filter((p) => p.name.toLowerCase().includes(q));
  }, [productsData, nameSearch]);

  const handlePageChange = async (page: number) => {
    if (externalOnPageChange) {
      // Use external handler when provided (from parent component)
      externalOnPageChange(page);
    } else {
      // Fallback to internal handling when no external handler
      try {
        await getProducts(page, 12);
        // This would need state management, but since we're using external props, we rely on parent
        console.log("Page changed to:", page);
      } catch (err) {
        console.error("Failed to load products:", err);
        toast.error("Failed to load products");
      }
    }
    // Scroll to top when page changes
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleViewProduct = (id: number) => {
    router.push(`/dashboard/products/${id}`);
  };

  const handleEditProduct = (id: number) => {
    router.push(`/dashboard/products/${id}/edit`);
  };

  const handleDeleteProduct = async (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?",
    );
    if (!confirmed) return;

    try {
      await deleteProduct(id.toString());
      toast.success("Product deleted successfully");

      // Use refetch to get updated data from server
      if (refetch) {
        refetch();
      }

      // If current page is now empty and not the first page, go to previous page
      if (
        productsData &&
        productsData.content.length === 1 &&
        currentPage > 0
      ) {
        handlePageChange(currentPage - 1);
      }
    } catch (error) {
      console.error("Error deleting product:", error);
      toast.error("Failed to delete product");
    }
  };

  if (!productsData || productsData.content.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No products found</p>
      </div>
    );
  }

  const searchField = (
    <div className="relative max-w-md">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        type="search"
        placeholder="Search by product name…"
        value={nameSearch}
        onChange={(e) => setNameSearch(e.target.value)}
        className="pl-9"
        aria-label="Search products by name"
      />
    </div>
  );

  if (filtered.length === 0) {
    return (
      <div className="space-y-4">
        {searchField}
        <p className="text-center text-gray-500 text-lg py-8">
          No products match &quot;{nameSearch.trim()}&quot;.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {searchField}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((product, i) =>
          reduceMotion ? (
            <ProductCard
              key={product.id}
              product={product}
              onView={handleViewProduct}
              onEdit={handleEditProduct}
              onDelete={handleDeleteProduct}
            />
          ) : (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.35,
                delay: Math.min(i, 11) * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <ProductCard
                product={product}
                onView={handleViewProduct}
                onEdit={handleEditProduct}
                onDelete={handleDeleteProduct}
              />
            </motion.div>
          ),
        )}
      </div>
      <ProductPagePagination
        productsPage={productsData!}
        onPageChange={handlePageChange}
        currentPage={currentPage}
      />
    </div>
  );
}
