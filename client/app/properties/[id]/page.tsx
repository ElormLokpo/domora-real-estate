"use client";
import { useParams } from "next/navigation";
import { useState } from "react";
import { BadgeCheck, MapPin, MessageCircle } from "lucide-react";
import { money } from "../../lib/format";
import { useProperty } from "../../hooks/useProperties";
import { useCreateRequest } from "../../hooks/useRequests";
import type { RequestType } from "../../lib/types";
import { EmptyState, ErrorState } from "../../components/query-state";
import { input, select, textarea } from "../../constants";
import Navbar from "../../components/navbar";

export default function Detail() {
  const { id } = useParams<{ id: string }>();
  const { data: p, isLoading, isError, refetch } = useProperty(id);
  const create = useCreateRequest();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    type: "Viewing" as RequestType,
    message: "",
  });
  const [dep, setDep] = useState(30);
  const [yrs, setYrs] = useState(15);
  if (isLoading) return <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6" aria-label="Loading property">
    <div className="h-72 animate-pulse rounded-2xl bg-neutral-100 sm:h-[28rem]" />
    <div className="mt-8 h-40 max-w-2xl animate-pulse rounded-2xl bg-neutral-100" />
  </div>;
  if (isError) return <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6"><ErrorState title="Property details couldn’t load" onRetry={() => void refetch()} /></div>;
  if (!p) return <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6"><EmptyState title="This property is no longer available" description="It may have been removed or archived. Browse current listings to find another option." actionLabel="Browse properties" actionHref="/properties" /></div>;
  const loan = p.price * (1 - dep / 100),
    r = 0.24 / 12,
    n = yrs * 12;
  const monthly = (loan * r) / (1 - Math.pow(1 + r, -n));
  return (
    <>
      <>
        <Navbar />
      </>

      <div className="page-enter mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={p.images?.[0] ?? ""}
          alt={p.title}
          className="h-72 w-full rounded-lg object-cover sm:h-[28rem]"
        />
        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_580px]">
        <div data-reveal>
            <p className="flex items-center gap-1 text-sm text-neutral-500">
              <MapPin size={14} />
              {p.location}. Ghana Post GPS: {p.gps}
            </p>
            <h1 className="mt-2 text-3xl font-medium">{p.title}</h1>
            <p className="mt-3 text-4xl font-semibold">
              {money(p.price)}
              {p.listing === "Rent" && (
                <span className="text-base font-normal text-neutral-500">
                  {" "}
                  /year
                </span>
              )}
            </p>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-lg">
              <span>{p.area} m²</span>
              {!!p.beds && <span>{p.beds} beds</span>}
              {!!p.baths && <span>{p.baths} baths</span>}
              <span
                className={`flex items-center gap-1 text-base ${p.verified ? "text-verified" : "text-neutral-500"}`}
              >
                <BadgeCheck size={18} />
                {p.verified ? "Title verified" : "Title check in progress"}
              </span>
            </div>
            <p className="mt-6 max-w-2xl text-neutral-700">{p.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {p.features.map((f) => (
                <span
                  key={f}
                  className="rounded-full border border-neutral-300 px-3 py-1 text-sm"
                >
                  {f}
                </span>
              ))}
            </div>
            {p.listing === "Sale" && (
              <div className="mt-10 rounded-lg border border-neutral-200 p-5">
                <h2 className="font-medium">Mortgage estimate</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <label className="text-sm">
                    Deposit: {dep}%
                    <input
                      type="range"
                      min={10}
                      max={80}
                      value={dep}
                      onChange={(e) => setDep(+e.target.value)}
                      className="w-full accent-black"
                    />
                  </label>
                  <label className="text-sm">
                    Term: {yrs} years
                    <input
                      type="range"
                      min={5}
                      max={25}
                      value={yrs}
                      onChange={(e) => setYrs(+e.target.value)}
                      className="w-full accent-black"
                    />
                  </label>
                </div>
                <p className="mt-4 text-2xl font-semibold">
                  {money(monthly)}{" "}
                  <span className="text-sm font-normal text-neutral-500">
                    per month at 24% a year (estimate)
                  </span>
                </p>
              </div>
            )}
          </div>
          <aside data-reveal className="h-fit rounded-lg border-neutral-200 p-5 lg:sticky lg:top-24">
            {create.isSuccess ? (
              <p className="py-8 text-center">
                Request sent. An agent will call you on {form.phone}.
              </p>
            ) : (
              <form
                className="space-y-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  create.mutate({
                    ...form,
                    propertyId: p.id,
                  });
                }}
              >
                <h2 className="text-xl  mb-6 font-semibold">Send a request</h2>
                {create.isError && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">Your request could not be sent. Please try again.</p>}

                <div className="flex gap-3 mb-4">
                  <input
                    required
                    className={input}
                    placeholder="Full name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                  <input
                    required
                    className={input}
                    maxLength={10}
                    placeholder="Phone, e.g. 0244123456"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>

                <select
                  className={select}
                  value={form.type}
                  onChange={(e) =>
                    setForm({ ...form, type: e.target.value as RequestType })
                  }
                >
                  <option value="Viewing">Book a viewing</option>
                  <option value="Purchase">I want to buy</option>
                  <option value="Rent">I want to rent</option>
                  <option value="Info">Ask a question</option>
                </select>

                <textarea
                  className={textarea}
                  rows={3}
                  placeholder="Message"
                  required
                  minLength={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
                <button className="h-14 bg-stone-900 hover:bg-stone-700 rounded-xl text-stone-100 w-full" disabled={create.isPending}>
                  {create.isPending ? "Sending…" : "Send request"}
                </button>
                <a
                  className="btn-o w-full"
                  href={`https://wa.me/233244000000?text=${encodeURIComponent("Hi, I'm interested in " + p.title)}`}
                >
                  <MessageCircle size={16} />
                  Chat on WhatsApp
                </a>
              </form>
            )}
          </aside>
        </div>
      </div>
    </>
  );
}
