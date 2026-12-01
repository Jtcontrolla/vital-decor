"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Pause, Play } from "lucide-react";
import ScrollVideo from "@/components/video/ScrollVideo";
import { ChapterCard, Hotspot, ScrubHUD, useChapter } from "@/components/video/SceneOverlays";

const DURATION = 57;
const CHAPTERS = [
  { at: 0, title: "Covered Terrace", specs: [["Structure", "Timber pergola, slatted roof"], ["Finish", "Honed porcelain, raw linen"]] },
  { at: 0.06, title: "Living, Dining & Kitchen", specs: [["Layout", "Open plan, framed valley views"], ["Ceiling", "Exposed whitewashed timber beams"]] },
  { at: 0.23, title: "The Gallery Corridor", specs: [["Light", "Concealed wall washers, 2700K"], ["Floor", "Bleached oak-effect stone"]] },
  { at: 0.29, title: "Primary Suite", specs: [["Mood", "Warm minimal, soft textiles"], ["Joinery", "Solid timber bed frame"]] },
  { at: 0.37, title: "Garden & Valley View", specs: [["Paving", "Natural split stone"], ["Planting", "Mediterranean, low-water"]] },
  { at: 0.61, title: "Guest Suite", specs: [["Feature", "Glass-block light wall"], ["Kitchenette", "Matte lacquer, mosaic splash"]] },
  { at: 0.8, title: "Courtyard & Hillside", specs: [["Structure", "Timber pergola over stone terrace"], ["Setting", "Terraced hillside garden"]] },
];

function LocalTime() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () =>
      setT(new Intl.DateTimeFormat("en-US", { hour: "2-digit", minute: "2-digit", timeZone: "America/New_York" }).format(new Date()));
    f();
    const id = setInterval(f, 30000);
    return () => clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>{t || "—"}</span>;
}

function Overlay({ progress, state }) {
  const chapterIdx = useChapter(progress, CHAPTERS);

  // Intro copy leaves as the walk-through begins
  const introOpacity = useTransform(progress, [0, 0.045, 0.1], [1, 1, 0]);
  const introY = useTransform(progress, [0, 0.1], [0, -90]);
  const introBlur = useTransform(progress, [0.03, 0.1], ["blur(0px)", "blur(8px)"]);
  const shade = useTransform(progress, [0, 0.1, 0.86, 1], [0.62, 0.18, 0.18, 0.7]);
  const labelsOpacity = useTransform(progress, [0.07, 0.11, 0.95, 1], [0, 1, 1, 0]);
  const cueOpacity = useTransform(progress, [0, 0.03], [1, 0]);
  const outroOpacity = useTransform(progress, [0.9, 0.96], [0, 1]);
  const outroY = useTransform(progress, [0.9, 1], [40, 0]);
  const reduced = state.reduced;
  const [playing, setPlaying] = useState(false);

  return (
    <>
      {/* legibility shades */}
      <motion.div className="pointer-events-none absolute inset-0 bg-espresso" style={{ opacity: shade }} />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_0%_100%,rgba(26,20,16,.75),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-espresso/60 to-transparent" />
      <div className="grain pointer-events-none absolute inset-0" />

      {/* Meta strip (reference: editorial hero header) */}
      <motion.div
        style={{ opacity: introOpacity }}
        className="absolute inset-x-0 top-24 hidden sm:top-28 md:block"
      >
        <div className="container-site flex items-center justify-between text-ivory/70">
          <p className="label">
            Washington, DC · <LocalTime /> ET
          </p>
          <p className="label">Now booking consultations for 2027</p>
        </div>
      </motion.div>

      {/* Intro copy */}
      <motion.div
        style={{ opacity: reduced ? 1 : introOpacity, y: reduced ? 0 : introY, filter: reduced ? "none" : introBlur }}
        className="absolute inset-0 flex items-end pb-36 sm:pb-40 md:items-start md:pb-0 md:pt-[max(170px,calc(50svh_-_200px))]"
      >
        <div className="container-site">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="label mb-6 flex items-center gap-3 text-ivory/70"
          >
            <span className="h-px w-10 bg-bronze-light" /> Luxury Interior Design · Washington, DC
          </motion.p>
          <h1 className="h-display text-[clamp(44px,min(7.4vw,11vh),124px)] text-ivory">
            {["Spaces That Inspire.", "Living That"].map((l, i) => (
              <span key={l} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1], delay: 0.25 + i * 0.12 }}
                >
                  {l}
                  {i === 1 && <em className="ml-[0.2em] font-light italic text-champagne">Transforms.</em>}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.7 }}
            className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
          >
            <p className="max-w-md text-[15px] leading-relaxed text-ivory/75 md:text-[16px]">
              Discover a new perspective on interior design. We create extraordinary environments that combine timeless elegance,
              thoughtful functionality, and modern living.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/projects" className="btn btn-light">
                Explore Our Projects <ArrowUpRight size={15} />
              </Link>
              <Link href="/contact#inquiry" className="btn btn-ghost-light">
                Start Your Project
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Architectural labels that follow the footage */}
      {!reduced && (
        <>
          <motion.div style={{ opacity: labelsOpacity }} className="absolute bottom-28 left-0 right-0 lg:bottom-12">
            <div className="container-site">
              <ChapterCard chapter={CHAPTERS[chapterIdx]} idx={chapterIdx} total={CHAPTERS.length} />
            </div>
          </motion.div>
          <Hotspot progress={progress} from={0.17} to={0.22} x="68%" y="60%" label="Sunburst timber sideboard" />
          <Hotspot progress={progress} from={0.3} to={0.35} x="55%" y="62%" label="Solid timber bed frame" />
          <Hotspot progress={progress} from={0.68} to={0.76} x="28%" y="45%" label="Glass-block light wall" />
        </>
      )}

      {/* Outro — hands over to the next section */}
      {!reduced && (
        <motion.div style={{ opacity: outroOpacity, y: outroY }} className="pointer-events-none absolute inset-0 flex items-center justify-center text-center">
          <div>
            <p className="label text-ivory/60">End of walkthrough</p>
            <p className="h-display mt-4 text-[clamp(38px,6vw,96px)] text-ivory">
              Every room, <em className="italic text-champagne">considered.</em>
            </p>
          </div>
        </motion.div>
      )}

      {/* HUD */}
      <div className="absolute bottom-28 right-4 hidden sm:block lg:bottom-10 lg:right-10">
        <ScrubHUD
          progress={progress}
          duration={DURATION}
          title="Residence walkthrough"
          state={state}
          chapters={CHAPTERS}
          chapterIdx={chapterIdx}
        />
        {reduced && state.ready && (
          <button
            onClick={() => {
              state.togglePlay();
              setPlaying((p) => !p);
            }}
            className="btn btn-ghost-light mt-3 w-full justify-center"
          >
            {playing ? <Pause size={14} /> : <Play size={14} />} {playing ? "Pause footage" : "Play footage"}
          </button>
        )}
      </div>

      {/* Scroll cue */}
      {!reduced && (
        <motion.div style={{ opacity: cueOpacity }} className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-ivory/70 lg:flex">
          <span className="label">Scroll to walk through</span>
          <span className="relative h-10 w-px overflow-hidden bg-ivory/20">
            <motion.span
              className="absolute inset-x-0 top-0 h-1/2 bg-ivory"
              animate={{ y: ["-100%", "200%"] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
          <ArrowDown size={14} />
        </motion.div>
      )}
    </>
  );
}

export default function Hero() {
  return (
    <ScrollVideo
      id="home"
      ariaLabel="Cinematic walkthrough of a residence, controlled by scrolling"
      src={{ desktop: "/videos/residence-desktop.mp4", mobile: "/videos/residence-mobile.mp4" }}
      poster="/videos/residence-poster.jpg"
      scrollLength={5}
      mobileScrollLength={3.2}
      eager
    >
      {(progress, state) => <Overlay progress={progress} state={state} />}
    </ScrollVideo>
  );
}
