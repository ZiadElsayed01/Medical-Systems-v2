"use client";

import { apiFetch, apiFetchPaginated } from "@/lib/api/client";
import type { Product, ProductPage } from "@/types";
import { useCallback, useEffect, useState } from "react";

export function useProducts(page = 1, limit = 12, search = "") {
  const [productsPage, setProductsPage] = useState<ProductPage | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const fetchProducts = useCallback(
    async (signal?: AbortSignal) => {
      try {
        setLoading(true);
        setError(null);
        const params = new URLSearchParams({
          page: String(Math.max(1, page)),
          limit: String(Math.max(1, limit)),
        });
        if (search.trim()) {
          params.set("search", search.trim());
        }

        const result = await apiFetchPaginated<Product>(
          `/products?${params.toString()}`,
          { cache: "no-store", signal },
        );

        if (!signal?.aborted) {
          setProductsPage(result);
        }
      } catch (err) {
        if (signal?.aborted) return;
        setError(
          err instanceof Error ? err.message : "Failed to fetch products",
        );
        console.error("Fetch products error:", err);
      } finally {
        if (!signal?.aborted) {
          setLoading(false);
        }
      }
    },
    [page, limit, search],
  );

  useEffect(() => {
    const controller = new AbortController();
    void fetchProducts(controller.signal);
    return () => controller.abort();
  }, [fetchProducts, reloadKey]);

  const refetch = () => {
    setReloadKey((k) => k + 1);
  };

  const addProduct = (newProduct: Product) => {
    setProductsPage((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        data: [newProduct, ...prev.data],
        meta: {
          ...prev.meta,
          totalItems: prev.meta.totalItems + 1,
        },
      };
    });
  };

  const updateProduct = (updatedProduct: Product) => {
    setProductsPage((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        data: prev.data.map((product) =>
          product.id === updatedProduct.id ? updatedProduct : product,
        ),
      };
    });
  };

  const deleteProduct = (productId: string) => {
    setProductsPage((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        data: prev.data.filter((product) => product.id !== productId),
        meta: {
          ...prev.meta,
          totalItems: Math.max(0, prev.meta.totalItems - 1),
        },
      };
    });
  };

  return {
    productsPage,
    loading,
    error,
    refetch,
    addProduct,
    updateProduct,
    deleteProduct,
  };
}

export function useProduct(id: string) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!id) return;
    const controller = new AbortController();

    const run = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await apiFetch<Product>(`/products/${id}`, {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!controller.signal.aborted) {
          setProduct(data);
        }
      } catch (err) {
        if (controller.signal.aborted) return;
        setError(
          err instanceof Error ? err.message : "Failed to fetch product",
        );
        console.error("Fetch product error:", err);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    void run();
    return () => controller.abort();
  }, [id, reloadKey]);

  const refetch = () => {
    if (id) setReloadKey((k) => k + 1);
  };

  return {
    product,
    loading,
    error,
    refetch,
  };
}
