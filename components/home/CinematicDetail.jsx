"use client";

import Link from "next/link";
import { motion, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import ScrollVideo from "@/components/video/ScrollVideo";
import { ScrubHUD, useChapter } from "@/components/video/SceneOverlays";

const DURATION = 22.8;
const CHAPTERS = [
  { at: 0, title: "Arrival Lounge", note: "Exposed timber beams · wool & bouclé seating" },
  { at: 0.3, title: "Light-Led Workplace", note: "Floor-to-ceiling glazing · long oak benches" },
  { at: 0.64, title: "Hospitality Bar", note: "Walnut millwork · planted islands" },
];

function Overlay({ progress, state }) {
  const idx = useChapter(progress, CHAPTERS);
  // ivory frame recedes → the footage grows from an inset window to full bleed
  const inset = useTransform(progress, [0, 0.14], ["6vw", "0vw"]);
  const insetY = useTransform(progress, [0, 0.14], ["9vh", "0vh"]);
  const radius = useTransform(progress, [0, 0.14], [18, 0]);
  const headY = useTransform(progress, [0, 1], [0, -60]);
  const headOpacity = useTransform(progress, [0, 0.1, 0.85, 1], [1, 1, 1, 0]);
  const shade = useTransform(progress, [0, 0.2, 1], [0.45, 0.28, 0.5]);

  return (
    <>
      <motion.div className="pointer-events-none absolute inset-0 bg-espresso" style={{ opacity: shade }} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-espresso/70 via-espresso/10 to-transparent" />

      {/* receding frame */}
      {!state.reduced && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute z-10"
          style={{
            left: inset,
            right: inset,
            top: insetY,
            bottom: insetY,
            borderRadius: radius,
            boxShadow: "0 0 0 100vmax #F6F1EA",
          }}
        />
      )}

      {/* corner ticks — architectural drawing language */}
      {["left-6 top-24", "right-6 top-24 rotate-90", "right-6 bottom-6 rotate-180", "left-6 bottom-6 -rotate-90"].map((c) => (
        <span key={c} aria-hidden="true" className={`pointer-events-none absolute hidden h-5 w-5 border-l border-t border-ivory/50 md:block ${c}`} />
      ))}

      <motion.div style={{ y: headY, opacity: headOpacity }} className="absolute inset-0 flex items-center">
        <div className="container-site grid w-full items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="label flex items-center gap-3 text-ivory/70">
              <span className="text-bronze-light">05</span>
              <span className="h-px w-10 bg-ivory/30" /> Commercial · Studio Workplace
            </p>
            <h2 className="h-display mt-6 text-[clamp(44px,7vw,112px)] text-ivory">
              Experience <br />
              <em className="italic text-champagne">Every Detail.</em>
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ivory/75">
              From carefully curated living spaces to extraordinary architectural details, every environment tells a story.
            </p>
            <Link href="/services#commercial-interior-design" className="btn btn-ghost-light mt-8">
              Commercial interiors <ArrowUpRight size={15} />
            </Link>
          </div>

          <ol className="hidden space-y-1 rounded-2xl bg-espresso/55 px-6 pb-2 pt-1 backdrop-blur-md lg:col-span-4 lg:col-start-9 lg:block" aria-label="Scenes">
            {CHAPTERS.map((c, i) => (
              <li key={c.title} className="relative border-t border-ivory/15 py-5 pl-10 first:border-t-0">
                <span className={`absolute left-0 top-5 font-mono text-[11px] ${i === idx ? "text-bronze-light" : "text-ivory/40"}`}>
                  0{i + 1}
                </span>
                <p className={`font-serif text-[26px] leading-tight transition-colors duration-500 ${i === idx ? "text-ivory" : "text-ivory/35"}`}>
                  {c.title}
                </p>
                <motion.p
                  initial={false}
                  animate={{ height: i === idx ? "auto" : 0, opacity: i === idx ? 1 : 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden text-[13px] text-ivory/65"
                >
                  <span className="block pt-2">{c.note}</span>
                </motion.p>
              </li>
            ))}
          </ol>
        </div>
      </motion.div>

      <div className="absolute bottom-28 left-1/2 -translate-x-1/2 sm:left-auto sm:right-10 sm:translate-x-0 lg:bottom-10">
        <ScrubHUD progress={progress} duration={DURATION} title="Studio walkthrough" state={state} chapters={CHAPTERS} chapterIdx={idx} />
      </div>
    </>
  );
}

export default function CinematicDetail() {
  return (
    <ScrollVideo
      id="experience"
      ariaLabel="Scroll-controlled walkthrough of a commercial studio interior"
      src={{ desktop: "/videos/studio-desktop.mp4", mobile: "/videos/studio-mobile.mp4" }}
      poster="/videos/studio-poster.jpg"
      scrollLength={3}
      mobileScrollLength={2}
    >
      {(progress, state) => <Overlay progress={progress} state={state} />}
    </ScrollVideo>
  );
}
