export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6" aria-label="Loading page">
      <div className="h-72 animate-pulse rounded-3xl bg-neutral-100 sm:h-96" />
      <div className="mt-10 h-8 w-56 animate-pulse rounded bg-neutral-100" />
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="overflow-hidden rounded-2xl border border-neutral-100">
            <div className="aspect-[4/3] animate-pulse bg-neutral-100" />
            <div className="space-y-3 p-4">
              <div className="h-5 w-2/3 animate-pulse rounded bg-neutral-100" />
              <div className="h-4 w-1/2 animate-pulse rounded bg-neutral-100" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
