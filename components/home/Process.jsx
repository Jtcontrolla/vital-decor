"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Eyebrow, RevealText } from "@/components/ui/Reveal";
import { PROCESS } from "@/lib/data";

export default function Process() {
  const [step, setStep] = useState(0);
  const tabs = useRef([]);
  const s = PROCESS[step];

  const go = (n) => {
    const next = (n + PROCESS.length) % PROCESS.length;
    setStep(next);
    tabs.current[next]?.focus();
  };

  const onKey = (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      go(step + 1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      go(step - 1);
    }
  };

  return (
    <section id="process" className="bg-ivory py-28 md:py-40">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Eyebrow index="08">Design Process</Eyebrow>
            <RevealText
              className="h-display mt-8 text-[clamp(40px,5.4vw,88px)] text-espresso"
              lines={["Six stages,", <em key="o" className="italic text-bronze">one seamless journey.</em>]}
            />
          </div>
          <div className="flex gap-2">
            <button onClick={() => setStep((step - 1 + 6) % 6)} aria-label="Previous stage" className="flex h-12 w-12 items-center justify-center rounded-full border border-espresso/20 hover:border-espresso">
              <ArrowLeft size={18} />
            </button>
            <button onClick={() => setStep((step + 1) % 6)} aria-label="Next stage" className="flex h-12 w-12 items-center justify-center rounded-full bg-espresso text-ivory hover:bg-bronze-dark">
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* rail */}
        <div className="relative mt-16">
          <div className="absolute left-0 right-0 top-[7px] h-px bg-espresso/15" />
          <motion.div
            className="absolute left-0 top-[7px] h-px bg-bronze"
            animate={{ width: `${(step / (PROCESS.length - 1)) * 100}%` }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          />
          <div role="tablist" aria-label="Design process stages" className="no-scrollbar relative flex justify-between gap-6 overflow-x-auto" onKeyDown={onKey}>
            {PROCESS.map((p, i) => (
              <button
                key={p.no}
                ref={(el) => (tabs.current[i] = el)}
                role="tab"
                id={`tab-${p.no}`}
                aria-selected={step === i}
                aria-controls="process-panel"
                tabIndex={step === i ? 0 : -1}
                onClick={() => setStep(i)}
                className="group flex min-w-[120px] flex-col items-start text-left"
              >
                <span
                  className={`flex h-[15px] w-[15px] items-center justify-center rounded-full border transition-all duration-500 ${
                    i <= step ? "border-bronze bg-bronze" : "border-espresso/30 bg-ivory group-hover:border-espresso"
                  }`}
                >
                  {i < step && <Check size={9} className="text-ivory" strokeWidth={3} />}
                </span>
                <span className={`mt-5 font-mono text-[11px] ${step === i ? "text-bronze" : "text-warmgrey"}`}>{p.no}</span>
                <span className={`mt-1 font-serif text-[22px] leading-tight transition-colors ${step === i ? "text-espresso" : "text-warmgrey group-hover:text-espresso"}`}>
                  {p.title}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* panel */}
        <div id="process-panel" role="tabpanel" aria-labelledby={`tab-${s.no}`} className="mt-16 grid gap-10 md:grid-cols-12">
          <div className="relative aspect-[16/10] overflow-hidden rounded-sm md:col-span-7">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={s.no}
                initial={{ clipPath: "inset(0 0 0 100%)" }}
                animate={{ clipPath: "inset(0 0 0 0%)" }}
                exit={{ opacity: 0.6 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <Image src={s.image} alt={`${s.title} stage illustration`} fill sizes="(min-width:768px) 55vw, 100vw" className="object-cover" />
              </motion.div>
            </AnimatePresence>
            <span className="absolute left-5 top-5 rounded-full bg-ivory/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em]">{s.time}</span>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={s.no}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-center md:col-span-5"
            >
              <span className="font-serif text-[110px] font-light leading-none text-bronze/25">{s.no}</span>
              <h3 className="-mt-6 font-serif text-[44px] font-light text-espresso">{s.title}</h3>
              <p className="mt-4 text-[15.5px] leading-relaxed text-charcoal/75">{s.text}</p>
              <ul className="mt-8 space-y-3">
                {s.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-3 border-b border-espresso/10 pb-3 text-[14px] text-charcoal">
                    <span className="h-1.5 w-1.5 rounded-full bg-bronze" /> {pt}
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
