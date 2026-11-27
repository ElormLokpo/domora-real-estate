import { z } from "zod";
import { normalizePhone } from "../lib/utils";

const phone = z.string().transform((value, ctx) => {
  const normalized = normalizePhone(value);
  if (!normalized) {
    ctx.addIssue({
      code: "custom",
      message: "Enter a valid phone number, like 024 123 4567.",
    });
    return z.NEVER;
  }
  return normalized;
});

const password = z.string().min(8, "Use at least 8 characters.").max(100);
const code = z.string().regex(/^\d{6}$/, "The code is 6 digits.");

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(80),
  phone,
  password,
});

export const verifySchema = z.object({ phone, code });

export const loginSchema = z.object({
  phone,
  password: z.string().min(1, "Enter your password."),
});

export const forgotSchema = z.object({ phone });
export const resetSchema = z.object({ phone, code, password });
