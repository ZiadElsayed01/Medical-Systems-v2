import { getApiBaseUrl, UPLOAD_TIMEOUT_MS } from "@/lib/api/client";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(request: NextRequest) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await request.formData();
  const apiUrl = getApiBaseUrl();

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), UPLOAD_TIMEOUT_MS);

  try {
    const res = await fetch(`${apiUrl}/hero-photos`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
      signal: controller.signal,
    });

    const text = await res.text();
    if (!res.ok) {
      let message = text || "Failed to upload hero media";
      try {
        const errJson = JSON.parse(text) as { message?: string };
        if (errJson.message) message = errJson.message;
      } catch {
        /* keep raw text */
      }
      return NextResponse.json({ error: message }, { status: res.status });
    }

    const parsed = JSON.parse(text) as { data?: unknown };
    revalidatePath("/", "page");
    revalidatePath("/dashboard", "page");
    return NextResponse.json(parsed.data ?? parsed);
  } finally {
    clearTimeout(timer);
  }
}
