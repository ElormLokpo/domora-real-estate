"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";


const links = [
  ["Buy", "/properties?listing=Sale"],
  ["Rent", "/properties?listing=Rent"],
  ["Land", "/properties?type=Land"],
  ["Commercial", "/properties?type=Commercial"],
];



export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar-enter pointer-events-none fixed top-0 right-0 left-0 z-30 w-full px-3 pt-3 sm:px-6">
      <div className="pointer-events-auto mx-auto flex h-14 w-full max-w-[680px] items-center justify-between rounded-full bg-neutral-950 p-1.5 text-white shadow-lg">
        <Link
          href="/"
          aria-label="Home"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-neutral-950 transition-transform hover:scale-105"
        >

          <span className="text-lg font-black italic tracking-tighter">D</span>
        </Link>


        <nav className="hidden items-center gap-6 text-sm font-medium text-neutral-100 md:flex lg:gap-8">
          {links.map(([label, href]) => (
            <Link
              key={label}
              href={href}
              className="transition-opacity hover:opacity-75"
            >
              {label}
            </Link>
          ))}
          <Link href="/admin/login" className="transition-opacity hover:opacity-75">Admin</Link>
        </nav>


        <div className="hidden items-center md:flex">
          <a
            href="properties"
            className="flex h-11 items-center justify-center rounded-full bg-white px-5 text-sm font-medium text-neutral-950 transition-colors hover:bg-neutral-200"
          >
            See all properties
          </a>
        </div>


        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors hover:bg-neutral-800 md:hidden"
          aria-label="Toggle Menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>


      {open && (
        <div className="mx-auto mt-2 flex max-w-[680px] flex-col gap-3 rounded-3xl bg-neutral-950 p-5 text-sm font-medium text-white shadow-xl md:hidden">
          
          <Link
            href={"/"}
            onClick={() => setOpen(false)}
            className="rounded-xl px-3 py-2 transition-colors hover:bg-neutral-900"
          >
            {"Home"}
          </Link>

          {links.map(([label, href]) => (
            <Link
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-2 transition-colors hover:bg-neutral-900"
            >
              {label}
            </Link>
          ))}
          <Link
            href="/admin/login"
            onClick={() => setOpen(false)}
            className="rounded-xl px-3 py-2 transition-colors hover:bg-neutral-900"
          >
            Admin sign in
          </Link>
          <a
            href="properties"
            onClick={() => setOpen(false)}
            className="mt-1 flex h-11 items-center justify-center rounded-full bg-white px-4 text-sm font-medium text-neutral-950 transition-colors hover:bg-neutral-200"
          >
            See all properties
          </a>
        </div>
      )}
    </header>
  );
}
