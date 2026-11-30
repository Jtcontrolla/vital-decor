"use client";

import Image from "next/image";
import { useState } from "react";
import { Expand } from "lucide-react";
import Lightbox from "@/components/ui/Lightbox";
import { RevealImage } from "@/components/ui/Reveal";

// Editorial rhythm for galleries of any length
const SPANS = ["md:col-span-12 aspect-[16/8]", "md:col-span-7 aspect-[4/3]", "md:col-span-5 aspect-[4/5]", "md:col-span-5 aspect-[4/5]", "md:col-span-7 aspect-[4/3]", "md:col-span-12 aspect-[16/8]"];

export default function ProjectGallery({ title, images }) {
  const [idx, setIdx] = useState(null);
  const items = images.map((id, i) => ({ id, title, subtitle: `Image ${i + 1} of ${images.length}` }));
  return (
    <>
      <div className="grid gap-4 md:grid-cols-12 md:gap-6">
        {images.map((id, i) => (
          <button
            key={id + i}
            onClick={() => setIdx(i)}
            aria-label={`Open image ${i + 1} of ${title} fullscreen`}
            className={`group relative block w-full aspect-[4/3] ${SPANS[i % SPANS.length]}`}
          >
            <RevealImage className="absolute inset-0 rounded-sm">
              <Image src={id} alt={`${title} — view ${i + 1}`} fill sizes="(min-width:768px) 60vw, 100vw" className="object-cover transition-transform duration-[1.4s] ease-lux group-hover:scale-105" />
            </RevealImage>
            <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-ivory/90 text-espresso opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              <Expand size={15} />
            </span>
          </button>
        ))}
      </div>
      <Lightbox items={items} index={idx} onIndex={setIdx} />
    </>
  );
}
