"use server";
import { About, CreateAboutRequest, UpdateAboutRequest } from "@/types";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

const API_URL = process.env.NEXT_PUBLIC_BASE_API;

export async function getAbout(): Promise<About[]> {
  const payload = await fetch(`${API_URL}/about`, {
    next: { revalidate: 86400 },
    headers: {
      "Content-Type": "application/json",
    },
  });

  return await payload.json();
}

export async function createAbout(aboutData: CreateAboutRequest) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  const payload = await fetch(`${API_URL}/about`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(aboutData),
  });

  if (!payload.ok) {
    const error = await payload.text();
    throw new Error(error);
  }

  revalidatePath("(website)");
  revalidatePath("/about");
  revalidatePath("/contact");
  revalidatePath("/");
  revalidatePath("/dashboard/about");
  return await payload.json();
}

export async function updateAbout({
  id,
  aboutData,
}: {
  id: string;
  aboutData: UpdateAboutRequest;
}) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  const payload = await fetch(`${API_URL}/about/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(aboutData),
  });

  if (!payload.ok) {
    const error = await payload.text();
    throw new Error(error);
  }

  revalidatePath("(website)");
  revalidatePath("/about");
  revalidatePath("/contact");
  revalidatePath("/");
  revalidatePath("/dashboard/about");
  return await payload.json();
}
