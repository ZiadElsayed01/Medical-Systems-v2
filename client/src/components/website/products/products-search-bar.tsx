"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { buildProductsHref } from "@/components/website/products/products-routing";
import { Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

interface ProductsSearchBarProps {
  /** Server-provided query for hydration after navigation */
  initialQuery?: string;
  /** Matches URL `company` — preserved when searching */
  activeCompany?: string;
  /** Whether to focus the input on mount */
  shouldFocus?: boolean;
}

export function ProductsSearchBar({
  initialQuery = "",
  activeCompany = "",
  shouldFocus = false,
}: ProductsSearchBarProps) {
  const router = useRouter();
  const [value, setValue] = useState(initialQuery);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setValue(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    if (shouldFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [shouldFocus]);

  const apply = (next: string) => {
    const q = next.trim() || null;
    const company = activeCompany.trim() || null;
    router.push(
      buildProductsHref({
        company,
        page: 1,
        q,
      }),
    );
  };

  return (
    <form
      className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center"
      onSubmit={(e) => {
        e.preventDefault();
        apply(value);
      }}
      role="search"
      aria-label="Search products by name"
    >
      <div className="relative flex-1">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden
        />
        <Input
          ref={inputRef}
          type="search"
          name="q"
          value={value}
          onChange={(e) => {
            const next = e.target.value;
            setValue(next);
            if (next.trim() === "") {
              apply("");
            }
          }}
          placeholder="Search by product name…"
          className="pl-10 pr-10"
          autoComplete="off"
        />
        {value ? (
          <button
            type="button"
            onClick={() => {
              setValue("");
              apply("");
            }}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 cursor-pointer text-muted-foreground hover:bg-accent hover:text-foreground"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </div>
      <Button type="submit" size="lg" className="shrink-0 sm:w-auto">
        Search
      </Button>
    </form>
  );
}
