"use client";

import { useState, useEffect, useCallback } from "react";
import { Product, ProductPage } from "@/types";

export function useProducts(page: number = 0, limit: number = 10) {
  const [productsPage, setProductsPage] = useState<ProductPage | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const pageableParams = new URLSearchParams({
        page: page.toString(),
        size: limit.toString(),
      });
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_API}/products?${pageableParams}`,
        {
          cache: "no-store",
          headers: {
            "Cache-Control": "no-cache, no-store, must-revalidate",
            Pragma: "no-cache",
            Expires: "0",
          },
        },
      );

      if (!response.ok) {
        throw new Error(`Failed to fetch products: ${response.status}`);
      }

      const data = await response.json();
      setProductsPage(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch products");
      console.error("Fetch products error:", err);
    } finally {
      setLoading(false);
    }
  }, [page, limit]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const refetch = () => {
    fetchProducts();
  };

  const addProduct = (newProduct: Product) => {
    setProductsPage((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        content: [newProduct, ...prev.content],
        totalElements: prev.totalElements + 1,
      };
    });
  };

  const updateProduct = (updatedProduct: Product) => {
    setProductsPage((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        content: prev.content.map((product) =>
          product.id === updatedProduct.id ? updatedProduct : product,
        ),
      };
    });
  };

  const deleteProduct = (productId: number) => {
    setProductsPage((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        content: prev.content.filter((product) => product.id !== productId),
        totalElements: prev.totalElements - 1,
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

  const fetchProduct = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_API}/products/${id}`,
        {
          cache: "no-store",
          headers: {
            "Cache-Control": "no-cache, no-store, must-revalidate",
            Pragma: "no-cache",
            Expires: "0",
          },
        },
      );

      if (!response.ok) {
        if (response.status === 404) {
          setProduct(null);
          return;
        }
        throw new Error(`Failed to fetch product: ${response.status}`);
      }

      const data = await response.json();
      setProduct(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch product");
      console.error("Fetch product error:", err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    if (id) {
      fetchProduct();
    }
  }, [fetchProduct, id]);

  const refetch = () => {
    if (id) {
      fetchProduct();
    }
  };

  return {
    product,
    loading,
    error,
    refetch,
  };
}
