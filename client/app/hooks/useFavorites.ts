"use client";
import { useEffect, useState } from "react";
export function useFavorites() {
  const [ids, setIds] = useState<string[]>([]);
  useEffect(() => {
    try {
      setIds(JSON.parse(localStorage.getItem("fav") || "[]"));
    } catch {}
  }, []);
  const toggle = (id: string) =>
    setIds((cur) => {
      const next = cur.includes(id)
        ? cur.filter((x) => x !== id)
        : [...cur, id];
      try {
        localStorage.setItem("fav", JSON.stringify(next));
      } catch {}
      return next;
    });
  return { has: (id: string) => ids.includes(id), toggle };
}
