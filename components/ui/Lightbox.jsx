"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Heart, X } from "lucide-react";
import { useFavourites } from "@/lib/useFavourites";

/**
 * Fullscreen gallery viewer.
 * items: [{ id, title?, subtitle? }]  ·  index: number | null  ·  onIndex(n|null)
 * Keyboard: ← → to navigate, Esc to close. Swipe on touch devices.
 */
export default function Lightbox({ items, index, onIndex, allowFavourite = true }) {
  const open = index !== null && index !== undefined;
  const closeRef = useRef(null);
  const lastFocus = useRef(null);
  const { has, toggle } = useFavourites();

  const go = useCallback((d) => onIndex((index + d + items.length) % items.length), [index, items.length, onIndex]);
  const close = useCallback(() => onIndex(null), [onIndex]);

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement;
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
      lastFocus.current?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go, close]);

  const item = open ? items[index] : null;

  return (
    <AnimatePresence>
      {open && item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Image viewer: ${item.title || "image"}`}
          className="fixed inset-0 z-[80] flex flex-col bg-espresso/[0.97] text-ivory"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-8">
            <p className="font-mono text-[12px] text-ivory/60">
              {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </p>
            <div className="flex items-center gap-2">
              {allowFavourite && (
                <button
                  onClick={() => toggle(item.id)}
                  aria-pressed={has(item.id)}
                  aria-label={has(item.id) ? "Remove from saved" : "Save image"}
                  className="flex h-11 items-center gap-2 rounded-full border border-ivory/20 px-4 text-[12px] hover:border-ivory/60"
                >
                  <Heart size={16} className={has(item.id) ? "fill-bronze-light text-bronze-light" : ""} />
                  <span className="hidden sm:inline">{has(item.id) ? "Saved" : "Save"}</span>
                </button>
              )}
              <button ref={closeRef} onClick={close} aria-label="Close viewer" className="flex h-11 w-11 items-center justify-center rounded-full bg-ivory text-espresso">
                <X size={18} />
              </button>
            </div>
          </div>

          <div className="relative flex-1">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={item.id + index}
                className="absolute inset-0 touch-pan-y px-4 sm:px-24"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -80) go(1);
                  else if (info.offset.x > 80) go(-1);
                }}
              >
                <div className="relative h-full w-full">
                  <Image src={item.id} alt={item.title || ""} fill sizes="100vw" quality={85} className="pointer-events-none object-contain" priority />
                </div>
              </motion.div>
            </AnimatePresence>

            <button onClick={() => go(-1)} aria-label="Previous image" className="absolute left-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/20 bg-espresso/40 hover:bg-ivory hover:text-espresso sm:flex">
              <ChevronLeft size={20} />
            </button>
            <button onClick={() => go(1)} aria-label="Next image" className="absolute right-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/20 bg-espresso/40 hover:bg-ivory hover:text-espresso sm:flex">
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="px-4 pb-5 pt-4 sm:px-8">
            {item.title && <p className="font-serif text-[22px]">{item.title}</p>}
            {item.subtitle && <p className="text-[12px] text-ivory/55">{item.subtitle}</p>}
            <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto">
              {items.map((it, i) => (
                <button
                  key={it.id + i}
                  onClick={() => onIndex(i)}
                  aria-label={`Show image ${i + 1}`}
                  aria-current={i === index}
                  className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-sm transition-opacity ${i === index ? "opacity-100 ring-1 ring-bronze-light" : "opacity-40 hover:opacity-80"}`}
                >
                  <Image src={it.id} alt="" fill sizes="80px" className="object-cover" />
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
