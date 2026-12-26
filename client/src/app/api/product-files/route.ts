import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

const API_URL = process.env.NEXT_PUBLIC_BASE_API;

/** Large multipart brochures: Node runtime, not Edge. */
export const runtime = "nodejs";
export const maxDuration = 120;

export async function POST(request: Request) {
  if (!API_URL) {
    return NextResponse.json(
      { error: "Server misconfiguration: missing NEXT_PUBLIC_BASE_API" },
      { status: 500 },
    );
  }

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

  if (productId == null || name == null) {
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
    fileBlob instanceof File ? fileBlob.name : "file",
  );

  const upstream = await fetch(`${API_URL}/product-files`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: outgoing,
  });

  if (!upstream.ok) {
    const errText = await upstream.text();
    return NextResponse.json(
      { error: errText || "Upstream upload failed" },
      { status: upstream.status },
    );
  }

  const data = await upstream.json();
  const pid = Number.parseInt(String(productId), 10);
  if (!Number.isNaN(pid)) {
    revalidatePath("/dashboard/products", "layout");
    revalidatePath(`/dashboard/products/${pid}`, "page");
  }

  return NextResponse.json(data);
}
