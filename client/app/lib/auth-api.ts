import { api } from "../api";

export type AuthUser = {
  id: string;
  name: string;
  phone?: string;
  role: "customer" | "admin";
};

type AuthResponse = { user: AuthUser };

export async function login(phone: string, password: string): Promise<AuthUser> {
  const response = await api.post<AuthResponse>("/auth/login", { phone, password });
  return response.data.user;
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  const response = await api.get<AuthResponse>("/auth/me");
  return response.data.user;
}

export async function logout(): Promise<void> {
  await api.post<{ ok: boolean }>("/auth/logout");
}

export async function requestPasswordReset(phone: string): Promise<{ developmentCode?: string }> {
  const response = await api.post<{ ok: boolean; developmentCode?: string }>("/auth/forgot", { phone });
  return response.data;
}

export async function resetPassword(phone: string, code: string, password: string): Promise<void> {
  await api.post<{ ok: boolean }>("/auth/reset", { phone, code, password });
}
