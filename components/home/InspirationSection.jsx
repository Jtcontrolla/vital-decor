"use client";

import { Eyebrow, Reveal, RevealText } from "@/components/ui/Reveal";
import InspirationLibrary from "@/components/inspiration/InspirationLibrary";

export default function InspirationSection() {
  return (
    <section id="inspiration" className="bg-champagne/40 py-28 md:py-40">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Eyebrow index="09">Inspiration Library</Eyebrow>
            <RevealText
              className="h-display mt-8 text-[clamp(40px,5.4vw,88px)] text-espresso"
              lines={["Collect the details", <em key="l" className="italic text-bronze">you love.</em>]}
            />
          </div>
          <Reveal className="max-w-sm text-[15px] leading-relaxed text-charcoal/70">
            Search, filter by room or style, view in fullscreen and save favourites to your board — they're kept in this browser and
            can be shared with us when you start a project.
          </Reveal>
        </div>
        <div className="mt-14">
          <InspirationLibrary limit={12} compact />
        </div>
      </div>
    </section>
  );
}
