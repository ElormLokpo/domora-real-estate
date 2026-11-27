"use client";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { LayoutGrid, List, SlidersHorizontal, X } from "lucide-react";
import { money } from "../lib/format";
import { REGIONS } from "../constants";
import { useProperties } from "../hooks/useProperties";
import PropertyCard from "../components/property-card";
import Skeleton from "../components/skeleton";
import { EmptyState, ErrorState } from "../components/query-state";
import { useDebounce } from "../hooks/useDebounce";
import Navbar from "../components/navbar";

const TYPES = ["House", "Apartment", "Townhouse", "Land", "Commercial"];
const MAX = 6000000;
const LISTINGS = ["Sale", "Rent"];

function readFilters(params: URLSearchParams) {
  const type = params.get("type") ?? "";
  const listing = params.get("listing") ?? "";
  const region = params.get("region") ?? "";
  const rawPrice = Number(params.get("maxPrice"));
  const rawBeds = Number(params.get("beds"));

  return {
    q: params.get("q")?.trim() ?? "",
    type: TYPES.includes(type) ? type : "",
    listing: LISTINGS.includes(listing) ? listing : "",
    region: REGIONS.includes(region) ? region : "",
    maxPrice: Number.isFinite(rawPrice) && rawPrice > 0
      ? Math.min(MAX, Math.max(50000, Math.round(rawPrice / 50000) * 50000))
      : MAX,
    beds: Number.isInteger(rawBeds) && rawBeds > 0 ? Math.min(rawBeds, 4) : 0,
  };
}

function Listings() {
  const sp = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const paramsKey = sp.toString();
  const urlFilters = useMemo(() => readFilters(new URLSearchParams(paramsKey)), [paramsKey]);
  const paramsRef = useRef(paramsKey);
  const [searchText, setSearchText] = useState(urlFilters.q);
  const debouncedSearch = useDebounce(searchText);
  const lastUrlQuery = useRef(urlFilters.q);
  const skipSearchWrite = useRef(false);
  const [sort, setSort] = useState("newest");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [open, setOpen] = useState(false);
  const { data, isLoading, isFetching, isPlaceholderData, isError, refetch } = useProperties({
    q: urlFilters.q || undefined,
    type: urlFilters.type || undefined,
    listing: urlFilters.listing || undefined,
    region: urlFilters.region || undefined,
    maxPrice: urlFilters.maxPrice < MAX ? urlFilters.maxPrice : undefined,
    beds: urlFilters.beds || undefined,
  });

  useEffect(() => {
    paramsRef.current = paramsKey;
  }, [paramsKey]);

  useEffect(() => {
    if (lastUrlQuery.current === urlFilters.q) return;
    lastUrlQuery.current = urlFilters.q;
    skipSearchWrite.current = true;
    setSearchText(urlFilters.q);
  }, [paramsKey, urlFilters.q]);

  useEffect(() => {
    if (skipSearchWrite.current) {
      if (debouncedSearch.trim() === urlFilters.q) skipSearchWrite.current = false;
      return;
    }
    const query = debouncedSearch.trim();
    if (query === urlFilters.q) return;

    const params = new URLSearchParams(paramsRef.current);
    if (query) params.set("q", query);
    else params.delete("q");
    const next = params.toString();
    paramsRef.current = next;
    router.replace(next ? `${pathname}?${next}` : pathname, { scroll: false });
  }, [debouncedSearch, paramsKey, pathname, router, urlFilters.q]);

  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(paramsRef.current);
    if (value) params.set(key, value);
    else params.delete(key);
    const next = params.toString();
    paramsRef.current = next;
    router.replace(next ? `${pathname}?${next}` : pathname, { scroll: false });
  };

  const updateSearch = (value: string) => setSearchText(value);
  const clearFilters = () => {
    setSearchText("");
    paramsRef.current = "";
    router.replace(pathname, { scroll: false });
    setOpen(false);
  };

  const rows = useMemo(() => {
    const r = [...(data ?? [])];
    if (sort === "newest") {
      r.sort((a, b) => Date.parse(b.createdAt ?? "") - Date.parse(a.createdAt ?? ""));
    }
    if (sort === "low") r.sort((a, b) => a.price - b.price);
    if (sort === "high") r.sort((a, b) => b.price - a.price);
    if (sort === "area") r.sort((a, b) => b.area - a.area);
    return r;
  }, [data, sort]);

  const chips = [
    urlFilters.listing && [urlFilters.listing === "Sale" ? "For sale" : "For rent", "listing"],
    urlFilters.type && [urlFilters.type, "type"],
    urlFilters.region && [urlFilters.region, "region"],
    urlFilters.q && [`"${urlFilters.q}"`, "q"],
    urlFilters.beds && [`${urlFilters.beds}+ beds`, "beds"],
    urlFilters.maxPrice < MAX && [`Under GH₵${urlFilters.maxPrice.toLocaleString()}`, "maxPrice"],
  ].filter(Boolean) as [string, string][];
  const clear = (key: string) => updateParam(key, "");

  const panel = (
    <aside className="w-full max-w-sm bg-white p-5">
      <div className="space-y-6">
        {/* Listing Type Segmented Control */}
        <div
          role="group"
          aria-label="Listing type"
          className="grid grid-cols-3 gap-1 rounded-xl bg-neutral-100 p-1 text-sm font-medium"
        >
          {[
            ["", "All"],
            ["Sale", "Buy"],
            ["Rent", "Rent"],
          ].map(([v, l]) => {
              const active = urlFilters.listing === v;
            return (
              <button
                key={l}
                type="button"
                onClick={() => updateParam("listing", v)}
                className={`rounded-lg py-2 transition-all duration-150 ${active
                    ? "bg-white text-neutral-900 shadow-xs ring-1 ring-neutral-950/5"
                    : "text-neutral-600 hover:text-neutral-900"
                  }`}
              >
                {l}
              </button>
            );
          })}
        </div>

        {/* Area Search */}
        <div>
          <label
            htmlFor="filter-area"
            className="mb-1.5 block text-xs font-semibold tracking-wide text-neutral-500 uppercase"
          >
            Location
          </label>
          <div className="relative">
            <svg
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-neutral-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
              />
            </svg>
            <input
              id="filter-area"
              type="text"
              placeholder="Search area or neighborhood..."
              value={searchText}
              onChange={(e) => updateSearch(e.target.value)}
              className="w-full rounded-xl border border-neutral-200 bg-neutral-50/50 py-2.5 pr-3.5 pl-10 text-sm text-neutral-900 placeholder-neutral-400 transition focus:border-neutral-900 focus:bg-white focus:ring-2 focus:ring-neutral-900/10 focus:outline-none"
            />
          </div>
        </div>

        {/* Property Type Pills */}
        <div>
          <p className="mb-2.5 text-xs font-semibold tracking-wide text-neutral-500 uppercase">
            Property type
          </p>
          <div className="flex flex-wrap gap-2">
            {TYPES.map((t) => {
              const active = urlFilters.type === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => updateParam("type", active ? "" : t)}
                  className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-all duration-150 ${active
                      ? "border-neutral-900 bg-neutral-900 text-white shadow-xs"
                      : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-300 hover:bg-neutral-50"
                    }`}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bedrooms Selector */}
        <div>
          <p className="mb-2.5 text-xs font-semibold tracking-wide text-neutral-500 uppercase">
            Bedrooms
          </p>
          <div className="grid grid-cols-5 gap-1.5">
            {[0, 1, 2, 3, 4].map((n) => {
              const active = urlFilters.beds === n;
              return (
                <button
                  key={n}
                  type="button"
                  onClick={() => updateParam("beds", n ? String(n) : "")}
                  className={`rounded-xl border py-2 text-sm font-medium transition-all duration-150 ${active
                      ? "border-neutral-900 bg-neutral-900 text-white shadow-xs"
                      : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-300 hover:bg-neutral-50"
                    }`}
                >
                  {n ? `${n}+` : "Any"}
                </button>
              );
            })}
          </div>
        </div>

        {/* Region Select */}
        <div>
          <label
            htmlFor="filter-region"
            className="mb-1.5 block text-xs font-semibold tracking-wide text-neutral-500 uppercase"
          >
            Region
          </label>
          <select
            id="filter-region"
            value={urlFilters.region}
            onChange={(e) => updateParam("region", e.target.value)}
            className="w-full rounded-xl border border-neutral-200 bg-neutral-50/50 px-3.5 py-2.5 text-sm text-neutral-900 transition focus:border-neutral-900 focus:bg-white focus:ring-2 focus:ring-neutral-900/10 focus:outline-none"
          >
            <option value="">All regions</option>
            {REGIONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>

        {/* Max Price Slider */}
        <div className="rounded-xl bg-neutral-50 p-3.5 ring-1 ring-neutral-200/70">
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <label
              htmlFor="filter-max-price"
              className="text-xs font-semibold tracking-wide text-neutral-500 uppercase"
            >
              Max price
            </label>
            <span className="rounded-md bg-white px-2.5 py-1 text-sm font-semibold text-neutral-900 shadow-2xs ring-1 ring-neutral-200/80">
              GH₵{urlFilters.maxPrice.toLocaleString()}
            </span>
          </div>
          <input
            id="filter-max-price"
            type="range"
            min={50000}
            max={MAX}
            step={50000}
            value={urlFilters.maxPrice}
            onChange={(e) => updateParam("maxPrice", Number(e.target.value) >= MAX ? "" : e.target.value)}
            className="h-2 w-full cursor-pointer accent-neutral-900"
          />
          <div className="mt-1.5 flex justify-between text-[11px] font-medium text-neutral-400">
            <span>GH₵50k</span>
            <span>GH₵{Math.round(MAX / 1000).toLocaleString()}k</span>
          </div>
        </div>

        {/* Reset Action */}
        <div className="border-t border-neutral-100 pt-4">
          <button
            type="button"
            onClick={clearFilters}
            className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-sm font-medium text-neutral-700 transition hover:border-neutral-300 hover:bg-neutral-50 hover:text-neutral-900 active:scale-[0.99]"
          >
            Clear all filters
          </button>
        </div>
      </div>
    </aside>
  );
  return (
    <>
      <div className="mb-18">
        <Navbar />
      </div>

      <div className="page-enter mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-medium">Properties in Ghana</h1>
            <p className="mt-1 text-sm text-neutral-500">
              {searchText.trim() !== urlFilters.q
                ? "Searching…"
                : isFetching && !isLoading
                  ? "Updating results…"
                  : isError
                ? "Listings unavailable"
                : isLoading
                  ? "Loading…"
                  : `${rows.length} ${rows.length === 1 ? "property" : "properties"} found`}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-o lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="property-filters">
              <SlidersHorizontal size={16} /> Filters{chips.length > 0 ? ` (${chips.length})` : ""}
            </button>
            <label className="sr-only" htmlFor="property-sort">Sort properties</label>
            <select id="property-sort" className="inp w-auto!" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="newest">Newest</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
              <option value="area">Largest first</option>
            </select>
            <div className="hidden overflow-hidden rounded-lg border border-neutral-300 sm:flex" role="group" aria-label="Results view">
              {([["grid", LayoutGrid], ["list", List]] as const).map(([value, Icon]) => (
                <button key={value} type="button" aria-label={`${value} view`} aria-pressed={view === value} onClick={() => setView(value)} className={`p-2.5 ${view === value ? "bg-black text-white" : "hover:bg-neutral-50"}`}>
                  <Icon size={16} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {chips.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {chips.map(([l, k]) => (
            <button key={k} className="chip" onClick={() => clear(k)}>
                {l}
                <X size={12} />
              </button>
            ))}
          </div>
        )}

        <div className="mt-6 grid gap-8 lg:grid-cols-[270px_1fr]">
          <aside
            id="property-filters"
            className={`${open ? "block" : "hidden"} h-fit rounded-2xl border border-neutral-200 lg:sticky lg:top-24 lg:block`}
          >
            {panel}
          </aside>
          <section data-reveal>
            {isError ? (
              <ErrorState onRetry={() => void refetch()} />
            ) : isLoading || (isPlaceholderData && rows.length === 0) ? (
              <div className={view === "grid" ? "grid gap-6 sm:grid-cols-2 xl:grid-cols-3" : "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"}>
                <Skeleton n={6} />
              </div>
            ) : rows.length === 0 ? (
              <EmptyState
                title={urlFilters.q ? `No properties found for “${urlFilters.q}”` : "No properties match those filters"}
                description="Try a wider price range or remove a filter to see more listings."
                actionLabel="Clear all filters"
                onAction={clearFilters}
              />
            ) : view === "grid" ? (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {rows.map((p) => <PropertyCard key={p.id} p={p} />)}
              </div>
            ) : (
              <div className="space-y-4">
                {rows.map((p) => (
                  <Link
                    key={p.id}
                    href={`/properties/${p.id}`}
                    className="flex gap-4 rounded-2xl border border-neutral-200 p-3 hover:shadow-md"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.images?.[0] ?? ""}
                      alt={p.title}
                      className="aspect-[4/3] w-36 rounded-xl object-cover sm:w-60"
                    />
                    <div className="min-w-0 py-1">
                      <p className="text-xl font-semibold">
                        {money(p.price)}
                        {p.listing === "Rent" && (
                          <span className="text-sm font-normal text-neutral-500">
                            {" "}
                            /year
                          </span>
                        )}
                      </p>
                      <p className="mt-1 font-medium">{p.title}</p>
                      <p className="text-sm text-neutral-500">
                        {p.location} · {p.beds ? `${p.beds} beds · ` : ""}
                        {p.area} m²
                      </p>
                      <p className="mt-2 hidden text-sm text-neutral-600 sm:block">
                        {p.description}
                      </p>
                      {p.verified && (
                        <span className="chip mt-2 text-verified">
                          Title verified
                        </span>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>

    </>
  );
}
export default function Page() {
  return (
    <Suspense fallback={<div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:grid-cols-2 lg:grid-cols-3 sm:px-6"><Skeleton n={6} /></div>}>
      <Listings />
    </Suspense>
  );
}
