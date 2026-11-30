"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LayoutGrid, Rows3, Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import ProjectCard from "./ProjectCard";
import { PROJECTS, PROJECT_CATEGORIES } from "@/lib/data";

export default function ProjectsBrowser() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [sort, setSort] = useState("newest");
  const [view, setView] = useState("grid");

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const c = p.get("category");
    if (c && PROJECT_CATEGORIES.includes(c)) setCat(c);
    if (p.get("q")) setQ(p.get("q"));
  }, []);

  useEffect(() => {
    const p = new URLSearchParams();
    if (cat !== "All") p.set("category", cat);
    if (q) p.set("q", q);
    const s = p.toString();
    window.history.replaceState(null, "", s ? `?${s}` : window.location.pathname);
  }, [cat, q]);

  const list = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    const r = PROJECTS.filter((p) => {
      if (cat !== "All" && p.category !== cat) return false;
      const hay = `${p.title} ${p.type} ${p.location} ${p.category} ${p.excerpt} ${p.materials.join(" ")}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
    return [...r].sort((a, b) => (sort === "newest" ? b.year - a.year : sort === "oldest" ? a.year - b.year : a.title.localeCompare(b.title)));
  }, [q, cat, sort]);

  const countFor = (c) => (c === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.category === c).length);

  return (
    <div>
      <div className="sticky top-[84px] z-20 -mx-5 border-b border-espresso/10 bg-ivory/90 px-5 py-4 backdrop-blur-xl sm:-mx-8 sm:px-8 lg:mx-0 lg:rounded-2xl lg:border lg:px-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <div className="no-scrollbar flex gap-2 overflow-x-auto" role="group" aria-label="Filter by category">
            {PROJECT_CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                aria-pressed={cat === c}
                className={`chip shrink-0 ${cat === c ? "border-espresso bg-espresso text-ivory" : "border-espresso/15 text-charcoal hover:border-espresso/50"}`}
              >
                {c} <span className="ml-1 opacity-50">{countFor(c)}</span>
              </button>
            ))}
          </div>
          <div className="flex flex-1 items-center gap-2 lg:justify-end">
            <label className="relative flex flex-1 items-center lg:max-w-xs">
              <Search size={15} className="pointer-events-none absolute left-4 text-warmgrey" />
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search projects, places, materials"
                aria-label="Search projects"
                className="h-11 w-full rounded-full border border-espresso/15 bg-ivory pl-10 pr-9 text-[14px] outline-none focus:border-bronze"
              />
              {q && (
                <button onClick={() => setQ("")} aria-label="Clear search" className="absolute right-3 text-warmgrey">
                  <X size={14} />
                </button>
              )}
            </label>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Sort projects"
              className="h-11 rounded-full border border-espresso/15 bg-ivory px-4 text-[13px] outline-none focus:border-bronze"
            >
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
              <option value="az">A–Z</option>
            </select>
            <div className="hidden rounded-full border border-espresso/15 p-1 sm:flex" role="group" aria-label="Layout">
              {[
                ["grid", LayoutGrid],
                ["list", Rows3],
              ].map(([v, I]) => (
                <button
                  key={v}
                  onClick={() => setView(v)}
                  aria-pressed={view === v}
                  aria-label={`${v} view`}
                  className={`flex h-9 w-9 items-center justify-center rounded-full ${view === v ? "bg-espresso text-ivory" : "text-warmgrey"}`}
                >
                  <I size={15} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <p className="mt-8 text-[13px] text-warmgrey" aria-live="polite">
        Showing {list.length} of {PROJECTS.length} sample projects
      </p>

      {list.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-espresso/20 py-20 text-center">
          <p className="font-serif text-[30px]">No projects match.</p>
          <button
            onClick={() => {
              setQ("");
              setCat("All");
            }}
            className="btn btn-dark mt-6"
          >
            Reset
          </button>
        </div>
      ) : view === "grid" ? (
        <motion.div layout className="mt-8 grid gap-x-8 gap-y-16 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.div
                layout
                key={p.slug}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className={i % 2 === 1 ? "md:mt-24" : ""}
              >
                <ProjectCard project={p} aspect={i % 3 === 0 ? "aspect-[4/5]" : "aspect-[4/3]"} sizes="(min-width:768px) 45vw, 100vw" priority={i < 2} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <ul className="mt-8 border-t border-espresso/10">
          {list.map((p) => (
            <li key={p.slug} className="group border-b border-espresso/10">
              <Link href={`/projects/${p.slug}`} className="grid grid-cols-[80px_1fr_auto] items-center gap-6 py-5 sm:grid-cols-[140px_1.4fr_1fr_1fr_auto]">
                <span className="relative aspect-[4/3] overflow-hidden rounded-sm">
                  <Image src={p.cover} alt="" fill sizes="140px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                </span>
                <span className="font-serif text-[clamp(22px,2.4vw,34px)] font-light leading-tight transition-colors group-hover:text-bronze">{p.title}</span>
                <span className="hidden text-[13px] text-warmgrey sm:block">{p.type}</span>
                <span className="hidden text-[13px] text-warmgrey sm:block">{p.location}</span>
                <span className="font-mono text-[12px] text-warmgrey">{p.year}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
