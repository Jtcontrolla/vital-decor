"use client";

import { useCallback, useEffect, useState } from "react";

const KEY = "vdc:favourites";
const EVT = "vdc:favourites-change";

function read() {
  if (typeof window === "undefined") return [];
  try {
    const v = JSON.parse(window.localStorage.getItem(KEY) || "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

/** Favourites persisted in localStorage and synced across components & tabs. */
export function useFavourites() {
  const [ids, setIds] = useState([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setIds(read());
    setHydrated(true);
    const sync = () => setIds(read());
    window.addEventListener(EVT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const write = (next) => {
    window.localStorage.setItem(KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(EVT));
  };

  const toggle = useCallback((id) => {
    const cur = read();
    write(cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]);
  }, []);

  const clear = useCallback(() => write([]), []);
  const has = useCallback((id) => ids.includes(id), [ids]);

  return { ids, has, toggle, clear, hydrated };
}
