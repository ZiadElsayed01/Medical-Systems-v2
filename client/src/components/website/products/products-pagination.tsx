import Link from "next/link";
import { buildProductsHref } from "./products-routing";

function clampPage(page: number, totalPages: number) {
  if (Number.isNaN(page) || page < 1) return 1;
  if (page > totalPages) return totalPages;
  return page;
}

function getPages(current: number, total: number) {
  // Simple compact window: 1 ... (current-1,current,current+1) ... total
  const pages = new Set<number>([1, total, current - 1, current, current + 1]);
  return [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
}

interface ProductsPaginationProps {
  currentPage: number;
  totalPages: number;
  company?: string;
  searchQuery?: string;
}

export function ProductsPagination({
  currentPage,
  totalPages,
  company,
  searchQuery = "",
}: ProductsPaginationProps) {
  const q = searchQuery.trim() || undefined;
  if (totalPages <= 1) return null;

  const safeCurrent = clampPage(currentPage, totalPages);
  const pages = getPages(safeCurrent, totalPages);

  return (
    <nav className="flex items-center justify-center gap-2 mt-10">
      <Link
        href={buildProductsHref({ company, page: safeCurrent - 1, q })}
        aria-disabled={safeCurrent <= 1}
        className={[
          "grid h-10 place-items-center rounded-lg border px-4 text-sm font-medium",
          safeCurrent <= 1
            ? "pointer-events-none opacity-50"
            : "hover:border-primary hover:text-primary",
        ].join(" ")}
      >
        Prev
      </Link>

      {pages.map((p, idx) => {
        const prev = pages[idx - 1];
        const showDots = prev && p - prev > 1;

        return (
          <span key={p} className="flex items-center gap-2">
            {showDots && <span className="px-2 text-muted-foreground">…</span>}
            <Link
              href={buildProductsHref({ company, page: p, q })}
              className={[
                "grid size-10 place-items-center rounded-lg border text-sm font-medium",
                p === safeCurrent
                  ? "border-primary bg-primary text-white"
                  : "hover:border-primary hover:text-primary",
              ].join(" ")}
            >
              {p}
            </Link>
          </span>
        );
      })}

      <Link
        href={buildProductsHref({ company, page: safeCurrent + 1, q })}
        aria-disabled={safeCurrent >= totalPages}
        className={[
          "grid h-10 place-items-center rounded-lg border px-4 text-sm font-medium",
          safeCurrent >= totalPages
            ? "pointer-events-none opacity-50"
            : "hover:border-primary hover:text-primary",
        ].join(" ")}
      >
        Next
      </Link>
    </nav>
  );
}
