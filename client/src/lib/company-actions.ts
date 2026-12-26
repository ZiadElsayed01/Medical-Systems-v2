"use server";
import { Company } from "@/types";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

const API_URL = process.env.NEXT_PUBLIC_BASE_API;

export async function getCompanies(): Promise<Company[]> {
  try {
    const payload = await fetch(`${API_URL}/companies`, {
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-cache, no-store, must-revalidate",
        Pragma: "no-cache",
        Expires: "0",
      },
    });

    if (!payload.ok) {
      console.error("Failed to fetch companies:", payload.status);
      return [];
    }

    return await payload.json();
  } catch (err) {
    console.error("Fetch companies error:", err);
    return [];
  }
}

export async function getCompaniesById({
  id,
}: {
  id: string;
}): Promise<Company | null> {
  try {
    const payload = await fetch(`${API_URL}/companies/${id}`, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!payload.ok) {
      console.error("Failed to fetch company:", payload.status);
      return null;
    }

    return await payload.json();
  } catch (err) {
    console.error("Fetch company error:", err);
    return null;
  }
}

export async function createCompany({
  companyData,
  logo,
}: {
  companyData: Company;
  logo: File;
}) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    throw new Error("Authentication required. Please log in again.");
  }

  const formData = new FormData();
  formData.append("name", companyData.name);
  formData.append("description", companyData.description);
  formData.append("logo", logo);

  const payload = await fetch(`${API_URL}/companies`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  if (!payload.ok) {
    const errorText = await payload.text();
    let errorMessage = "Failed to create company";

    try {
      const errorData = JSON.parse(errorText);
      errorMessage = errorData.message || errorData.error || errorMessage;
    } catch {
      errorMessage = errorText || errorMessage;
    }

    throw new Error(errorMessage);
  }

  revalidatePath("/(website)", "layout");
  revalidatePath("/", "page");
  revalidatePath("/about");
  revalidatePath("/dashboard", "layout");
  revalidatePath("/dashboard/companies");
  revalidatePath("/dashboard/products");
  revalidatePath("/(website)/products");

  return await payload.json();
}

export async function updateCompany({
  id,
  companyData,
  logo,
}: {
  id: string;
  companyData: Company;
  logo?: File;
}) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    throw new Error("Authentication required. Please log in again.");
  }

  const formData = new FormData();
  formData.append("name", companyData.name);
  formData.append("description", companyData.description);

  if (logo instanceof File) {
    formData.append("logo", logo);
  }

  const payload = await fetch(`${API_URL}/companies/${id}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  if (!payload.ok) {
    const errorText = await payload.text();
    let errorMessage = "Failed to update company";

    try {
      const errorData = JSON.parse(errorText);
      errorMessage = errorData.message || errorData.error || errorMessage;
    } catch {
      errorMessage = errorText || errorMessage;
    }

    throw new Error(errorMessage);
  }

  revalidatePath("/(website)", "layout");
  revalidatePath("/", "page");
  revalidatePath("/about");
  revalidatePath("/dashboard", "layout");
  revalidatePath("/dashboard/companies");
  revalidatePath("/dashboard/products");
  revalidatePath("/(website)/products");

  return await payload.json();
}

export async function deleteCompany({ id }: { id: string }) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    throw new Error("Authentication required. Please log in again.");
  }

  const payload = await fetch(`${API_URL}/companies/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!payload.ok) {
    const errorText = await payload.text();
    let errorMessage = "Failed to delete company";

    try {
      const errorData = JSON.parse(errorText);
      errorMessage = errorData.message || errorData.error || errorMessage;
    } catch {
      errorMessage = errorText || errorMessage;
    }

    throw new Error(errorMessage);
  }

  // Revalidate cache to update UI
  revalidatePath("/(website)", "layout");
  revalidatePath("/", "page");
  revalidatePath("/about");
  revalidatePath("/dashboard", "layout");
  revalidatePath("/dashboard/companies");
  revalidatePath("/dashboard/products");
  revalidatePath("/(website)/products");
}
