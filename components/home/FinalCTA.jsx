"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { RevealText } from "@/components/ui/Reveal";
import { IMG } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function FinalCTA() {
  const ref = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".cta-media",
          { clipPath: "inset(14% 10% 14% 10% round 24px)", scale: 1.15 },
          {
            clipPath: "inset(0% 0% 0% 0% round 0px)",
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: ref.current, start: "top 85%", end: "top 15%", scrub: true },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <section id="contact" ref={ref} className="relative min-h-[100svh] overflow-hidden bg-ivory">
      <div className="cta-media absolute inset-0">
        <Image src={IMG.houseNight} alt="Contemporary house glowing at dusk" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-espresso/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/20 to-transparent" />
      </div>

      <div className="container-site relative flex min-h-[100svh] flex-col justify-end pb-32 pt-40 text-ivory lg:pb-24">
        <p className="label flex items-center gap-3 text-ivory/70">
          <span className="text-bronze-light">11</span>
          <span className="h-px w-10 bg-ivory/30" /> Begin
        </p>
        <RevealText
          className="h-display mt-8 max-w-[16ch] text-[clamp(44px,7.4vw,128px)]"
          lines={["Let's Create a Space", <em key="w" className="italic text-champagne">Worth Experiencing.</em>]}
        />
        <div className="mt-12 flex flex-col gap-8 border-t border-ivory/20 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="max-w-md text-[15px] leading-relaxed text-ivory/70">
            Tell us about your space. A senior designer will review your brief and respond with next steps and a consultation
            proposal.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact#inquiry" className="btn btn-light">
              Start Your Project <ArrowUpRight size={15} />
            </Link>
            <Link href="/projects" className="btn btn-ghost-light">
              See our work
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
