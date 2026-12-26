import type { ProductFile } from "@/types";
import { UPLOAD_TIMEOUT_MS } from "@/lib/api/client";

/**
 * Uploads a product brochure/PDF via the Next.js App Router proxy.
 * Browser POSTs multipart to our origin (cookies included); the route forwards
 * to the Node.js API. Avoids Server Actions body limits for large files.
 */
export async function uploadProductFileClient(
  productId: string,
  file: File,
): Promise<ProductFile> {
  const formData = new FormData();
  formData.append("productId", productId);
  formData.append("name", file.name);
  formData.append("fileBlob", file);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), UPLOAD_TIMEOUT_MS);

  try {
    const res = await fetch("/api/product-files", {
      method: "POST",
      body: formData,
      credentials: "same-origin",
      signal: controller.signal,
    });

    const text = await res.text();
    if (!res.ok) {
      let message = text || `Upload failed (${res.status})`;
      try {
        const body = JSON.parse(text) as { error?: string; message?: string };
        if (body.message) message = body.message;
        else if (body.error) message = body.error;
      } catch {
        /* use message as-is */
      }
      throw new Error(message);
    }

    const parsed = JSON.parse(text) as { data?: ProductFile } | ProductFile;
    return "data" in parsed && parsed.data ? parsed.data : (parsed as ProductFile);
  } finally {
    clearTimeout(timer);
  }
}
