"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/Reveal";
import { PROJECTS, TESTIMONIALS } from "@/lib/data";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const t = TESTIMONIALS[i];
  const project = PROJECTS.find((p) => p.slug === t.project);

  useEffect(() => {
    if (paused || reduce) return;
    const id = setTimeout(() => setI((n) => (n + 1) % TESTIMONIALS.length), 8000);
    return () => clearTimeout(id);
  }, [i, paused, reduce]);

  return (
    <section
      id="testimonials"
      className="bg-ivory py-28 md:py-40"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="container-site">
        <div className="flex items-center justify-between">
          <Eyebrow index="10">Client Words</Eyebrow>
          <span className="rounded-full border border-espresso/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-warmgrey">
            Demonstration content
          </span>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm lg:col-span-4">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <Image src={project.cover} alt={project.title} fill sizes="(min-width:1024px) 30vw, 100vw" className="object-cover" />
              </motion.div>
            </AnimatePresence>
            <Link
              href={`/projects/${project.slug}`}
              className="absolute bottom-4 left-4 right-4 rounded-lg bg-ivory/90 px-4 py-3 text-[12px] backdrop-blur transition-colors hover:bg-ivory"
            >
              <span className="label text-warmgrey">Project</span>
              <span className="block font-serif text-[20px] text-espresso">{project.title} →</span>
            </Link>
          </div>

          <div className="lg:col-span-7 lg:col-start-6" aria-live="polite">
            <span className="font-serif text-[120px] leading-[0.5] text-bronze/40" aria-hidden="true">
              “
            </span>
            <AnimatePresence mode="wait">
              <motion.figure
                key={i}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <blockquote className="font-serif text-[clamp(28px,3.4vw,52px)] font-light leading-[1.15] text-espresso">{t.quote}</blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span className="h-px w-10 bg-bronze" />
                  <span>
                    <span className="block text-[14px] font-semibold text-espresso">{t.name}</span>
                    <span className="block text-[13px] text-warmgrey">{t.role}</span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            <div className="mt-12 flex items-center gap-6">
              <div className="flex gap-2">
                <button
                  onClick={() => setI((i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                  aria-label="Previous testimonial"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-espresso/20 hover:border-espresso"
                >
                  <ArrowLeft size={18} />
                </button>
                <button
                  onClick={() => setI((i + 1) % TESTIMONIALS.length)}
                  aria-label="Next testimonial"
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-espresso text-ivory hover:bg-bronze-dark"
                >
                  <ArrowRight size={18} />
                </button>
              </div>
              <div className="flex flex-1 gap-2">
                {TESTIMONIALS.map((_, n) => (
                  <button key={n} onClick={() => setI(n)} aria-label={`Show testimonial ${n + 1}`} className="relative h-[3px] flex-1 overflow-hidden rounded bg-espresso/10">
                    {n === i && (
                      <motion.span
                        className="absolute inset-y-0 left-0 bg-bronze"
                        initial={{ width: reduce || paused ? "100%" : "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: reduce || paused ? 0 : 8, ease: "linear" }}
                      />
                    )}
                    {n < i && <span className="absolute inset-0 bg-espresso/30" />}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
