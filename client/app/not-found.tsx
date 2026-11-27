import Link from "next/link";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 sm:px-6">
      <div className="rounded-2xl border border-neutral-200 px-6 py-12 text-center">
        <span className="mx-auto flex size-11 items-center justify-center rounded-full bg-neutral-50 text-neutral-500">
          <Home size={19} />
        </span>
        <p className="mt-4 text-sm font-medium text-neutral-500">404</p>
        <h1 className="mt-1 text-xl font-medium">We couldn’t find that page</h1>
        <p className="mt-2 text-sm text-neutral-600">The page may have moved or the address may be incorrect.</p>
        <Link href="/" className="btn mt-5">Back to home</Link>
      </div>
    </div>
  );
}
