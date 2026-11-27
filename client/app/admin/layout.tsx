"use client";

import Link from "next/link";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAdminLogout, useAuthSession } from "../hooks/useAuth";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const session = useAuthSession();
  const logout = useAdminLogout();
  const isLoginFlow = pathname.startsWith("/admin/login");

  useEffect(() => {
    if (!isLoginFlow && !session.isPending && (session.isError || !session.data || session.data.role !== "admin")) {
      router.replace("/admin/login");
    }
  }, [isLoginFlow, router, session.data, session.isError, session.isPending]);

  if (isLoginFlow) return children;

  if (session.isPending || session.isFetching || session.isError) {
    return (
      <div className="mx-auto min-h-[70vh] max-w-7xl px-4 py-16 sm:px-6" aria-label="Checking administrator access">
        <div className="h-8 w-64 animate-pulse rounded bg-neutral-100" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => <div key={index} className="h-28 animate-pulse rounded-2xl border border-neutral-100 bg-neutral-50" />)}
        </div>
      </div>
    );
  }

  if (!session.data || session.data.role !== "admin") {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-lg items-center px-4 py-16">
        <div className="w-full rounded-3xl border border-neutral-200 p-8 text-center">
          <p className="text-xs font-semibold tracking-[0.16em] text-neutral-500 uppercase">Restricted area</p>
          <h1 className="mt-2 text-2xl font-medium">Administrator access required</h1>
          <p className="mt-2 text-sm leading-6 text-neutral-500">Sign in with an administrator account to manage properties and requests.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <Link className="btn" href="/admin/login">Go to administrator sign in</Link>
            {session.data && <button className="btn-o" onClick={() => logout.mutate()} disabled={logout.isPending}>Sign out</button>}
          </div>
        </div>
      </div>
    );
  }

  return children;
}
