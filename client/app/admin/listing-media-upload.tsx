"use client";

import { useEffect, useRef, useState } from "react";
import axios from "axios";
import Image from "next/image";
import { api } from "../api";

type MediaType = "image" | "video";
type Item = {
  id: number;
  file: File;
  preview: string;
  type: MediaType;
  status: "queued" | "uploading" | "done" | "error";
  progress: number;
  url?: string;
  message?: string;
};

export function ListingMediaUpload({ onUploaded, onRemove, onPendingChange, error }: {
  onUploaded: (type: MediaType, url: string) => void;
  onRemove: (type: MediaType, url: string) => void;
  onPendingChange: (pending: boolean) => void;
  error?: string;
}) {
  const [items, setItems] = useState<Item[]>([]);
  const [notice, setNotice] = useState("");
  const previews = useRef(new Set<string>());
  const nextId = useRef(0);
  const uploading = items.some((item) => item.status === "uploading");
  const pending = items.some((item) => item.status !== "done");

  useEffect(() => {
    onPendingChange(pending);
  }, [pending, onPendingChange]);

  useEffect(() => {
    const urls = previews.current;
    return () => { urls.forEach((url) => URL.revokeObjectURL(url)); urls.clear(); };
  }, []);

  function select(files: FileList | null) {
    if (!files) return;
    const added: Item[] = [];
    let skipped = false;
    for (const file of Array.from(files)) {
      const type = file.type.startsWith("image/") ? "image" : file.type.startsWith("video/") ? "video" : null;
      if (!type || file.size === 0 || file.size > 100 * 1024 * 1024) { skipped = true; continue; }
      const preview = URL.createObjectURL(file);
      previews.current.add(preview);
      added.push({ id: nextId.current++, file, preview, type, status: "queued", progress: 0 });
    }
    setNotice(skipped ? "Choose image or video files up to 100 MB each. Invalid files were skipped." : "");
    setItems((current) => [...current, ...added]);
  }

  function update(id: number, patch: Partial<Item>) {
    setItems((current) => current.map((item) => item.id === id ? { ...item, ...patch } : item));
  }

  function remove(item: Item) {
    if (item.url) onRemove(item.type, item.url);
    URL.revokeObjectURL(item.preview);
    previews.current.delete(item.preview);
    setItems((current) => current.filter((entry) => entry.id !== item.id));
  }

  async function upload() {
    const queue = items.filter((item) => item.status === "queued" || item.status === "error");
    if (!queue.length) return;
    setItems((current) => current.map((item) => queue.some((entry) => entry.id === item.id)
      ? { ...item, status: "uploading", progress: 0, message: undefined } : item));
    for (const item of queue) {
      const form = new FormData();
      form.append("file", item.file);
      try {
        const response = await api.post<{ data: { url: string; type: MediaType } }>("/media/upload", form, {
          headers: { "Content-Type": "multipart/form-data" },
          onUploadProgress: (event) => {
            if (event.total) update(item.id, { progress: Math.round(event.loaded / event.total * 100) });
          },
        });
        const { url, type } = response.data.data;
        onUploaded(type, url);
        update(item.id, { status: "done", progress: 100, url });
      } catch (cause) {
        const message = axios.isAxiosError<{ message?: string }>(cause) ? cause.response?.data?.message : undefined;
        update(item.id, { status: "error", message: message ?? "Upload failed. Please try again." });
      }
    }
  }

  return (
    <section className="rounded-2xl border border-neutral-200 p-4 sm:col-span-2">
      <h2 className="font-medium">Listing images and videos</h2>
      <p className="mt-1 text-sm text-neutral-500">Add at least one image. The first uploaded image is the cover. Files can be up to 100 MB each.</p>
      <label className="mt-4 block text-sm font-medium">
        Choose images or videos
        <input type="file" accept="image/*,video/*" multiple disabled={uploading} className="mt-2 block w-full rounded-xl border border-neutral-200 p-3 text-sm" onChange={(event) => {
          select(event.target.files);
          event.target.value = "";
        }} />
      </label>
      {notice && <p role="alert" className="mt-2 text-sm text-amber-700">{notice}</p>}
      {error && <p role="alert" className="mt-2 text-sm text-red-600">{error}</p>}
      {items.length > 0 && <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {items.map((item) => <article key={item.id} className="min-w-0 rounded-xl border border-neutral-200 p-3">
          {item.type === "image" ? <Image src={item.preview} alt={`Preview of ${item.file.name}`} width={480} height={320} unoptimized className="h-40 w-full rounded-lg object-cover" />
            : <video src={item.preview} controls preload="metadata" className="h-40 w-full rounded-lg bg-black" />}
          <p className="mt-2 truncate text-sm font-medium">{item.file.name}</p>
          <p role="status" className="text-sm text-neutral-500">{item.status === "uploading" ? `Uploading ${item.progress}%` : item.status === "done" ? "Uploaded" : item.status === "error" ? item.message : "Ready to upload"}</p>
          <button type="button" disabled={uploading} onClick={() => remove(item)} className="mt-2 text-sm underline disabled:opacity-50">Remove</button>
        </article>)}
      </div>}
      {pending && <button type="button" disabled={uploading} onClick={() => void upload()} className="mt-4 rounded-xl bg-stone-900 px-4 py-2 text-sm text-white disabled:opacity-50">{uploading ? "Uploading…" : "Upload selected files"}</button>}
    </section>
  );
}
