import { z } from "zod";

const phone = z.string().trim().min(7, "Enter a valid phone number.").max(30);
const password = z.string().min(8, "Use at least 8 characters.").max(100);

export const adminLoginSchema = z.object({
  phone,
  password: z.string().min(1, "Enter your password."),
});

export const forgotPasswordSchema = z.object({ phone });

export const resetPasswordSchema = z.object({
  phone,
  code: z.string().trim().regex(/^\d{6}$/, "Enter the 6-digit reset code."),
  password,
  confirmPassword: z.string(),
}).refine((values) => values.password === values.confirmPassword, {
  message: "Passwords do not match.",
  path: ["confirmPassword"],
});

export type AdminLoginInput = z.infer<typeof adminLoginSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
