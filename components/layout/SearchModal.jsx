"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CornerDownLeft, Search, X } from "lucide-react";
import { useUI } from "./UIProvider";
import { INSPIRATION, NAV, PROJECTS, SERVICES, CATEGORIES } from "@/lib/data";

const INDEX = [
  ...PROJECTS.map((p) => ({
    group: "Projects",
    title: p.title,
    meta: `${p.type} · ${p.location}`,
    href: `/projects/${p.slug}`,
    image: p.cover,
    text: `${p.title} ${p.category} ${p.type} ${p.location} ${p.excerpt} ${p.materials.join(" ")}`,
  })),
  ...SERVICES.map((s) => ({
    group: "Services",
    title: s.title,
    meta: s.short,
    href: `/services#${s.slug}`,
    image: s.image,
    text: `${s.title} ${s.short} ${s.body}`,
  })),
  ...CATEGORIES.map((c) => ({
    group: "Inspiration",
    title: c.title,
    meta: "Browse the inspiration library",
    href: `/inspiration?room=${c.key}`,
    image: c.image,
    text: `${c.title} ${INSPIRATION.filter((i) => i.room === c.key).map((i) => `${i.title} ${i.style}`).join(" ")}`,
  })),
  ...NAV.map((n) => ({ group: "Pages", title: n.label, meta: "Page", href: n.href, text: n.label })),
  { group: "Pages", title: "Saved images", meta: "Your favourites", href: "/saved", text: "saved favourites bookmarks" },
  { group: "Pages", title: "Start a Project", meta: "Project inquiry form", href: "/contact#inquiry", text: "start project inquiry quote form" },
];

const SUGGESTED = ["Kitchens", "Maison Noir", "Lighting Design", "Bathrooms", "Renovation"];

export default function SearchModal() {
  const { searchOpen, setSearchOpen } = useUI();
  const router = useRouter();
  const inputRef = useRef(null);
  const [q, setQ] = useState("");
  const [cursor, setCursor] = useState(0);

  const results = useMemo(() => {
    const terms = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!terms.length) return INDEX.filter((r) => r.group === "Projects").slice(0, 4);
    return INDEX.map((r) => {
      const hay = `${r.title} ${r.text}`.toLowerCase();
      if (!terms.every((t) => hay.includes(t))) return null;
      const score = terms.reduce((s, t) => s + (r.title.toLowerCase().includes(t) ? 3 : 1), 0);
      return { ...r, score };
    })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .slice(0, 9);
  }, [q]);

  useEffect(() => setCursor(0), [q]);

  useEffect(() => {
    if (!searchOpen) return;
    setQ("");
    const t = setTimeout(() => inputRef.current?.focus(), 60);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(t);
      document.body.style.overflow = prev;
    };
  }, [searchOpen]);

  const go = (r) => {
    if (!r) return;
    setSearchOpen(false);
    router.push(r.href);
  };

  const onKey = (e) => {
    if (e.key === "Escape") setSearchOpen(false);
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      setCursor((c) => Math.min(results.length - 1, c + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setCursor((c) => Math.max(0, c - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      go(results[cursor]);
    }
  };

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-start justify-center bg-espresso/60 px-3 pt-[12vh] backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && setSearchOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Search"
        >
          <motion.div
            initial={{ y: 24, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 12, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-2xl overflow-hidden rounded-2xl bg-ivory shadow-[0_40px_120px_-30px_rgba(0,0,0,.6)]"
            onKeyDown={onKey}
          >
            <div className="flex items-center gap-3 border-b border-espresso/10 px-5">
              <Search size={18} className="text-warmgrey" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search projects, services, rooms…"
                className="h-16 flex-1 bg-transparent text-[17px] text-espresso outline-none placeholder:text-warmgrey/70"
                aria-label="Search query"
                role="combobox"
                aria-expanded="true"
                aria-controls="search-results"
                aria-activedescendant={results[cursor] ? `sr-${cursor}` : undefined}
              />
              <button onClick={() => setSearchOpen(false)} aria-label="Close search" className="rounded-full p-2 text-warmgrey hover:bg-espresso/5">
                <X size={18} />
              </button>
            </div>

            {!q && (
              <div className="flex flex-wrap gap-2 px-5 pt-4">
                {SUGGESTED.map((s) => (
                  <button key={s} onClick={() => setQ(s)} className="chip border-espresso/15 text-charcoal hover:border-bronze hover:text-bronze">
                    {s}
                  </button>
                ))}
              </div>
            )}

            <ul id="search-results" role="listbox" className="max-h-[52vh] overflow-y-auto p-3">
              {results.length === 0 && (
                <li className="px-3 py-10 text-center text-warmgrey">
                  No results for “{q}”. Try a room, a style or a project name.
                </li>
              )}
              {results.map((r, i) => (
                <li key={`${r.group}-${r.href}`} id={`sr-${i}`} role="option" aria-selected={i === cursor}>
                  <button
                    onMouseEnter={() => setCursor(i)}
                    onClick={() => go(r)}
                    className={`flex w-full items-center gap-4 rounded-xl px-3 py-2.5 text-left transition-colors ${
                      i === cursor ? "bg-espresso text-ivory" : "text-espresso"
                    }`}
                  >
                    <span className="relative h-12 w-16 shrink-0 overflow-hidden rounded-md bg-sand/50">
                      {r.image ? (
                        <Image src={r.image} alt="" fill sizes="64px" className="object-cover" />
                      ) : (
                        <span className="flex h-full items-center justify-center font-serif text-lg">{r.title[0]}</span>
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-serif text-[19px] leading-tight">{r.title}</span>
                      <span className={`block truncate text-[12px] ${i === cursor ? "text-ivory/60" : "text-warmgrey"}`}>{r.meta}</span>
                    </span>
                    <span className={`label ${i === cursor ? "text-ivory/50" : "text-warmgrey/70"}`}>{r.group}</span>
                    {i === cursor ? <CornerDownLeft size={15} /> : <ArrowRight size={15} className="opacity-30" />}
                  </button>
                </li>
              ))}
            </ul>
            <div className="flex items-center justify-between border-t border-espresso/10 px-5 py-3 text-[11px] text-warmgrey">
              <span>↑ ↓ to navigate · Enter to open · Esc to close</span>
              <span>{results.length} results</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
