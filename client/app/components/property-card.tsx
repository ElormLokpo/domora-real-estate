"use client";
import Link from "next/link";
import { Heart, BadgeCheck } from "lucide-react";
import { money } from "../lib/format";
import type { Property } from "../lib/types";
import { useFavorites } from "../hooks/useFavorites";
export default function PropertyCard({ p }: { p: Property }) {
  const { has, toggle } = useFavorites();
  return (
    <article data-reveal className="property-card-motion">
      <Link
        href={`/properties/${p.id}`}
        className="relative block aspect-[4/3] overflow-hidden rounded-lg bg-neutral-100"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={p.images?.[0] ?? ""}
          alt={p.title}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />
        {p.verified && (
          <span className="absolute left-3 top-3 flex items-center gap-1 rounded bg-white px-2 py-1 text-xs font-medium text-verified">
            <BadgeCheck size={14} />
            Title verified
          </span>
        )}
      </Link>
      <div className="mt-3 flex items-center justify-between">
        <p className="text-xl font-semibold">
          {money(p.price)}
          {p.listing === "Rent" && (
            <span className="text-sm font-normal text-neutral-500"> /year</span>
          )}
        </p>
        <button aria-label="Save" onClick={() => toggle(p.id)}>
          <Heart size={20} className={has(p.id) ? "fill-black" : ""} />
        </button>
      </div>
      <p className="mt-1 text-sm text-neutral-500">
        {p.beds ? `${p.beds} bds · ${p.baths} ba · ` : ""}
        {p.area} m²
      </p>
      <p className="text-sm">{p.location}</p>
    </article>
  );
}
