"use client";

import { AlertCircle, RefreshCw } from "lucide-react";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 sm:px-6">
      <div className="rounded-2xl border border-red-200 bg-red-50/60 px-6 py-12 text-center">
        <span className="mx-auto flex size-11 items-center justify-center rounded-full bg-white text-red-600">
          <AlertCircle size={19} />
        </span>
        <h1 className="mt-4 text-xl font-medium">This page ran into a problem</h1>
        <p className="mt-2 text-sm text-neutral-600">Try loading the page again. Your saved listings are still available.</p>
        <button className="btn-o mt-5" onClick={reset}><RefreshCw size={15} /> Try again</button>
      </div>
    </div>
  );
}
