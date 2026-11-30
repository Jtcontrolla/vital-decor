"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow, Reveal, RevealImage, RevealText } from "@/components/ui/Reveal";
import Parallax from "@/components/ui/Parallax";
import { IMG } from "@/lib/data";

const STATS = [
  ["14", "Years designing"],
  ["320+", "Spaces completed"],
  ["3", "States — DC · MD · VA"],
];

export default function Intro() {
  return (
    <section id="about-intro" className="relative overflow-hidden bg-ivory py-28 md:py-40">
      <div className="container-site">
        <Eyebrow index="02">The Studio</Eyebrow>

        <div className="mt-10 grid gap-14 lg:grid-cols-12">
          <RevealText
            className="h-display text-[clamp(42px,6.4vw,104px)] text-espresso lg:col-span-8"
            lines={[
              "Redefining the",
              <>
                Way Spaces <em className="italic text-bronze">Feel.</em>
              </>,
            ]}
          />
          <Reveal delay={0.2} className="self-end lg:col-span-4">
            <p className="text-[16px] leading-relaxed text-charcoal/80">
              Vital Decor DC is an interior design and architectural decoration studio for people who notice the difference between
              a room that is finished and a room that is <em className="font-serif text-[19px] italic">felt</em>.
            </p>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-12 md:gap-8">
          <RevealImage className="aspect-[4/5] md:col-span-5 md:aspect-auto md:h-[680px]">
            <Image
              src={IMG.livingWarm}
              alt="Warm living room with leather seating and indoor plants"
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />
          </RevealImage>

          <div className="flex flex-col justify-between gap-10 md:col-span-7">
            <Parallax amount={14} className="aspect-[16/10] rounded-sm">
              <Image
                src={IMG.livingOak}
                alt="Living room with oak-panelled fireplace wall"
                fill
                sizes="(min-width: 768px) 55vw, 100vw"
                className="object-cover"
              />
            </Parallax>

            <div className="grid gap-10 sm:grid-cols-2">
              <Reveal>
                <p className="text-[15px] leading-relaxed text-charcoal/75">
                  We work across residences, apartments, hospitality and workplaces — composing architecture, light, material and
                  furniture into one calm, coherent atmosphere. Every project begins with how you live, and ends with a space that
                  feels inevitable.
                </p>
                <Link href="/about" className="group mt-6 inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-espresso">
                  <span className="border-b border-espresso/30 pb-1 transition-colors group-hover:border-bronze group-hover:text-bronze">
                    About the studio
                  </span>
                  <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </Reveal>
              <Reveal delay={0.15}>
                <dl className="divide-y divide-espresso/10 border-y border-espresso/10">
                  {STATS.map(([n, l]) => (
                    <div key={l} className="flex items-baseline justify-between py-4">
                      <dt className="text-[13px] text-warmgrey">{l}</dt>
                      <dd className="font-serif text-[40px] font-light leading-none text-espresso">{n}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-2 text-[11px] text-warmgrey/80">Indicative figures for this prototype.</p>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
