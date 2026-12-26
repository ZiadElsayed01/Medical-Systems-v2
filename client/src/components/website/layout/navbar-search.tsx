"use client";

import { apiFetchPaginated } from "@/lib/api/client";
import { toImageSrc } from "@/lib/media";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";
import { Loader2, Package, Search, Star, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

interface CachedResult {
  items: Product[];
  total: number;
}

interface NavbarSearchProps {
  className?: string;
  autoFocus?: boolean;
  onSelect?: () => void;
}

const MAX_DROPDOWN_RESULTS = 6;
const DEBOUNCE_MS = 250;

export function NavbarSearch({
  className,
  autoFocus = false,
  onSelect,
}: NavbarSearchProps) {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const cacheRef = useRef<Map<string, CachedResult>>(new Map());

  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [totalItems, setTotalItems] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    if (autoFocus) {
      inputRef.current?.focus();
    }
  }, [autoFocus]);

  // Close dropdown on outside click
  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, []);

  // Debounced search with AbortController & session cache
  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setResults([]);
      setTotalItems(0);
      setIsLoading(false);
      setActiveIndex(-1);
      return;
    }

    const cacheKey = trimmed.toLowerCase();
    const cached = cacheRef.current.get(cacheKey);
    if (cached) {
      setResults(cached.items);
      setTotalItems(cached.total);
      setIsLoading(false);
      setActiveIndex(-1);
      return;
    }

    const controller = new AbortController();
    setIsLoading(true);

    const timer = setTimeout(async () => {
      try {
        const params = new URLSearchParams({
          search: trimmed,
          page: "1",
          limit: String(MAX_DROPDOWN_RESULTS),
        });
        const res = await apiFetchPaginated<Product>(
          `/products?${params.toString()}`,
          { signal: controller.signal, cache: "no-store" },
        );

        if (!controller.signal.aborted) {
          cacheRef.current.set(cacheKey, {
            items: res.data,
            total: res.meta.totalItems,
          });
          setResults(res.data);
          setTotalItems(res.meta.totalItems);
          setActiveIndex(-1);
        }
      } catch {
        if (!controller.signal.aborted) {
          setResults([]);
          setTotalItems(0);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }, DEBOUNCE_MS);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const handleSelectProduct = (productId: string) => {
    setIsOpen(false);
    setQuery("");
    setActiveIndex(-1);
    onSelect?.();
    router.push(`/products/${productId}`);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      setIsOpen(false);
      inputRef.current?.blur();
      return;
    }

    if (!isOpen || results.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? results.length - 1 : prev - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = results[activeIndex >= 0 ? activeIndex : 0];
      if (target) {
        handleSelectProduct(target.id);
      }
    }
  };

  const trimmedQuery = query.trim();
  const showDropdown = isOpen && trimmedQuery.length > 0;

  return (
    <div ref={containerRef} className={cn("relative w-72", className)}>
      <div
        className={cn(
          "flex h-10 items-center gap-2 rounded-md border bg-background px-3 text-sm transition-colors",
          "hover:border-primary focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15",
        )}
      >
        <Search
          className="size-4 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded={showDropdown}
          aria-controls="navbar-search-listbox"
          aria-autocomplete="list"
          aria-label="Search products"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => {
            if (trimmedQuery) setIsOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder="Search products..."
          autoComplete="off"
          className="h-full w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
        />
        {isLoading ? (
          <Loader2 className="size-4 shrink-0 animate-spin text-muted-foreground" />
        ) : query ? (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setResults([]);
              setTotalItems(0);
              setIsOpen(false);
              inputRef.current?.focus();
            }}
            aria-label="Clear search"
            className="rounded-sm p-0.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        ) : null}
      </div>

      {showDropdown && (
        <div
          id="navbar-search-listbox"
          role="listbox"
          className="absolute left-0 right-0 top-full z-50 mt-2 w-full min-w-80 overflow-hidden rounded-lg border bg-white shadow-xl"
        >
          {isLoading && results.length === 0 ? (
            <div className="flex items-center justify-center gap-2 px-4 py-6 text-sm text-muted-foreground">
              <Loader2 className="size-4 animate-spin" />
              Searching...
            </div>
          ) : results.length === 0 ? (
            <div className="px-4 py-6 text-center text-sm text-muted-foreground">
              No products found for &ldquo;{trimmedQuery}&rdquo;
            </div>
          ) : (
            <>
              <div className="border-b bg-slate-50/80 px-3 py-1.5 text-xs font-medium text-slate-500">
                {totalItems === 1
                  ? "1 product found"
                  : `${totalItems} products found`}
              </div>
              <ul className="max-h-80 divide-y divide-slate-100 overflow-y-auto">
                {results.map((product, index) => {
                  const thumb = toImageSrc(
                    product.moreViews?.[0]?.imageUrl ??
                      product.specificationImageUrl,
                  );
                  const isHighlighted = index === activeIndex;

                  return (
                    <li
                      key={product.id}
                      role="option"
                      aria-selected={isHighlighted}
                    >
                      <Link
                        href={`/products/${product.id}`}
                        onClick={() => {
                          setIsOpen(false);
                          setQuery("");
                          onSelect?.();
                        }}
                        onMouseEnter={() => setActiveIndex(index)}
                        className={cn(
                          "flex items-center gap-3 px-3 py-2.5 transition-colors",
                          isHighlighted ? "bg-slate-100" : "hover:bg-slate-50",
                        )}
                      >
                        <div className="relative flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-md border bg-slate-50">
                          {thumb ? (
                            <Image
                              src={thumb}
                              alt={product.name}
                              fill
                              sizes="44px"
                              className="object-cover"
                            />
                          ) : (
                            <Package className="size-5 text-slate-400" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <p className="truncate text-sm font-medium text-slate-900">
                              {product.name}
                            </p>
                            {product.isBestSeller && (
                              <Star className="size-3.5 shrink-0 fill-amber-400 text-amber-500" />
                            )}
                          </div>
                          <p className="truncate text-xs text-slate-500">
                            {product.companyName}
                          </p>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  );
}
