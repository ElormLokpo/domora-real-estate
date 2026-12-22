"use client";

import { useState } from "react";
import Image from "next/image";

export function PropertyGallery({ images = [], videos = [], title }: { images?: string[]; videos?: string[]; title: string }) {
  const [selected, setSelected] = useState(0);
  const media = [
    ...images.map((url) => ({ url, type: "image" as const })),
    ...videos.map((url) => ({ url, type: "video" as const })),
  ];
  const current = media[selected];
  if (!current) return <div className="h-72 rounded-lg bg-neutral-100 sm:h-[28rem]" aria-label="No property media" />;

  return <section aria-label="Property media">
    {current.type === "image" ? <Image src={current.url} alt={`${title}, image ${selected + 1}`} width={1400} height={560} unoptimized className="h-72 w-full rounded-lg object-cover sm:h-[28rem]" />
      : <video key={current.url} src={current.url} controls className="h-72 w-full rounded-lg bg-black sm:h-[28rem]" />}
    {media.length > 1 && <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
      {media.map((item, index) => <button key={`${item.url}-${index}`} type="button" aria-label={`${item.type} ${index + 1}`} aria-pressed={selected === index} onClick={() => setSelected(index)} className={`shrink-0 overflow-hidden rounded-lg border-2 ${selected === index ? "border-stone-900" : "border-transparent"}`}>
        {item.type === "image" ? <Image src={item.url} alt="" width={96} height={64} unoptimized className="h-16 w-24 object-cover" />
          : <span className="flex h-16 w-24 items-center justify-center bg-stone-900 text-sm text-white">Video {index + 1}</span>}
      </button>)}
    </div>}
  </section>;
}
