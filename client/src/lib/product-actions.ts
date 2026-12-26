"use server";

import {
  CreateProductFileRequest,
  CreateProductImageRequest,
  CreateProductRequest,
  Product,
  ProductFile,
  ProductFilePreview,
  ProductImage,
  ProductPage,
  UpdateProductRequest,
  HeroPhoto,
  CreateHeroPhotoRequest,
} from "@/types";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";

const API_URL = process.env.NEXT_PUBLIC_BASE_API;
const API_HERO_URL = process.env.NEXT_PUBLIC_LOGIN_BASE_API;

/* ===========================
Helpers
=========================== */

async function getAuthToken() {
  const cookieStore = await cookies();
  return cookieStore.get("token")?.value;
}

async function safeFetch<T>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url, {
      cache: "no-store",
      headers: {
        "Cache-Control": "no-cache, no-store, must-revalidate",
        Pragma: "no-cache",
        Expires: "0",
      },
      next: {
        tags: ["products"],
      },
    });

    if (!res.ok) return null;

    return await res.json();
  } catch (err) {
    console.error("Fetch error:", err);
    return null;
  }
}

/* ===========================
Products
=========================== */

export async function getProducts(
  page: number = 0,
  size: number = 10,
): Promise<ProductPage> {
  const pageableParams = new URLSearchParams({
    page: page.toString(),
    size: size.toString(),
  });
  const data = await safeFetch<ProductPage>(
    `${API_URL}/products?${pageableParams}`,
  );
  return (
    data ?? {
      totalElements: 0,
      totalPages: 0,
      first: true,
      pageable: {
        paged: true,
        pageNumber: 0,
        pageSize: 0,
        offset: 0,
        sort: {
          sorted: true,
          empty: true,
          unsorted: true,
        },
        unpaged: true,
      },
      size: 0,
      content: [],
      number: 0,
      sort: {
        sorted: true,
        empty: true,
        unsorted: true,
      },
      numberOfElements: 0,
      last: true,
      empty: true,
    }
  );
}

export async function getAllProducts(params?: {
  page?: number;
  size?: number;
}): Promise<ProductPage> {
  const page = params?.page ?? 0;
  const size = params?.size ?? 100;
  const pageableParams = new URLSearchParams({
    page: page.toString(),
    size: size.toString(),
  });
  const data = await safeFetch<ProductPage>(
    `${API_URL}/products?${pageableParams}`,
  );
  return (
    data ?? {
      totalElements: 0,
      totalPages: 0,
      first: true,
      pageable: {
        paged: true,
        pageNumber: 0,
        pageSize: 0,
        offset: 0,
        sort: {
          sorted: true,
          empty: true,
          unsorted: true,
        },
        unpaged: true,
      },
      size: 0,
      content: [],
      number: 0,
      sort: {
        sorted: true,
        empty: true,
        unsorted: true,
      },
      numberOfElements: 0,
      last: true,
      empty: true,
    }
  );
}

export async function getProduct(id: string): Promise<Product> {
  const data = await safeFetch<Product>(`${API_URL}/products/${id}`);

  if (!data) {
    notFound();
  }

  return data!;
}

export async function createProduct(
  productData: CreateProductRequest,
): Promise<Product> {
  const token = await getAuthToken();

  const res = await fetch(`${API_URL}/products`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(productData),
  });

  if (!res.ok) {
    let errorMessage = "Failed to create product";
    try {
      const errorData = await res.json();
      if (errorData.message) {
        errorMessage = errorData.message;
      } else if (errorData.error) {
        errorMessage = errorData.error;
      }
    } catch {
      // If JSON parsing fails, try to get text response
      try {
        const textError = await res.text();
        if (textError) {
          errorMessage = textError;
        }
      } catch {
        // Use default error message
      }
    }
    throw new Error(errorMessage);
  }

  revalidatePath("/(website)", "layout");
  revalidatePath("/", "page");
  revalidatePath("/dashboard", "layout");
  revalidatePath("/dashboard/companies");
  revalidatePath("/dashboard/products");
  revalidatePath("/(website)/products");

  return res.json();
}

export async function updateProduct(
  id: string,
  productData: UpdateProductRequest,
): Promise<Product> {
  const token = await getAuthToken();

  const res = await fetch(`${API_URL}/products/${id}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(productData),
  });

  if (res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    let errorMessage = "Failed to update product";
    try {
      const errorData = await res.json();
      if (errorData.message) {
        errorMessage = errorData.message;
      } else if (errorData.error) {
        errorMessage = errorData.error;
      }
    } catch {
      try {
        const textError = await res.text();
        if (textError) {
          errorMessage = textError;
        }
      } catch {
        // Use default error message
      }
    }
    throw new Error(errorMessage);
  }

  // Get the updated product data to ensure we have the latest company name
  const updatedProduct = await res.json();

  // If the update included a company change, refresh the product data to get the correct company name
  if (
    productData.companyId &&
    updatedProduct.companyId !== productData.companyId
  ) {
    // Fallback: try to get the fresh product data to ensure correct company name
    try {
      const freshRes = await fetch(`${API_URL}/products/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (freshRes.ok) {
        const freshProduct = await freshRes.json();
        // Use the fresh data if it has the correct company ID
        if (freshProduct.companyId === productData.companyId) {
          Object.assign(updatedProduct, freshProduct);
        }
      }
    } catch (error) {
      console.warn("Could not fetch fresh product data:", error);
    }
  }

  revalidatePath("/(website)", "layout");
  revalidatePath("/", "page");
  revalidatePath("/dashboard", "layout");
  revalidatePath("/dashboard/companies");
  revalidatePath("/dashboard/products");
  revalidatePath("/(website)/products");
  return updatedProduct;
}

export async function deleteProduct(id: string): Promise<void> {
  const token = await getAuthToken();

  const res = await fetch(`${API_URL}/products/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Failed to delete product");
  }

  revalidatePath("/(website)", "layout");
  revalidatePath("/", "page");
  revalidatePath("/dashboard", "layout");
  revalidatePath("/dashboard/companies");
  revalidatePath("/dashboard/products");
  revalidatePath("/(website)/products");
}

/* ===========================
Product Images
=========================== */

export async function getProductImages(): Promise<ProductImage[]> {
  const data = await safeFetch<ProductImage[]>(`${API_URL}/product-images`);
  return data ?? [];
}

export async function getProductImage(id: string): Promise<ProductImage> {
  const data = await safeFetch<ProductImage>(`${API_URL}/product-images/${id}`);

  if (!data) {
    notFound();
  }

  return data!;
}

export async function createProductImage(
  imageData: CreateProductImageRequest,
): Promise<ProductImage> {
  const token = await getAuthToken();

  const formData = new FormData();
  formData.append("productId", imageData.productId.toString());
  formData.append("imageBlob", imageData.imageBlob);

  const res = await fetch(`${API_URL}/product-images`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  if (!res.ok) {
    throw new Error("Failed to upload product image");
  }

  revalidatePath("/(website)", "layout");
  revalidatePath("/", "page");
  revalidatePath("/dashboard", "layout");
  revalidatePath("/dashboard/companies");
  revalidatePath("/dashboard/products");
  revalidatePath("/(website)/products");

  return res.json();
}

export async function deleteProductImage(id: string): Promise<void> {
  const token = await getAuthToken();

  const res = await fetch(`${API_URL}/product-images/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    throw new Error("Failed to delete image");
  }

  revalidatePath("/(website)", "layout");
  revalidatePath("/", "page");
  revalidatePath("/dashboard", "layout");
  revalidatePath("/dashboard/companies");
  revalidatePath("/dashboard/products");
  revalidatePath("/(website)/products");
}

/* ===========================
Product Files
=========================== */

export async function getProductFiles(
  productId: number,
): Promise<ProductFilePreview[]> {
  const data = await safeFetch<ProductFilePreview[]>(
    `${API_URL}/product-files/product/${productId}`,
  );

  return data ?? [];
}

export async function createProductFile(
  fileData: CreateProductFileRequest,
): Promise<ProductFile> {
  const token = await getAuthToken();

  const formData = new FormData();
  formData.append("productId", fileData.productId.toString());
  formData.append("name", fileData.name);
  formData.append("fileBlob", fileData.fileBlob);

  const res = await fetch(`${API_URL}/product-files`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  if (!res.ok) {
    throw new Error("Failed to upload file");
  }

  revalidatePath("/(website)", "layout");
  revalidatePath("/", "page");
  revalidatePath("/dashboard", "layout");
  revalidatePath("/dashboard/companies");
  revalidatePath("/dashboard/products");
  revalidatePath("/(website)/products");

  return res.json();
}

export async function deleteProductFile(id: string): Promise<void> {
  const token = await getAuthToken();

  const res = await fetch(`${API_URL}/product-files/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Failed to delete file");
  }

  revalidatePath("/(website)", "layout");
  revalidatePath("/", "page");
  revalidatePath("/dashboard", "layout");
  revalidatePath("/dashboard/companies");
  revalidatePath("/dashboard/products");
  revalidatePath("/(website)/products");
}

export async function uploadProductSpecificationImage(
  productId: number,
  specificationImage: File,
): Promise<void> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    const formData = new FormData();
    formData.append("file", specificationImage);

    const res = await fetch(
      `${API_URL}/products/${productId}/specification-image`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      },
    );

    if (!res.ok) {
      const error = await res.text();
      throw new Error(
        error || `Failed to upload specification image (${res.status})`,
      );
    }
  } catch (error) {
    console.error("Upload specification image error:", error);
    throw error;
  }

  revalidatePath("/(website)", "layout");
  revalidatePath("/", "page");
  revalidatePath("/dashboard", "layout");
  revalidatePath("/dashboard/companies");
  revalidatePath("/dashboard/products");
  revalidatePath("/(website)/products");
}

/* ===========================
Hero Photos
=========================== */

export async function getHeroPhotos(): Promise<HeroPhoto[]> {
  try {
    const response = await fetch(`${API_HERO_URL}/hero-photos`, {
      next: {
        revalidate: 3600, // Cache for 1 hour
        tags: ["hero-photos"],
      },
      headers: {
        "Cache-Control": "public, max-age=3600, s-maxage=3600",
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch hero photos: ${response.status}`);
    }

    const data = await response.json();
    return data;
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

  const res = await fetch(`${API_HERO_URL}/hero-photos`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  if (!res.ok) {
    throw new Error("Failed to upload hero photo");
  }

  revalidatePath("/(website)", "layout");
  revalidatePath("/", "page");
  revalidatePath("/dashboard", "layout");
  revalidatePath("/dashboard/companies");
  revalidatePath("/dashboard/products");
  revalidatePath("/(website)/products");

  return res.json();
}

export async function deleteHeroPhoto(id: string): Promise<void> {
  const token = await getAuthToken();

  const res = await fetch(`${API_HERO_URL}/hero-photos/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Failed to delete hero photo");
  }

  revalidatePath("/(website)", "layout");
  revalidatePath("/", "page");
  revalidatePath("/dashboard", "layout");
  revalidatePath("/dashboard/companies");
  revalidatePath("/dashboard/products");
  revalidatePath("/(website)/products");
}
