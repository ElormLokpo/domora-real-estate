"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ArrowLeft, KeyRound, LockKeyhole } from "lucide-react";
import { Field } from "../../../components/field";
import { useRequestPasswordReset, useResetAdminPassword } from "../../../hooks/useAuth";
import { forgotPasswordSchema, resetPasswordSchema, type ForgotPasswordInput, type ResetPasswordInput } from "../../../lib/schemas/auth";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [step, setStep] = useState<"phone" | "reset">("phone");
  const requestCode = useRequestPasswordReset();
  const resetPassword = useResetAdminPassword();
  const phoneForm = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { phone: "" },
  });
  const resetForm = useForm<ResetPasswordInput>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { phone: "", code: "", password: "", confirmPassword: "" },
  });

  const submitPhone = (data: ForgotPasswordInput) => requestCode.mutate(data, {
    onSuccess: () => {
      resetForm.setValue("phone", data.phone);
      setStep("reset");
    },
  });

  const submitReset = (data: ResetPasswordInput) => resetPassword.mutate(data, {
    onSuccess: () => router.replace("/admin/login"),
  });

  return (
    <div className="page-enter mx-auto flex min-h-[78vh] max-w-6xl items-center justify-center px-4 py-16 sm:px-6">
      <section className="w-full max-w-lg rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-9" data-reveal>
        <Link href="/admin/login" className="mb-8 inline-flex items-center gap-2 text-sm text-neutral-500 transition hover:text-neutral-900"><ArrowLeft size={15} /> Back to sign in</Link>
        <div className="mb-6 flex size-11 items-center justify-center rounded-2xl bg-neutral-950 text-white">{step === "phone" ? <KeyRound size={19} /> : <LockKeyhole size={19} />}</div>
        <p className="text-xs font-semibold tracking-[0.16em] text-neutral-500 uppercase">Account recovery</p>
        <h1 className="mt-2 text-3xl font-medium tracking-tight">{step === "phone" ? "Reset your password" : "Choose a new password"}</h1>
        <p className="mt-2 text-sm leading-6 text-neutral-500">
          {step === "phone" ? "Enter the phone number on your verified administrator account. We’ll send a reset code if an account matches." : "Enter the 6-digit code and choose a new password for your administrator account."}
        </p>

        {step === "phone" ? (
          <form className="mt-7 space-y-5" onSubmit={phoneForm.handleSubmit(submitPhone)}>
            <Field<ForgotPasswordInput> name="phone" title="Phone number" type="tel" autoComplete="tel" placeholder="0241234567" register={phoneForm.register} errors={phoneForm.formState.errors} required />
            {requestCode.isError && <p className="text-sm text-red-700" role="alert">The reset request could not be sent. Please try again.</p>}
            <button className="btn w-full py-3" disabled={requestCode.isPending}>{requestCode.isPending ? "Sending code…" : "Send reset code"}</button>
          </form>
        ) : (
          <form className="mt-7 space-y-5" onSubmit={resetForm.handleSubmit(submitReset)}>
            <Field<ResetPasswordInput> name="phone" title="Phone number" type="tel" autoComplete="tel" register={resetForm.register} errors={resetForm.formState.errors} required />
            <Field<ResetPasswordInput> name="code" title="6-digit reset code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} placeholder="123456" register={resetForm.register} errors={resetForm.formState.errors} required />
            <Field<ResetPasswordInput> name="password" title="New password" type="password" autoComplete="new-password" register={resetForm.register} errors={resetForm.formState.errors} required />
            <Field<ResetPasswordInput> name="confirmPassword" title="Confirm new password" type="password" autoComplete="new-password" register={resetForm.register} errors={resetForm.formState.errors} required />
            {resetPassword.isError && <p className="text-sm text-red-700" role="alert">The code may be invalid or expired. Check it and try again.</p>}
            <button className="btn w-full py-3" disabled={resetPassword.isPending}>{resetPassword.isPending ? "Updating password…" : "Reset password"}</button>
            <button type="button" className="btn-o w-full" onClick={() => setStep("phone")}>Use a different phone number</button>
          </form>
        )}
        {step === "reset" && <p className="mt-5 rounded-xl bg-neutral-50 px-4 py-3 text-xs leading-5 text-neutral-600">
          If your number has a verified account, a reset code has been sent. The code expires after 10 minutes.
          {requestCode.data?.developmentCode && <span className="mt-2 block font-semibold text-neutral-900">Development reset code: {requestCode.data.developmentCode}</span>}
        </p>}
      </section>
    </div>
  );
}
