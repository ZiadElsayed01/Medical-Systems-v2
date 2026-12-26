"use server";
import { Contact, CreateContactRequest, UpdateContactRequest } from "@/types";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

const API_URL = process.env.NEXT_PUBLIC_BASE_API;

export async function getContact(): Promise<Contact[]> {
  const payload = await fetch(`${API_URL}/contact-info`, {
    next: { revalidate: 86400 },
    headers: {
      "Content-Type": "application/json",
    },
  });

  return await payload.json();
}

export async function createContact(contactData: CreateContactRequest) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  const payload = await fetch(`${API_URL}/contact-info`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(contactData),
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
  revalidatePath("/dashboard/contact");
  return await payload.json();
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
  const payload = await fetch(`${API_URL}/contact-info/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(contactData),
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
  revalidatePath("/dashboard/contact");
  return await payload.json();
}
