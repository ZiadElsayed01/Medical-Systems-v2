"use server";
import { apiFetch } from "@/lib/api/client";
import type {
  Contact,
  CreateContactRequest,
  UpdateContactRequest,
} from "@/types";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

export async function getContact(): Promise<Contact[]> {
  try {
    return await apiFetch<Contact[]>("/contact-info", {
      next: { revalidate: 300 },
    });
  } catch (err) {
    console.error("Fetch contact info error:", err);
    return [];
  }
}

export async function createContact(contactData: CreateContactRequest) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const created = await apiFetch<Contact>("/contact-info", {
    method: "POST",
    token,
    body: JSON.stringify(contactData),
  });

  revalidatePath("/(website)", "layout");
  revalidatePath("/about");
  revalidatePath("/contact");
  revalidatePath("/");
  revalidatePath("/dashboard/about");
  revalidatePath("/dashboard/contact");
  return created;
}

export async function updateContact({
  id,
  contactData,
}: {
  id: string;
  contactData: UpdateContactRequest;
}) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const updated = await apiFetch<Contact>(`/contact-info/${id}`, {
    method: "PUT",
    token,
    body: JSON.stringify(contactData),
  });

  revalidatePath("/(website)", "layout");
  revalidatePath("/about");
  revalidatePath("/contact");
  revalidatePath("/");
  revalidatePath("/dashboard/about");
  revalidatePath("/dashboard/contact");
  return updated;
}
