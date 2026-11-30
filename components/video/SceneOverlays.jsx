"use client";

import { motion, useMotionValueEvent, useTransform } from "framer-motion";
import { useState } from "react";

/** Returns the index of the chapter the playhead is currently in. */
export function useChapter(progress, chapters) {
  const find = (v) => {
    let idx = 0;
    chapters.forEach((c, i) => {
      if (v >= c.at) idx = i;
    });
    return idx;
  };
  const [idx, setIdx] = useState(0);
  useMotionValueEvent(progress, "change", (v) => {
    const n = find(v);
    if (n !== idx) setIdx(n);
  });
  return idx;
}

const fmt = (s) => {
  const m = Math.floor(s / 60);
  const r = Math.floor(s % 60);
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
};

/** Timecode + progress rail, reads the MotionValue directly (no React re-render per frame). */
export function ScrubHUD({ progress, duration, title, state, chapters, chapterIdx, className = "" }) {
  const width = useTransform(progress, (v) => `${v * 100}%`);
  const [time, setTime] = useState("00:00");
  useMotionValueEvent(progress, "change", (v) => {
    const t = fmt(v * duration);
    if (t !== time) setTime(t);
  });

  return (
    <div className={`w-[min(92vw,330px)] rounded-xl border border-ivory/15 bg-espresso/55 p-4 text-ivory backdrop-blur-xl ${className}`}>
      <div className="flex items-center justify-between">
        <span className="label flex items-center gap-2 text-ivory/80">
          <span className={`h-1.5 w-1.5 rounded-full ${state.ready ? "bg-bronze-light" : "animate-pulse bg-ivory/50"}`} />
          {title}
        </span>
        <span className="font-mono text-[11px] tabular-nums text-ivory/70">
          {time} / {fmt(duration)}
        </span>
      </div>
      <div className="relative mt-3 h-[3px] overflow-hidden rounded-full bg-ivory/15">
        {!state.ready && (
          <div className="absolute inset-y-0 left-0 bg-ivory/30 transition-[width] duration-300" style={{ width: `${state.loaded * 100}%` }} />
        )}
        <motion.div className="absolute inset-y-0 left-0 bg-bronze-light" style={{ width }} />
        {chapters.map((c, i) =>
          i === 0 ? null : <span key={i} className="absolute inset-y-0 w-px bg-espresso/80" style={{ left: `${c.at * 100}%` }} />
        )}
      </div>
      <div className="mt-3 flex items-center justify-between text-[11px] text-ivory/60">
        <span>
          {state.ready ? (
            <>
              Scene {String(chapterIdx + 1).padStart(2, "0")} / {String(chapters.length).padStart(2, "0")}
            </>
          ) : (
            <>Loading footage · {Math.round(state.loaded * 100)}%</>
          )}
        </span>
        <span>{state.reduced ? "Reduced motion" : "Scroll to scrub"}</span>
      </div>
    </div>
  );
}

/** Animated architectural label for the current chapter. */
export function ChapterCard({ chapter, idx, total, className = "" }) {
  return (
    <div className={`pointer-events-none ${className}`} aria-live="polite">
      <motion.div
        key={idx}
        initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-[300px] text-ivory"
      >
        <div className="flex items-center gap-3">
          <span className="font-serif text-[44px] font-light leading-none text-bronze-light">{String(idx + 1).padStart(2, "0")}</span>
          <span className="h-px flex-1 bg-ivory/30" />
          <span className="label text-ivory/50">/ {String(total).padStart(2, "0")}</span>
        </div>
        <p className="mt-3 font-serif text-[28px] leading-tight">{chapter.title}</p>
        <dl className="mt-3 space-y-1 text-[12px] text-ivory/70">
          {chapter.specs.map(([k, v]) => (
            <div key={k} className="flex gap-2">
              <dt className="text-ivory/45">{k}:</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </div>
  );
}

/** Pulsing hotspot with a tiny label, visible between `from` and `to` progress. */
export function Hotspot({ progress, from, to, x, y, label }) {
  const opacity = useTransform(progress, [from, from + 0.02, to - 0.02, to], [0, 1, 1, 0]);
  const scale = useTransform(progress, [from, from + 0.03], [0.6, 1]);
  return (
    <motion.div className="pointer-events-none absolute hidden md:block" style={{ left: x, top: y, opacity, scale }} aria-hidden="true">
      <span className="relative flex h-4 w-4 items-center justify-center">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ivory/50" />
        <span className="relative h-2 w-2 rounded-full bg-ivory" />
      </span>
      <span className="absolute left-6 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-ivory/20 bg-espresso/50 px-3 py-1 text-[11px] text-ivory backdrop-blur-md">
        {label}
      </span>
    </motion.div>
  );
}
