"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  ["Buy", "/properties?listing=Sale"],
  ["Rent", "/properties?listing=Rent"],
  ["Land", "/properties?type=Land"],
  ["Commercial", "/properties?type=Commercial"],
] as const;

export default function Navbar() {
  const pathname = usePathname();
  // Store the pathname where the menu was opened; if pathname changes, it automatically evaluates to closed
  const [openOnPath, setOpenOnPath] = useState<string | null>(null);
  const open = openOnPath === pathname;

  return (
    <header className="pointer-events-none fixed top-0 right-0 left-0 z-50 px-4 pt-4 sm:px-6">
      <div className="mx-auto flex w-full max-w-[680px] flex-col items-end lg:items-center">
        {/* Compact circle on mobile & tablet; full pill bar on desktop (lg+) */}
        <div className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full bg-neutral-950 text-white shadow-lg ring-1 ring-white/10 lg:h-14 lg:w-full lg:justify-between lg:p-1.5">
          <Link
            href="/"
            aria-label="Home"
            className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-neutral-950 transition-transform hover:scale-105 lg:flex"
          >
            <span className="text-lg font-black italic tracking-tighter">D</span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-6 text-sm font-medium text-neutral-100 lg:flex lg:gap-8"
          >
            {links.map(([label, href]) => (
              <Link
                key={label}
                href={href}
                className="transition-opacity hover:opacity-75"
              >
                {label}
              </Link>
            ))}
            <Link
              href="/admin/login"
              className="transition-opacity hover:opacity-75"
            >
              Admin
            </Link>
          </nav>

          <div className="hidden items-center lg:flex">
            <Link
              href="/properties"
              className="flex h-11 items-center justify-center rounded-full bg-white px-5 text-sm font-medium text-neutral-950 transition-colors hover:bg-neutral-200"
            >
              See all properties
            </Link>
          </div>

          <button
            type="button"
            className="flex h-12 w-12 items-center justify-center rounded-full text-white transition-colors hover:bg-neutral-800 active:scale-95 lg:hidden"
            aria-label="Toggle Menu"
            aria-expanded={open}
            onClick={() => setOpenOnPath(open ? null : pathname)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile & Tablet dropdown menu */}
        {open && (
          <nav
            aria-label="Mobile navigation"
            className="pointer-events-auto mt-2.5 flex w-64 flex-col gap-1.5 rounded-3xl bg-neutral-950 p-4 text-sm font-medium text-white shadow-2xl ring-1 ring-white/10 sm:w-72 lg:hidden"
          >
            <div className="mb-1 flex items-center justify-between border-b border-neutral-800 pb-3">
              <Link
                href="/"
                onClick={() => setOpenOnPath(null)}
                className="flex items-center gap-2.5 text-white"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-sm font-black italic tracking-tighter text-neutral-950">
                  D
                </span>
                <span className="font-semibold">Home</span>
              </Link>
            </div>

            {links.map(([label, href]) => (
              <Link
                key={label}
                href={href}
                onClick={() => setOpenOnPath(null)}
                className="rounded-xl px-3 py-2.5 text-neutral-200 transition-colors hover:bg-neutral-900 hover:text-white"
              >
                {label}
              </Link>
            ))}

            <Link
              href="/admin/login"
              onClick={() => setOpenOnPath(null)}
              className="rounded-xl px-3 py-2.5 text-neutral-200 transition-colors hover:bg-neutral-900 hover:text-white"
            >
              Admin sign in
            </Link>

            <Link
              href="/properties"
              onClick={() => setOpenOnPath(null)}
              className="mt-2 flex h-11 items-center justify-center rounded-full bg-white px-4 text-sm font-medium text-neutral-950 transition-colors hover:bg-neutral-200"
            >
              See all properties
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}