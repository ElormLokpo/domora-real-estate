"use client";

import { useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { getCurrentUser, login, logout, requestPasswordReset, resetPassword } from "../lib/auth-api";
import type { AdminLoginInput, ForgotPasswordInput, ResetPasswordInput } from "../lib/schemas/auth";
import { useAuthStore } from "../lib/auth-store";

export function getAuthErrorMessage(error: unknown, fallback: string): string {
  if (typeof error === "object" && error !== null && "response" in error) {
    const response = (error as { response?: { data?: { error?: string; message?: string } } }).response;
    const message = response?.data?.error ?? response?.data?.message;
    if (message) return message;
  }
  return error instanceof Error && error.message ? error.message : fallback;
}

export function useAuthSession() {
  const setUser = useAuthStore((state) => state.setUser);
  const query = useQuery({
    queryKey: ["auth", "me"],
    queryFn: getCurrentUser,
    retry: false,
    staleTime: 30_000,
  });

  useEffect(() => {
    if (query.isSuccess) setUser(query.data);
    if (query.isError) setUser(null);
  }, [query.data, query.isError, query.isSuccess, setUser]);

  return query;
}

export function useAdminLogin() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const setUser = useAuthStore((state) => state.setUser);

  return useMutation({
    mutationFn: async (data: AdminLoginInput) => {
      const user = await login(data.phone, data.password);
      if (user.role !== "admin") {
        await logout().catch(() => undefined);
        throw new Error("This account does not have administrator access.");
      }
      return user;
    },
    onSuccess: (user) => {
      setUser(user);
      queryClient.setQueryData(["auth", "me"], user);
      toast.success("Signed in successfully");
      router.replace("/admin");
    },
    onError: (error) => toast.error(getAuthErrorMessage(error, "Unable to sign in. Please try again.")),
  });
}

export function useAdminLogout() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const setUser = useAuthStore((state) => state.setUser);

  return useMutation({
    mutationFn: logout,
    onSettled: () => {
      setUser(null);
      queryClient.setQueryData(["auth", "me"], null);
      queryClient.removeQueries({ queryKey: ["properties", "admin"] });
      queryClient.removeQueries({ queryKey: ["requests"] });
      router.replace("/admin/login");
    },
    onError: () => toast.error("You were signed out locally, but the server could not confirm logout."),
  });
}

export function useRequestPasswordReset() {
  return useMutation({
    mutationFn: (data: ForgotPasswordInput) => requestPasswordReset(data.phone),
    onError: (error) => toast.error(getAuthErrorMessage(error, "Could not request a reset code. Please try again.")),
  });
}

export function useResetAdminPassword() {
  return useMutation({
    mutationFn: (data: ResetPasswordInput) => resetPassword(data.phone, data.code, data.password),
    onSuccess: () => toast.success("Password reset. You can now sign in."),
    onError: (error) => toast.error(getAuthErrorMessage(error, "Could not reset the password. Check the code and try again.")),
  });
}
