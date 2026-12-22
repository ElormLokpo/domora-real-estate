"use client";

import { useState } from "react";
import axios from "axios";
import Image from "next/image";
import { api } from "../api";

type UploadedMedia = { url: string; publicId: string; type: "image" | "video" };
type UploadItem = { file: File; status: "queued" | "uploading" | "done" | "error"; progress: number; result?: UploadedMedia; error?: string };

export function MediaLibrary() {
  const [items, setItems] = useState<UploadItem[]>([]);
  const [uploading, setUploading] = useState(false);
  const [notice, setNotice] = useState("");

  function selectFiles(files: FileList | null) {
    if (!files) return;
    const valid = Array.from(files).filter((file) =>
      (file.type.startsWith("image/") || file.type.startsWith("video/")) && file.size > 0 && file.size <= 100 * 1024 * 1024,
    );
    setNotice(valid.length === files.length ? "" : "Some files were skipped. Choose images or videos up to 100 MB each.");
    setItems((current) => [...current, ...valid.map((file): UploadItem => ({ file, status: "queued", progress: 0 }))]);
  }

  async function upload() {
    setUploading(true);
    setNotice("");
    const update = (index: number, patch: Partial<UploadItem>) =>
      setItems((current) => current.map((item, i) => i === index ? { ...item, ...patch } : item));
    for (let index = 0; index < items.length; index++) {
      const item = items[index];
      if (item.status !== "queued" && item.status !== "error") continue;
      update(index, { status: "uploading", progress: 0, error: undefined });
      const form = new FormData();
      form.append("file", item.file);
      try {
        const response = await api.post<{ data: UploadedMedia }>("/media/upload", form, {
          headers: { "Content-Type": "multipart/form-data" },
          onUploadProgress: (event) => {
            if (event.total) update(index, { progress: Math.round(event.loaded / event.total * 100) });
          },
        });
        update(index, { status: "done", progress: 100, result: response.data.data });
      } catch (error) {
        const message = axios.isAxiosError<{ message?: string }>(error) ? error.response?.data?.message : undefined;
        update(index, { status: "error", error: message ?? "Upload failed. Please try again." });
      }
    }
    setUploading(false);
  }

  async function copyUrl(url: string) {
    try {
      await navigator.clipboard.writeText(url);
      setNotice("Media URL copied.");
    } catch {
      setNotice("Could not copy the URL. Select it below to copy it manually.");
    }
  }

  return (
    <section className="mt-6 max-w-4xl rounded-2xl border border-neutral-200 p-5">
      <h2 className="text-xl font-medium">Media uploads</h2>
      <p className="mt-1 text-sm text-neutral-500">Upload images and videos to Cloudinary. Each file can be up to 100 MB.</p>
      <label className="mt-5 block text-sm font-medium">
        Choose files
        <input className="mt-2 block w-full rounded-xl border border-neutral-200 p-3 text-sm" type="file" accept="image/*,video/*" multiple disabled={uploading} onChange={(event) => {
          selectFiles(event.target.files);
          event.target.value = "";
        }} />
      </label>
      <button className="mt-4 rounded-2xl bg-stone-900 px-5 py-3 text-sm text-white disabled:opacity-50" disabled={uploading || !items.some((item) => item.status === "queued" || item.status === "error")} onClick={() => void upload()}>
        {uploading ? "Uploading…" : "Upload files"}
      </button>
      {notice && <p role="status" className="mt-3 text-sm text-neutral-600">{notice}</p>}
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {items.map((item, index) => (
          <article key={index} className="min-w-0 rounded-xl border border-neutral-200 p-3">
            {item.result?.type === "image" && <Image src={item.result.url} alt={item.file.name} width={640} height={320} unoptimized className="mb-3 h-40 w-full rounded-lg object-cover" />}
            {item.result?.type === "video" && <video src={item.result.url} controls className="mb-3 h-40 w-full rounded-lg bg-black" />}
            <p className="truncate text-sm font-medium">{item.file.name}</p>
            <p className="mt-1 text-sm text-neutral-500" role="status">{item.status === "uploading" ? `Uploading ${item.progress}%` : item.status === "done" ? "Uploaded" : item.status === "error" ? item.error : "Ready to upload"}</p>
            {item.result && <>
              <input aria-label="Media URL" readOnly value={item.result.url} className="mt-2 w-full rounded border border-neutral-200 px-2 py-1 text-xs" />
              <button className="mt-2 text-sm underline" onClick={() => void copyUrl(item.result!.url)}>Copy URL</button>
            </>}
          </article>
        ))}
      </div>
    </section>
  );
}
