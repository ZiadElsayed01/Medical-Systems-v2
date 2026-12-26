import type { ProductFile } from "@/types";

/**
 * Uploads a product brochure/PDF via the Next.js App Router proxy.
 * Browser POSTs multipart to our origin (cookies included); the route forwards
 * to the Java API. Avoids Server Actions body limits for large files (~8–15MB+).
 */
export async function uploadProductFileClient(
  productId: number,
  file: File,
): Promise<ProductFile> {
  const formData = new FormData();
  formData.append("productId", String(productId));
  formData.append("name", file.name);
  formData.append("fileBlob", file);

  const res = await fetch("/api/product-files", {
    method: "POST",
    body: formData,
    credentials: "same-origin",
  });

  const text = await res.text();
  if (!res.ok) {
    let message = text || `Upload failed (${res.status})`;
    try {
      const body = JSON.parse(text) as { error?: string };
      if (body.error) message = body.error;
    } catch {
      /* use message as-is */
    }
    throw new Error(message);
  }

  return JSON.parse(text) as ProductFile;
}
