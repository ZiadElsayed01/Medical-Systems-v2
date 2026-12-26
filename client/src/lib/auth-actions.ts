"use server";
import { cookies } from "next/headers";
import type { Login as LoginResponse } from "@/types";

const API_URL = process.env.NEXT_PUBLIC_LOGIN_BASE_API;

export async function loginUser(loginData: {
  email: string;
  password: string;
}): Promise<LoginResponse> {
  const payload = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(loginData),
  });

  if (!payload.ok) {
    throw new Error("Login failed");
  }

  const res: LoginResponse = await payload.json();

  const cookieStore = await cookies();
  cookieStore.set("token", res.token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
  });

  return res;
}
