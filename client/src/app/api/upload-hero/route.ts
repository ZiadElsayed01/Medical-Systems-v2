import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export const maxDuration = 300;
export async function POST(request: NextRequest) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await request.formData();
  const apiUrl = process.env.NEXT_PUBLIC_LOGIN_BASE_API;

  const res = await fetch(`${apiUrl}/hero-photos`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  if (!res.ok) {
    const text = await res.text();
    return NextResponse.json(
      { error: text || "Failed to upload hero media" },
      { status: res.status },
    );
  }

  const data = await res.json();
  return NextResponse.json(data);
}
