"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { Eyebrow, RevealText } from "@/components/ui/Reveal";
import { SERVICES } from "@/lib/data";

export default function Services() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(0);
  const current = SERVICES[active];

  return (
    <section id="services" className="relative bg-espresso py-28 text-ivory md:py-40">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div>
            <Eyebrow index="03" light>
              Our Services
            </Eyebrow>
            <RevealText
              className="h-display mt-8 text-[clamp(40px,5.6vw,92px)]"
              lines={[
                "Thoughtful Design.",
                <em key="e" className="italic text-champagne">
                  Exceptional Spaces.
                </em>,
              ]}
            />
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-ivory/60">
            Eight disciplines, one studio. Commission a single service or let us orchestrate the entire project from first sketch
            to final styling.
          </p>
        </div>

        <div className="mt-20 grid gap-12 lg:grid-cols-12">
          {/* sticky preview */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28 aspect-[4/5] overflow-hidden rounded-sm">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={current.slug}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image src={current.image} alt={current.title} fill sizes="40vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent" />
                </motion.div>
              </AnimatePresence>
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <p className="label text-ivory/60">Service {current.no} / 08</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {current.deliverables.map((d) => (
                    <li key={d} className="rounded-full border border-ivory/25 bg-espresso/30 px-3 py-1 text-[11px] text-ivory/85 backdrop-blur">
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* list */}
          <ul className="lg:col-span-7" role="list">
            {SERVICES.map((s, i) => {
              const isOpen = open === i;
              return (
                <li key={s.slug} className="border-t border-ivory/12 last:border-b" onMouseEnter={() => setActive(i)}>
                  <button
                    onClick={() => {
                      setOpen(isOpen ? -1 : i);
                      setActive(i);
                    }}
                    onFocus={() => setActive(i)}
                    aria-expanded={isOpen}
                    aria-controls={`svc-${s.slug}`}
                    className="group flex w-full items-center gap-6 py-7 text-left"
                  >
                    <span className={`font-mono text-[12px] transition-colors ${active === i ? "text-bronze-light" : "text-ivory/35"}`}>{s.no}</span>
                    <span
                      className={`flex-1 font-serif text-[clamp(26px,3vw,42px)] font-light leading-tight transition-all duration-500 ease-lux ${
                        active === i ? "translate-x-2 text-ivory" : "text-ivory/55"
                      }`}
                    >
                      {s.title}
                    </span>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ivory/20 transition-colors group-hover:border-ivory/60">
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`svc-${s.slug}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="grid gap-6 pb-8 pl-10 sm:grid-cols-[1fr_auto] sm:items-end">
                          <div className="relative aspect-[16/10] overflow-hidden rounded-sm sm:hidden">
                            <Image src={s.image} alt={s.title} fill sizes="100vw" className="object-cover" />
                          </div>
                          <p className="max-w-lg text-[15px] leading-relaxed text-ivory/65">{s.body}</p>
                          <Link href={`/services#${s.slug}`} className="btn btn-ghost-light self-start !py-2.5">
                            Details <ArrowUpRight size={14} />
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
