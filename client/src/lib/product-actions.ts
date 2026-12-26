"use server";

import {
  ApiClientError,
  apiFetch,
  apiFetchPaginated,
  UPLOAD_TIMEOUT_MS,
} from "@/lib/api/client";
import type {
  CreateHeroPhotoRequest,
  CreateProductFileRequest,
  CreateProductImageRequest,
  CreateProductRequest,
  DashboardStats,
  HeroPhoto,
  Product,
  ProductFile,
  ProductFilePreview,
  ProductImage,
  ProductPage,
  ProductQueryParams,
  UpdateProductRequest,
} from "@/types";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";

async function getAuthToken() {
  const cookieStore = await cookies();
  return cookieStore.get("token")?.value;
}

function revalidateProductPaths() {
  revalidatePath("/(website)", "layout");
  revalidatePath("/", "page");
  revalidatePath("/dashboard", "layout");
  revalidatePath("/dashboard/companies");
  revalidatePath("/dashboard/products");
  revalidatePath("/(website)/products");
}

const EMPTY_PRODUCT_PAGE: ProductPage = {
  data: [],
  meta: {
    page: 1,
    limit: 12,
    totalItems: 0,
    totalPages: 0,
    hasNextPage: false,
    hasPrevPage: false,
  },
};

/* ===========================
Dashboard Stats
=========================== */

export async function getDashboardStats(): Promise<DashboardStats> {
  try {
    return await apiFetch<DashboardStats>("/stats", {
      cache: "no-store",
    });
  } catch (err) {
    console.error("Fetch dashboard stats error:", err);
    return {
      totalProducts: 0,
      totalCompanies: 0,
      totalBestSellers: 0,
      totalHeroMedia: 0,
      productsByStatus: {
        AVAILABLE: 0,
        OUT_OF_STOCK: 0,
        DISCONTINUED: 0,
      },
      productsPerCompany: [],
    };
  }
}

/* ===========================
Products
=========================== */

export async function getProducts(
  page = 1,
  limit = 12,
  filters?: Omit<ProductQueryParams, "page" | "limit">,
): Promise<ProductPage> {
  const params = new URLSearchParams({
    page: String(Math.max(1, page)),
    limit: String(Math.min(100, Math.max(1, limit))),
  });

  if (filters?.search?.trim()) params.set("search", filters.search.trim());
  if (filters?.companyId) params.set("companyId", filters.companyId);
  if (filters?.companyName?.trim())
    params.set("companyName", filters.companyName.trim());
  if (filters?.isBestSeller !== undefined)
    params.set("isBestSeller", String(filters.isBestSeller));
  if (filters?.status) params.set("status", filters.status);
  if (filters?.sort) params.set("sort", filters.sort);

  try {
    return await apiFetchPaginated<Product>(`/products?${params.toString()}`, {
      cache: "no-store",
    });
  } catch (err) {
    console.error("Fetch products error:", err);
    return EMPTY_PRODUCT_PAGE;
  }
}

export async function getAllProducts(params?: {
  page?: number;
  limit?: number;
  size?: number;
  search?: string;
  companyName?: string;
  isBestSeller?: boolean;
}): Promise<ProductPage> {
  return getProducts(params?.page ?? 1, params?.limit ?? params?.size ?? 100, {
    search: params?.search,
    companyName: params?.companyName,
    isBestSeller: params?.isBestSeller,
  });
}

export async function getBestSellerProducts(limit = 20): Promise<ProductPage> {
  return getProducts(1, limit, { isBestSeller: true });
}

export async function getProduct(id: string): Promise<Product> {
  try {
    return await apiFetch<Product>(`/products/${id}`, {
      cache: "no-store",
    });
  } catch (err) {
    if (err instanceof ApiClientError && (err.status === 404 || err.status === 400)) {
      notFound();
    }
    throw err;
  }
}

export async function getRelatedProducts(
  id: string,
  limit = 6,
): Promise<Product[]> {
  try {
    return await apiFetch<Product[]>(`/products/${id}/related?limit=${limit}`, {
      cache: "no-store",
    });
  } catch (err) {
    console.error("Fetch related products error:", err);
    return [];
  }
}

export async function createProduct(
  productData: CreateProductRequest,
): Promise<Product> {
  const token = await getAuthToken();

  const created = await apiFetch<Product>("/products", {
    method: "POST",
    token,
    body: JSON.stringify(productData),
  });

  revalidateProductPaths();
  return created;
}

export async function updateProduct(
  id: string,
  productData: UpdateProductRequest,
): Promise<Product> {
  const token = await getAuthToken();

  try {
    const updated = await apiFetch<Product>(`/products/${id}`, {
      method: "PUT",
      token,
      body: JSON.stringify(productData),
    });

    revalidateProductPaths();
    return updated;
  } catch (err) {
    if (err instanceof ApiClientError && err.status === 404) {
      notFound();
    }
    throw err;
  }
}

export async function deleteProduct(id: string): Promise<void> {
  const token = await getAuthToken();

  await apiFetch(`/products/${id}`, {
    method: "DELETE",
    token,
  });

  revalidateProductPaths();
}

/* ===========================
Product Images
=========================== */

export async function getProductImages(): Promise<ProductImage[]> {
  try {
    return await apiFetch<ProductImage[]>("/product-images", {
      cache: "no-store",
    });
  } catch {
    return [];
  }
}

export async function getProductImage(id: string): Promise<ProductImage> {
  try {
    return await apiFetch<ProductImage>(`/product-images/${id}`, {
      cache: "no-store",
    });
  } catch (err) {
    if (err instanceof ApiClientError && err.status === 404) {
      notFound();
    }
    throw err;
  }
}

export async function createProductImage(
  imageData: CreateProductImageRequest,
): Promise<ProductImage> {
  const token = await getAuthToken();

  const formData = new FormData();
  formData.append("productId", imageData.productId);
  formData.append("imageBlob", imageData.imageBlob);

  const created = await apiFetch<ProductImage>("/product-images", {
    method: "POST",
    token,
    body: formData,
    timeoutMs: UPLOAD_TIMEOUT_MS,
  });

  revalidateProductPaths();
  return created;
}

export async function deleteProductImage(id: string): Promise<void> {
  const token = await getAuthToken();

  try {
    await apiFetch(`/product-images/${id}`, {
      method: "DELETE",
      token,
    });
  } catch (err) {
    if (err instanceof ApiClientError && err.status === 404) {
      notFound();
    }
    throw err;
  }

  revalidateProductPaths();
}

/* ===========================
Product Files
=========================== */

export async function getProductFiles(
  productId: string,
): Promise<ProductFilePreview[]> {
  try {
    return await apiFetch<ProductFilePreview[]>(
      `/product-files/product/${productId}`,
      { cache: "no-store" },
    );
  } catch {
    return [];
  }
}

export async function createProductFile(
  fileData: CreateProductFileRequest,
): Promise<ProductFile> {
  const token = await getAuthToken();

  const formData = new FormData();
  formData.append("productId", fileData.productId);
  formData.append("name", fileData.name);
  formData.append("fileBlob", fileData.fileBlob);

  const created = await apiFetch<ProductFile>("/product-files", {
    method: "POST",
    token,
    body: formData,
    timeoutMs: UPLOAD_TIMEOUT_MS,
  });

  revalidateProductPaths();
  return created;
}

export async function deleteProductFile(id: string): Promise<void> {
  const token = await getAuthToken();

  await apiFetch(`/product-files/${id}`, {
    method: "DELETE",
    token,
  });

  revalidateProductPaths();
}

export async function uploadProductSpecificationImage(
  productId: string,
  specificationImage: File,
): Promise<Product> {
  const token = await getAuthToken();

  const formData = new FormData();
  formData.append("file", specificationImage);

  const updated = await apiFetch<Product>(
    `/products/${productId}/specification-image`,
    {
      method: "PUT",
      token,
      body: formData,
      timeoutMs: UPLOAD_TIMEOUT_MS,
    },
  );

  revalidateProductPaths();
  return updated;
}

/* ===========================
Hero Photos
=========================== */

export async function getHeroPhotos(): Promise<HeroPhoto[]> {
  try {
    return await apiFetch<HeroPhoto[]>("/hero-photos", {
      next: {
        revalidate: 300,
        tags: ["hero-photos"],
      },
    });
  } catch (error) {
    console.error("Fetch hero photos error:", error);
    return [];
  }
}

export async function createHeroPhoto(
  imageData: CreateHeroPhotoRequest,
): Promise<HeroPhoto> {
  const token = await getAuthToken();

  const formData = new FormData();
  formData.append("file", imageData.media);

  const created = await apiFetch<HeroPhoto>("/hero-photos", {
    method: "POST",
    token,
    body: formData,
    timeoutMs: UPLOAD_TIMEOUT_MS,
  });

  revalidateProductPaths();
  return created;
}

export async function deleteHeroPhoto(id: string): Promise<void> {
  const token = await getAuthToken();

  await apiFetch(`/hero-photos/${id}`, {
    method: "DELETE",
    token,
  });

  revalidateProductPaths();
}
