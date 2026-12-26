"use client";

import { Button } from "@/components/ui/button";
import { ProductPage } from "@/types/index";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ProductPagePaginationProps {
  productsPage: ProductPage;
  onPageChange: (page: number) => void;
  currentPage: number;
}

export function ProductPagePagination({
  productsPage,
  onPageChange,
  currentPage,
}: ProductPagePaginationProps) {
  const { totalPages, first, last } = productsPage;

  if (totalPages <= 1) {
    return null;
  }

  const handlePrevious = () => {
    if (!first) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (!last) {
      onPageChange(currentPage + 1);
    }
  };

  const handlePageClick = (page: number) => {
    onPageChange(page);
  };

  const getVisiblePages = () => {
    const pages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 0; i < totalPages; i++) {
        pages.push(i);
      }
    } else {
      const start = Math.max(0, currentPage - 2);
      const end = Math.min(totalPages, start + maxVisible);

      for (let i = start; i < end; i++) {
        pages.push(i);
      }
    }

    return pages;
  };

  return (
    <div className="flex items-center justify-center py-4 gap-2 mt-8">
      <Button
        variant="outline"
        size="sm"
        onClick={handlePrevious}
        disabled={first}
        className="flex items-center gap-1"
      >
        <ChevronLeft className="h-4 w-4" />
        Previous
      </Button>

      <div className="flex items-center gap-1">
        {getVisiblePages().map((page) => (
          <Button
            key={page}
            variant={page === currentPage ? "default" : "outline"}
            size="sm"
            onClick={() => handlePageClick(page)}
            className="min-w-[40px]"
          >
            {page + 1}
          </Button>
        ))}
      </div>

      <Button
        variant="outline"
        size="sm"
        onClick={handleNext}
        disabled={last}
        className="flex items-center gap-1"
      >
        Next
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
}
