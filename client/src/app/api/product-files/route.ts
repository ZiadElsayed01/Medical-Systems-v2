import { getApiBaseUrl, UPLOAD_TIMEOUT_MS } from "@/lib/api/client";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

/** Large multipart brochures: Node runtime, not Edge. */
export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(request: Request) {
  const apiUrl = getApiBaseUrl();

  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let incoming: FormData;
  try {
    incoming = await request.formData();
  } catch {
    return NextResponse.json(
      { error: "Invalid or oversized multipart body" },
      { status: 400 },
    );
  }

  const productId = incoming.get("productId");
  const name = incoming.get("name");
  const fileBlob = incoming.get("fileBlob");

  if (!productId || !name) {
    return NextResponse.json(
      { error: "productId and name are required" },
      { status: 400 },
    );
  }

  if (!(fileBlob instanceof Blob)) {
    return NextResponse.json(
      { error: "fileBlob is required" },
      { status: 400 },
    );
  }

  const outgoing = new FormData();
  outgoing.append("productId", String(productId));
  outgoing.append("name", String(name));
  outgoing.append(
    "fileBlob",
    fileBlob,
    fileBlob instanceof File ? fileBlob.name : "file.pdf",
  );

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), UPLOAD_TIMEOUT_MS);

  try {
    const upstream = await fetch(`${apiUrl}/product-files`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: outgoing,
      signal: controller.signal,
    });

    const bodyText = await upstream.text();
    if (!upstream.ok) {
      let message = bodyText || "Upstream upload failed";
      try {
        const errJson = JSON.parse(bodyText) as { message?: string };
        if (errJson.message) message = errJson.message;
      } catch {
        /* keep text */
      }
      return NextResponse.json({ error: message }, { status: upstream.status });
    }

    const parsed = JSON.parse(bodyText) as { data?: unknown };
    const pid = String(productId).trim();
    if (pid) {
      revalidatePath("/dashboard/products", "layout");
      revalidatePath(`/dashboard/products/${pid}`, "page");
    }

    return NextResponse.json(parsed.data ?? parsed);
  } finally {
    clearTimeout(timer);
  }
}
