"use client";

import Image from "next/image";
import { Eyebrow, Reveal, RevealText } from "@/components/ui/Reveal";
import Parallax from "@/components/ui/Parallax";
import { IMG, PHILOSOPHY } from "@/lib/data";

export default function Philosophy() {
  return (
    <section id="philosophy" className="relative bg-champagne/50 py-28 md:py-40">
      <div className="container-site grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Eyebrow index="07">Design Philosophy</Eyebrow>
            <RevealText
              className="h-display mt-8 text-[clamp(38px,4.6vw,76px)] text-espresso"
              lines={["Beautiful Spaces", "Begin With", <em key="t" className="italic text-bronze">Thoughtful Decisions.</em>]}
            />
            <Parallax amount={12} className="mt-12 hidden aspect-[5/4] rounded-sm lg:block">
              <Image src={IMG.pendant} alt="Single pendant lamp over a minimal table" fill sizes="35vw" className="object-cover" />
            </Parallax>
          </div>
        </div>

        <ol className="grid gap-px self-start overflow-hidden rounded-sm bg-espresso/10 sm:grid-cols-2 lg:col-span-7">
          {PHILOSOPHY.map((p, i) => (
            <Reveal as="li" key={p.k} delay={(i % 2) * 0.1} className="group relative bg-ivory p-8 transition-colors duration-700 hover:bg-espresso md:p-10">
              <span className="font-mono text-[11px] text-bronze">0{i + 1}</span>
              <h3 className="mt-10 font-serif text-[34px] font-light leading-none text-espresso transition-colors duration-700 group-hover:text-ivory">
                {p.k}
              </h3>
              <p className="mt-4 text-[14.5px] leading-relaxed text-charcoal/70 transition-colors duration-700 group-hover:text-ivory/70">{p.t}</p>
              <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-bronze transition-all duration-700 ease-lux group-hover:w-full" />
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
