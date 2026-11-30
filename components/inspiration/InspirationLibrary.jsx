"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Expand, Heart, Search, SlidersHorizontal, X } from "lucide-react";
import Lightbox from "@/components/ui/Lightbox";
import { INSPIRATION, ROOMS, STYLES } from "@/lib/data";
import { useFavourites } from "@/lib/useFavourites";

const roomTitle = (k) => ROOMS.find((r) => r.key === k)?.title || k;

export default function InspirationLibrary({ limit, syncUrl = false, onlySaved = false, compact = false }) {
  const [q, setQ] = useState("");
  const [room, setRoom] = useState("all");
  const [style, setStyle] = useState("all");
  const [savedOnly, setSavedOnly] = useState(onlySaved);
  const [lightbox, setLightbox] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const { has, toggle, ids, hydrated } = useFavourites();

  // read initial filters from the URL (?room=kitchen&style=Dark%20Luxe&q=oak)
  useEffect(() => {
    if (!syncUrl) return;
    const p = new URLSearchParams(window.location.search);
    if (p.get("room")) setRoom(p.get("room"));
    if (p.get("style")) setStyle(p.get("style"));
    if (p.get("q")) setQ(p.get("q"));
  }, [syncUrl]);

  useEffect(() => {
    if (!syncUrl) return;
    const p = new URLSearchParams();
    if (room !== "all") p.set("room", room);
    if (style !== "all") p.set("style", style);
    if (q) p.set("q", q);
    const s = p.toString();
    window.history.replaceState(null, "", s ? `?${s}` : window.location.pathname);
  }, [room, style, q, syncUrl]);

  const filtered = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    return INSPIRATION.filter((i) => {
      if (room !== "all" && i.room !== room) return false;
      if (style !== "all" && i.style !== style) return false;
      if (savedOnly && !ids.includes(i.id)) return false;
      const hay = `${i.title} ${i.style} ${roomTitle(i.room)}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
  }, [q, room, style, savedOnly, ids]);

  const shown = limit ? filtered.slice(0, limit) : filtered;
  const viewerItems = shown.map((i) => ({ id: i.id, title: i.title, subtitle: `${roomTitle(i.room)} · ${i.style}` }));
  const activeFilters = (room !== "all") + (style !== "all") + (q ? 1 : 0) + (savedOnly && !onlySaved ? 1 : 0);

  const reset = () => {
    setQ("");
    setRoom("all");
    setStyle("all");
    if (!onlySaved) setSavedOnly(false);
  };

  return (
    <div>
      {/* toolbar */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <label className="relative flex flex-1 items-center">
          <Search size={17} className="pointer-events-none absolute left-4 text-warmgrey" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search inspiration — try “oak”, “marble”, “pool”…"
            aria-label="Search inspiration"
            className="h-14 w-full rounded-full border border-espresso/15 bg-ivory pl-12 pr-12 text-[15px] outline-none transition-colors focus:border-bronze"
          />
          {q && (
            <button onClick={() => setQ("")} aria-label="Clear search" className="absolute right-4 text-warmgrey hover:text-espresso">
              <X size={16} />
            </button>
          )}
        </label>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowFilters((s) => !s)}
            aria-expanded={showFilters}
            className={`chip flex h-14 items-center gap-2 !px-5 ${showFilters ? "border-espresso bg-espresso text-ivory" : "border-espresso/15 text-espresso hover:border-espresso"}`}
          >
            <SlidersHorizontal size={15} /> Styles {style !== "all" && "· 1"}
          </button>
          {!onlySaved && (
            <button
              onClick={() => setSavedOnly((s) => !s)}
              aria-pressed={savedOnly}
              className={`chip flex h-14 items-center gap-2 !px-5 ${savedOnly ? "border-bronze bg-bronze text-ivory" : "border-espresso/15 text-espresso hover:border-espresso"}`}
            >
              <Heart size={15} className={savedOnly ? "fill-ivory" : ""} /> Saved {hydrated && ids.length > 0 && `(${ids.length})`}
            </button>
          )}
        </div>
      </div>

      {/* room filter */}
      <div className="no-scrollbar -mx-5 mt-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filter by room">
        {[{ key: "all", title: "All rooms" }, ...ROOMS].map((r) => (
          <button
            key={r.key}
            onClick={() => setRoom(r.key)}
            aria-pressed={room === r.key}
            className={`chip shrink-0 ${room === r.key ? "border-espresso bg-espresso text-ivory" : "border-espresso/15 text-charcoal hover:border-espresso/50"}`}
          >
            {r.title}
          </button>
        ))}
      </div>

      <AnimatePresence initial={false}>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-4 flex flex-wrap gap-2 rounded-2xl border border-espresso/10 bg-champagne/40 p-4" role="group" aria-label="Filter by design style">
              <span className="label mr-2 self-center text-warmgrey">Design style</span>
              {["all", ...STYLES].map((s) => (
                <button
                  key={s}
                  onClick={() => setStyle(s)}
                  aria-pressed={style === s}
                  className={`chip ${style === s ? "border-bronze bg-bronze text-ivory" : "border-espresso/15 bg-ivory text-charcoal hover:border-bronze"}`}
                >
                  {s === "all" ? "Any style" : s}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-6 flex items-center justify-between text-[13px] text-warmgrey" aria-live="polite">
        <span>
          {filtered.length} {filtered.length === 1 ? "image" : "images"}
          {room !== "all" && ` · ${roomTitle(room)}`}
          {style !== "all" && ` · ${style}`}
        </span>
        {activeFilters > 0 && (
          <button onClick={reset} className="underline-offset-4 hover:text-espresso hover:underline">
            Clear filters
          </button>
        )}
      </div>

      {/* masonry grid */}
      {shown.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-espresso/20 px-6 py-20 text-center">
          <p className="font-serif text-[30px] text-espresso">{savedOnly ? "No saved images yet." : "Nothing matches those filters."}</p>
          <p className="mt-2 text-[14px] text-warmgrey">
            {savedOnly ? "Tap the heart on any image to keep it here." : "Try another room, a different style, or clear your search."}
          </p>
          {savedOnly ? (
            <Link href="/inspiration" className="btn btn-dark mt-6">
              Browse inspiration <ArrowUpRight size={15} />
            </Link>
          ) : (
            <button onClick={reset} className="btn btn-dark mt-6">
              Reset filters
            </button>
          )}
        </div>
      ) : (
        <ul className={`mt-8 gap-4 ${compact ? "columns-2 md:columns-3 lg:columns-4" : "columns-2 md:columns-3 xl:columns-4"}`}>
          <AnimatePresence initial={false}>
            {shown.map((img, i) => {
              const saved = has(img.id);
              return (
                <motion.li
                  key={img.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative mb-4 break-inside-avoid overflow-hidden rounded-sm bg-sand/40"
                >
                  <button onClick={() => setLightbox(i)} className="relative block w-full" aria-label={`View ${img.title} fullscreen`} style={{ aspectRatio: `${img.w}/${img.h}` }}>
                    <Image
                      src={img.id}
                      alt={img.title}
                      fill
                      sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 48vw"
                      className="object-cover transition-transform duration-[1.4s] ease-lux group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-espresso/75 via-espresso/0 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <span className="absolute bottom-0 left-0 right-0 translate-y-2 p-4 text-left opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      <span className="block font-serif text-[19px] leading-tight text-ivory">{img.title}</span>
                      <span className="block text-[11px] text-ivory/70">
                        {roomTitle(img.room)} · {img.style}
                      </span>
                    </span>
                    <span className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-ivory/85 text-espresso opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                      <Expand size={14} />
                    </span>
                  </button>
                  <button
                    onClick={() => toggle(img.id)}
                    aria-pressed={saved}
                    aria-label={saved ? `Remove ${img.title} from saved` : `Save ${img.title}`}
                    className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur transition-all ${
                      saved ? "bg-bronze text-ivory" : "bg-ivory/85 text-espresso opacity-100 md:opacity-0 md:group-hover:opacity-100"
                    } focus-visible:opacity-100`}
                  >
                    <motion.span key={String(saved)} initial={{ scale: 0.6 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 18 }}>
                      <Heart size={15} className={saved ? "fill-ivory" : ""} />
                    </motion.span>
                  </button>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      )}

      {limit && filtered.length > limit && (
        <div className="mt-10 text-center">
          <Link
            href={`/inspiration${room !== "all" || style !== "all" || q ? `?${new URLSearchParams({ ...(room !== "all" && { room }), ...(style !== "all" && { style }), ...(q && { q }) })}` : ""}`}
            className="btn btn-dark"
          >
            Open the full library · {filtered.length} images <ArrowUpRight size={15} />
          </Link>
        </div>
      )}

      <Lightbox items={viewerItems} index={lightbox} onIndex={setLightbox} />
    </div>
  );
}
