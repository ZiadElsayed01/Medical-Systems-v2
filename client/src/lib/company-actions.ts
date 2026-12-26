"use server";
import {
  apiFetch,
  apiFetchPaginated,
  UPLOAD_TIMEOUT_MS,
} from "@/lib/api/client";
import type { Company } from "@/types";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

function revalidateCompanyPaths() {
  revalidatePath("/(website)", "layout");
  revalidatePath("/", "page");
  revalidatePath("/about");
  revalidatePath("/dashboard", "layout");
  revalidatePath("/dashboard/companies");
  revalidatePath("/dashboard/products");
  revalidatePath("/(website)/products");
}

export async function getCompanies(): Promise<Company[]> {
  try {
    const result = await apiFetchPaginated<Company>("/companies?limit=100", {
      cache: "no-store",
    });
    return result.data;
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
    return await apiFetch<Company>(`/companies/${id}`, {
      cache: "no-store",
    });
  } catch (err) {
    console.error("Fetch company error:", err);
    return null;
  }
}

export async function createCompany({
  companyData,
  logo,
}: {
  companyData: Pick<Company, "name" | "description">;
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

  const created = await apiFetch<Company>("/companies", {
    method: "POST",
    token,
    body: formData,
    timeoutMs: UPLOAD_TIMEOUT_MS,
  });

  revalidateCompanyPaths();
  return created;
}

export async function updateCompany({
  id,
  companyData,
  logo,
}: {
  id: string;
  companyData: Pick<Company, "name" | "description">;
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

  const updated = await apiFetch<Company>(`/companies/${id}`, {
    method: "PUT",
    token,
    body: formData,
    timeoutMs: UPLOAD_TIMEOUT_MS,
  });

  revalidateCompanyPaths();
  return updated;
}

export async function deleteCompany({ id }: { id: string }) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    throw new Error("Authentication required. Please log in again.");
  }

  await apiFetch(`/companies/${id}`, {
    method: "DELETE",
    token,
  });

  revalidateCompanyPaths();
}
