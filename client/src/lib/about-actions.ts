"use server";
import { apiFetch } from "@/lib/api/client";
import type { About, CreateAboutRequest, UpdateAboutRequest } from "@/types";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

export async function getAbout(): Promise<About[]> {
  try {
    return await apiFetch<About[]>("/about", {
      next: { revalidate: 300 },
    });
  } catch (err) {
    console.error("Fetch about error:", err);
    return [];
  }
}

export async function createAbout(aboutData: CreateAboutRequest) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const created = await apiFetch<About>("/about", {
    method: "POST",
    token,
    body: JSON.stringify(aboutData),
  });

  revalidatePath("/(website)", "layout");
  revalidatePath("/about");
  revalidatePath("/contact");
  revalidatePath("/");
  revalidatePath("/dashboard/about");
  return created;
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

  const updated = await apiFetch<About>(`/about/${id}`, {
    method: "PUT",
    token,
    body: JSON.stringify(aboutData),
  });

  revalidatePath("/(website)", "layout");
  revalidatePath("/about");
  revalidatePath("/contact");
  revalidatePath("/");
  revalidatePath("/dashboard/about");
  return updated;
}
