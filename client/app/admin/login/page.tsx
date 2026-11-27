"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ArrowLeft, Building2, LockKeyhole } from "lucide-react";
import { Field } from "../../components/field";
import { getAuthErrorMessage, useAdminLogin, useAuthSession } from "../../hooks/useAuth";
import { adminLoginSchema, type AdminLoginInput } from "../../lib/schemas/auth";

export default function AdminLoginPage() {
  const router = useRouter();
  const session = useAuthSession();
  const login = useAdminLogin();
  const { register, handleSubmit, formState: { errors } } = useForm<AdminLoginInput>({
    resolver: zodResolver(adminLoginSchema),
    defaultValues: { phone: "", password: "" },
  });

  useEffect(() => {
    if (session.data?.role === "admin") router.replace("/admin");
  }, [router, session.data]);

  return (
    <div className="page-enter mx-auto grid min-h-[78vh] max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_430px]">
      <section className="hidden max-w-xl lg:block" data-reveal>
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-neutral-500 transition hover:text-neutral-900">
          <ArrowLeft size={15} /> Back to DOMORA
        </Link>
        <p className="mt-12 flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-neutral-500 uppercase"><Building2 size={15} /> DOMORA ESTATES</p>
        <h1 className="mt-4 text-5xl font-medium tracking-tight">Property management, in one place.</h1>
        <p className="mt-4 max-w-md leading-7 text-neutral-500">Sign in to manage listings and respond to property enquiries.</p>
        <div className="mt-10 h-px w-24 bg-neutral-300" />
        <p className="mt-4 text-sm text-neutral-500">Secure access for authorised administrators.</p>
      </section>

      <section className="rounded-3xl  border-neutral-200 bg-white p-6  sm:p-9" data-reveal>
        <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm text-neutral-500 lg:hidden"><ArrowLeft size={15} /> DOMORA Estates</Link>
        <div className="mb-7 flex size-11 items-center justify-center rounded-2xl bg-neutral-950 text-white"><LockKeyhole size={19} /></div>
        <p className="text-xs font-semibold tracking-[0.16em] text-neutral-500 uppercase">Administrator access</p>

        <p className="mt-2 text-sm leading-6 text-neutral-500">Use your administrator phone number and password to continue.</p>

        <form className="mt-7 space-y-5" onSubmit={handleSubmit((data) => login.mutate(data))}>
          <Field<AdminLoginInput> name="phone" title="Phone number" type="tel" autoComplete="username" placeholder="0241234567" register={register} errors={errors} required />
          <Field<AdminLoginInput> name="password" title="Password" type="password" autoComplete="current-password" register={register} errors={errors} required />
          {login.isError && <p className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-700" role="alert">{getAuthErrorMessage(login.error, "Unable to sign in. Check your details and try again.")}</p>}
          <button className="bg-stone-900 h-14 text-stone-100 rounded-2xl hover:bg-stone-700 w-full py-3" disabled={login.isPending}>
            {login.isPending ? <><span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> Signing in…</> : "Sign in"}
          </button>
        </form>

        <div className="mt-6 border-t border-neutral-100 pt-5 text-center">
          <Link href="/admin/login/forgot-password" className="text-sm font-medium text-neutral-700 underline underline-offset-4 transition hover:text-black">Forgot your password?</Link>
        </div>
        <p className="mt-5 text-center text-xs text-neutral-400">Administrator accounts are provisioned by DOMORA.</p>
      </section>
    </div>
  );
}
