"use client";

import Link from "next/link";
import { AlertCircle, Home, RefreshCw } from "lucide-react";

export function EmptyState({
  title,
  description,
  actionLabel,
  actionHref,
  onAction,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 px-6 py-12 text-center">
      <span className="mx-auto flex size-11 items-center justify-center rounded-full bg-white text-neutral-500 shadow-sm">
        <Home size={19} />
      </span>
      <h2 className="mt-4 text-lg font-medium">{title}</h2>
      <p className="mx-auto mt-1 max-w-md text-sm leading-6 text-neutral-500">{description}</p>
      {actionLabel && actionHref && <Link className="btn-o mt-5" href={actionHref}>{actionLabel}</Link>}
      {actionLabel && onAction && <button className="btn-o mt-5" onClick={onAction}>{actionLabel}</button>}
    </div>
  );
}

export function ErrorState({
  title = "We couldn’t load this right now",
  description = "Check your connection and try again.",
  onRetry,
}: {
  title?: string;
  description?: string;
  onRetry?: () => void;
}) {
  return (
    <div className="rounded-2xl border border-red-200 bg-red-50/60 px-6 py-10 text-center" role="alert">
      <span className="mx-auto flex size-11 items-center justify-center rounded-full bg-white text-red-600">
        <AlertCircle size={19} />
      </span>
      <h2 className="mt-4 text-lg font-medium text-neutral-900">{title}</h2>
      <p className="mx-auto mt-1 max-w-md text-sm leading-6 text-neutral-600">{description}</p>
      {onRetry && (
        <button className="btn-o mt-5" onClick={onRetry}>
          <RefreshCw size={15} /> Try again
        </button>
      )}
    </div>
  );
}
