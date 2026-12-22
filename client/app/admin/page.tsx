"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Archive, Download, Plus, Search } from "lucide-react";
import { money } from "../lib/format";
import { REGIONS, select, textarea } from "../constants";
import {
  useCreateProperty,
  useArchiveProperty,
  useAdminProperties,
} from "../hooks/useProperties";
import { useRequests, useUpdateRequestStatus } from "../hooks/useRequests";
import type { PropertyType, RequestStatus } from "../lib/types";
import { Field } from "../components/field";
import { propertySchema, type PropertyFormInput, type PropertyFormValues } from "../lib/schemas/property";
import { useAdminStore } from "../lib/admin-store";
import { EmptyState, ErrorState } from "../components/query-state";
import { useAdminLogout } from "../hooks/useAuth";
import { MediaLibrary } from "./media-library";
import { ListingMediaUpload } from "./listing-media-upload";
import { useState } from "react";

const STATUSES: RequestStatus[] = ["New", "Contacted", "Closed"];
const empty: PropertyFormInput = {
  title: "",
  location: "",
  region: "Greater Accra",
  type: "House" as PropertyType,
  listing: "Sale" as "Sale" | "Rent",
  price: 0,
  beds: 0,
  baths: 0,
  area: 0,
  gps: "",
  images: [],
  videos: [],
  description: "",
  featuresText: "",
  status: "Published",
  featured: false,
  verified: false,
};
const fields = [
  ["location", "Location, e.g. Osu, Accra", "text"],
  ["price", "Price (GH₵)", "number"],
  ["area", "Area (m²)", "number"],
  ["beds", "Bedrooms", "number"],
  ["baths", "Bathrooms", "number"],
] as const;

function Bars({ data }: { data: [string, number][] }) {
  const max = Math.max(1, ...data.map(([, v]) => v));
  return (
    <div className="space-y-3">
      {data.map(([l, v]) => (
        <div
          key={l}
          className="grid grid-cols-[110px_1fr_24px] items-center gap-3 text-sm"
        >
          <span className="truncate text-neutral-600">{l}</span>
          <div className="h-2.5 rounded-full bg-neutral-100">
            <div
              className="h-full rounded-full bg-black"
              style={{ width: `${(v / max) * 100}%` }}
            />
          </div>
          <span className="text-right font-medium">{v}</span>
        </div>
      ))}
    </div>
  );
}

export default function Admin() {
  const tab = useAdminStore((state) => state.tab);
  const setTab = useAdminStore((state) => state.setTab);
  const q = useAdminStore((state) => state.search);
  const setQ = useAdminStore((state) => state.setSearch);
  const { register, handleSubmit, reset, getValues, setValue, formState: { errors } } = useForm<PropertyFormInput, unknown, PropertyFormValues>({
    resolver: zodResolver(propertySchema), defaultValues: empty,
  });
  const [mediaPending, setMediaPending] = useState(false);
  const [mediaVersion, setMediaVersion] = useState(0);
  const props = useAdminProperties();
  const reqs = useRequests();
  const archive = useArchiveProperty();
  const upd = useUpdateRequestStatus();
  const create = useCreateProperty();
  const logout = useAdminLogout();
  const P = props.data ?? [],
    R = reqs.data ?? [];
  const visibleProperties = P.filter((p) =>
    `${p.title} ${p.location}`.toLowerCase().includes(q.toLowerCase()),
  );
  const closed = R.filter((r) => r.status === "Closed").length;
  const kpis = [
    ["Active listings", P.length],
    ["New requests", R.filter((r) => r.status === "New").length],
    [
      "Closed rate",
      R.length ? `${Math.round((closed / R.length) * 100)}%` : "0%",
    ],
    [
      "Portfolio value",
      money(
        P.filter((p) => p.listing === "Sale").reduce((s, p) => s + p.price, 0),
      ),
    ],
  ];

  const exportCsv = () => {
    const rows = [
      ["Date", "Name", "Phone", "Property", "Type", "Status"],
      ...R.map((r) => [
        r.date,
        r.name,
        r.phone,
        r.propertyTitle,
        r.type,
        r.status,
      ]),
    ];
    const url = URL.createObjectURL(
      new Blob([rows.map((r) => r.map((c) => `"${c}"`).join(",")).join("\n")], {
        type: "text/csv",
      }),
    );
    Object.assign(document.createElement("a"), {
      href: url,
      download: "requests.csv",
    }).click();
  };

  return (
    <div className="page-enter mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-medium">Dashboard</h1>
          <p className="mt-1 text-sm text-neutral-500">Manage listings and incoming property requests.</p>
        </div>

        <div className="flex gap-2">
          <button className="flex gap-2 items-center bg-stone-900 hover:bg-stone-700 h-10 text-stone-100 rounded-2xl px-4 text-sm" onClick={() => setTab("new")}>
            <Plus size={16} />
            Add listing
          </button>
          <button className="flex gap-2 items-center  hover:bg-stone-100 h-10 text-stone-900 rounded-2xl px-4 text-sm" onClick={() => logout.mutate()} disabled={logout.isPending}>
            {logout.isPending ? "Signing out…" : "Sign out"}
          </button>
        </div>
      </div>

      {props.isError && <div className="mt-5"><ErrorState title="Listings couldn’t load" description="Check the server connection and try again." onRetry={() => void props.refetch()} /></div>}
      {reqs.isError && <div className="mt-5"><ErrorState title="Requests couldn’t load" description="Check the server connection and try again." onRetry={() => void reqs.refetch()} /></div>}

      <div data-reveal className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {kpis.map(([l, v]) => (
          <div key={l} className="rounded-2xl border border-neutral-200 p-5">
            <p className="text-sm text-neutral-500">{l}</p>
            <p className="mt-2 text-2xl font-semibold sm:text-3xl">{props.isLoading || reqs.isLoading ? "…" : props.isError || reqs.isError ? "–" : v}</p>
          </div>
        ))}
      </div>

      <div data-reveal className="mt-3 grid gap-3 lg:grid-cols-2">
        <div className="rounded-2xl border border-neutral-200 p-5">
          <h2 className="mb-4 font-medium">Listings by region</h2>
          {props.isLoading ? <div className="h-32 animate-pulse rounded-lg bg-neutral-100" /> : props.isError ? <p className="text-sm text-neutral-500">Listing data is unavailable.</p> : P.length === 0 ? <p className="text-sm text-neutral-500">No listings to chart yet.</p> : <Bars
            data={
              REGIONS.map((r) => [
                r,
                P.filter((p) => p.region === r).length,
              ]).filter(([, v]) => v) as [string, number][]
            }
          />}
        </div>
        <div className="rounded-2xl border border-neutral-200 p-5">
          <h2 className="mb-4 font-medium">Requests by type</h2>
          {reqs.isLoading ? <div className="h-32 animate-pulse rounded-lg bg-neutral-100" /> : reqs.isError ? <p className="text-sm text-neutral-500">Request data is unavailable.</p> : R.length === 0 ? <p className="text-sm text-neutral-500">No requests have arrived yet.</p> : <Bars
            data={(["Viewing", "Purchase", "Rent", "Info"] as const).map(
              (t) => [t, R.filter((r) => r.type === t).length],
            )}
          />}
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-1 border-b border-neutral-200 text-sm">
        {(
          [
            ["pipeline", "Request pipeline"],
            ["listings", "Listings"],
            ["new", "Add listing"],
            ["media", "Media"],
          ] as const
        ).map(([t, l]) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 ${tab === t ? "border-b-2 border-black font-medium" : "text-neutral-500"}`}
          >
            {l}
          </button>
        ))}
      </div>

      {tab === "media" && <MediaLibrary />}

      {tab === "pipeline" && (
        <>
          <div className="mt-4 flex justify-end">
            <button className="flex gap-2 items-center  hover:bg-stone-100 h-10 text-stone-900 rounded-2xl px-4 text-sm" onClick={exportCsv}>
              <Download size={16} />
              Export CSV
            </button>
          </div>
          <div className="mt-3 grid gap-4 md:grid-cols-3">
            {STATUSES.map((s) => (
              <div key={s} className="rounded-2xl bg-neutral-50 p-3">
                <p className="mb-3 px-1 text-sm font-medium">
                  {s}{" "}
                  <span className="text-neutral-400">
                    {R.filter((r) => r.status === s).length}
                  </span>
                </p>
                <div className="space-y-3">
                  {reqs.isLoading ? <div className="h-24 animate-pulse rounded-xl bg-neutral-200" /> : !reqs.isError && R.filter((r) => r.status === s).length === 0 ? <p className="rounded-xl border border-dashed border-neutral-300 bg-white px-3 py-6 text-center text-sm text-neutral-500">No {s.toLowerCase()} requests.</p> : R.filter((r) => r.status === s).map((r) => (
                    <div
                      key={r.id}
                      className="rounded-xl border border-neutral-200 bg-white p-4 text-sm"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-medium">{r.name}</p>
                        <span className="chip">{r.type}</span>
                      </div>
                      <a
                        href={`tel:${r.phone}`}
                        className="text-neutral-500 underline"
                      >
                        {r.phone}
                      </a>
                      <p className="mt-2">{r.propertyTitle}</p>
                      {r.message && (
                        <p className="mt-1 text-neutral-500">{r.message}</p>
                      )}
                      <div className="mt-3 flex gap-2">
                        {STATUSES.filter((x) => x !== s).map((x) => (
                          <button
                            key={x}
                            className="flex gap-2 items-center  hover:bg-stone-100 h-10 border border-neutral-200 text-stone-900 rounded-2xl px-4 text-sm"
                            onClick={() => upd.mutate({ id: r.id, status: x })}
                          >
                            Move to {x}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {tab === "listings" && (
        <div className="mt-4">
          <div className="relative max-w-sm">
            <Search
              size={16}
              className="absolute left-3 top-3.5 text-neutral-400"
            />
            <input
              className="inp pl-9"
              placeholder="Search listings"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
          {props.isError ? <div className="mt-4"><ErrorState title="Listings couldn’t load" description="Check the server connection and try again." onRetry={() => void props.refetch()} /></div> : props.isLoading ? <div className="mt-4 grid gap-3">{Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-14 animate-pulse rounded-lg bg-neutral-100" />)}</div> : visibleProperties.length === 0 ? <div className="mt-4"><EmptyState title={P.length === 0 ? "No listings yet" : "No listings found"} description={P.length === 0 ? "Add a property to start building your portfolio." : "Try changing your search, or clear it to see every listing."} actionLabel={P.length === 0 ? "Add listing" : "Clear search"} onAction={() => P.length === 0 ? setTab("new") : setQ("")} /></div> : <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="text-neutral-500">
                <tr>
                  <th className="py-2">Property</th>
                  <th>Region</th>
                  <th>Price</th>
                  <th>Title</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {visibleProperties.map((p) => (
                  <tr key={p.id} className="border-t border-neutral-200">
                    <td className="flex items-center gap-3 py-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.images?.[0] ?? ""}
                        alt=""
                        className="h-12 w-16 rounded-lg object-cover"
                      />
                      {p.title}
                    </td>
                    <td>{p.region}</td>
                    <td>{money(p.price)}</td>
                    <td>
                      <span
                        className={`chip ${p.verified ? "text-verified" : ""}`}
                      >
                        {p.verified ? "Verified" : "Pending"}
                      </span>
                    </td>
                    <td>
                      <button
                        aria-label="Archive listing"
                        onClick={() => archive.mutate(p.id)}
                      >
                        <Archive size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>}
        </div>
      )}

        <form
          className={`mt-6 max-w-3xl gap-3 sm:grid-cols-2 ${tab === "new" ? "grid" : "hidden"}`}
          onSubmit={handleSubmit((values) => create.mutate({
            title: values.title, location: values.location, region: values.region,
            type: values.type, listing: values.listing, price: values.price,
            beds: values.beds, baths: values.baths, area: values.area, gps: values.gps || null,
            verified: values.verified, featured: values.featured, images: values.images, videos: values.videos,
            description: values.description,
            features: values.featuresText.split(",").map((feature) => feature.trim()).filter(Boolean),
            status: values.status,
          }, { onSuccess: () => { reset(empty); setMediaVersion((version) => version + 1); setTab("listings"); } }))}
        >
          {create.isError && <div className="sm:col-span-2"><ErrorState title="Listing could not be saved" description="Check the details and server connection, then try again." /></div>}
          <Field<PropertyFormInput> name="title" title="Property title" placeholder="Title" register={register} errors={errors} required className="sm:col-span-2" />
          <label className="block text-sm">Region
            <select className={`${select} mt-1`} {...register("region")}>
              {REGIONS.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select></label>
          <label className="block text-sm">Property type
            <select className={`${select} mt-1`} {...register("type")}>
              {["House", "Apartment", "Townhouse", "Land", "Commercial"].map(
                (t) => (
                  <option key={t}>{t}</option>
                ),
              )}
            </select></label>
          <label className="block text-sm">Listing
            <select className={`${select} mt-1`} {...register("listing")}>
              <option>Sale</option>
              <option>Rent</option>
            </select></label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" {...register("verified")} />
            Title verified at Lands Commission
          </label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" {...register("featured")} /> Featured listing</label>
          {fields.map(([k, ph, t]) => (
            <Field<PropertyFormInput> key={k} name={k} title={ph} type={t} register={register} errors={errors} required={k === "price" || k === "area" || k === "location"} />
          ))}
          <Field<PropertyFormInput> name="gps" title="Ghana Post GPS" placeholder="GA-123-4567" register={register} errors={errors} />
          <ListingMediaUpload
            key={mediaVersion}
            onPendingChange={setMediaPending}
            error={errors.images?.message}
            onUploaded={(type, url) => {
              const field = type === "image" ? "images" : "videos";
              setValue(field, [...getValues(field), url], { shouldValidate: true, shouldDirty: true });
            }}
            onRemove={(type, url) => {
              const field = type === "image" ? "images" : "videos";
              setValue(field, getValues(field).filter((value) => value !== url), { shouldValidate: true, shouldDirty: true });
            }}
          />
          <Field<PropertyFormInput> name="description" title="Description" multiline register={register} errors={errors} className={`${textarea} sm:col-span-2`} placeholder="Describe the property" />
          <Field<PropertyFormInput> name="featuresText" title="Features" helperText="Separate features with commas." register={register} errors={errors} className="sm:col-span-2" placeholder="Fenced, Generator, Parking" />
          <label className="block text-sm">Listing status
            <select className={`${select} mt-1`} {...register("status")}><option>Published</option><option>Draft</option></select>
          </label>
          <button className="h-16 bg-stone-900 hover:bg-stone-700 rounded-2xl text-stone-100  flex items-center justify-center sm:col-span-2 disabled:opacity-50" disabled={create.isPending || mediaPending}>
            <Plus size={16} />
            {create.isPending ? "Saving…" : "Save listing"}
          </button>
        </form>
    </div>
  );
}
