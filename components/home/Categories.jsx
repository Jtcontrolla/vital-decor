"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/Reveal";
import { CATEGORIES, INSPIRATION } from "@/lib/data";

export default function Categories() {
  const [active, setActive] = useState(0);
  const cat = CATEGORIES[active];
  const count = (k) => INSPIRATION.filter((i) => i.room === k).length;

  return (
    <section id="categories" aria-label="Interior categories" className="relative overflow-hidden bg-espresso text-ivory">
      {/* crossfading backdrop */}
      <div className="absolute inset-0">
        <AnimatePresence initial={false}>
          <motion.div
            key={cat.key}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image src={cat.image} alt="" fill sizes="100vw" className="object-cover" />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-espresso/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso/90 via-espresso/40 to-transparent" />
      </div>

      <div className="container-site relative py-28 md:py-36">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Eyebrow index="06" light>
              Interior Categories
            </Eyebrow>
            <h2 className="h-display mt-8 text-[clamp(40px,5vw,84px)]">
              Find the room <br />
              <em className="italic text-champagne">you're dreaming of.</em>
            </h2>
          </div>
          <p className="max-w-xs text-[14px] leading-relaxed text-ivory/65">
            Hover or tap a category to preview it, then open it in the inspiration library.
          </p>
        </div>

        {/* desktop list */}
        <ul className="mt-16 hidden grid-cols-3 gap-x-10 md:grid">
          {CATEGORIES.map((c, i) => (
            <li key={c.key} className="border-t border-ivory/15">
              <Link
                href={`/inspiration?room=${c.key}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="group flex items-center justify-between py-6"
              >
                <span className="flex items-baseline gap-4">
                  <span className={`font-mono text-[11px] ${active === i ? "text-bronze-light" : "text-ivory/40"}`}>0{i + 1}</span>
                  <span
                    className={`font-serif text-[clamp(24px,2.4vw,38px)] font-light transition-colors duration-500 ${
                      active === i ? "text-ivory" : "text-ivory/50"
                    }`}
                  >
                    {c.title}
                  </span>
                </span>
                <span className="flex items-center gap-3 text-ivory/50">
                  <span className="text-[12px]">{count(c.key)}</span>
                  <ArrowUpRight
                    size={18}
                    className={`transition-all duration-500 ${active === i ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"}`}
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        {/* mobile cards */}
        <ul className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 md:hidden">
          {CATEGORIES.map((c) => (
            <li key={c.key} className="w-[72vw] shrink-0 snap-start">
              <Link href={`/inspiration?room=${c.key}`} className="block">
                <div className="relative aspect-[3/4] overflow-hidden rounded-sm">
                  <Image src={c.image} alt={c.title} fill sizes="72vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 to-transparent" />
                  <div className="absolute bottom-0 p-5">
                    <p className="font-serif text-[28px] leading-tight">{c.title}</p>
                    <p className="text-[12px] text-ivory/60">{count(c.key)} images</p>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
