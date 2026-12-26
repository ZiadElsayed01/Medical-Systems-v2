"use server";
import { apiFetch } from "@/lib/api/client";
import type { Login as LoginResponse } from "@/types";
import { cookies } from "next/headers";

export async function loginUser(loginData: {
  email: string;
  password: string;
}): Promise<LoginResponse> {
  const res = await apiFetch<LoginResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify(loginData),
    cache: "no-store",
  });

  const cookieStore = await cookies();
  cookieStore.set("token", res.token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });

  return res;
}

export async function logoutUser(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (token) {
    try {
      await apiFetch("/auth/logout", {
        method: "POST",
        token,
        cache: "no-store",
      });
    } catch {
      // Clear local cookie even if backend call fails
    }
  }

  cookieStore.delete("token");
}
