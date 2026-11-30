"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow, Reveal, RevealText } from "@/components/ui/Reveal";
import ProjectCard from "@/components/projects/ProjectCard";
import { PROJECTS } from "@/lib/data";

// Asymmetric editorial grid: [col classes, aspect]
const LAYOUT = [
  ["md:col-span-7", "aspect-[4/3]"],
  ["md:col-span-4 md:col-start-9 md:mt-40", "aspect-[3/4]"],
  ["md:col-span-5 md:-mt-10", "aspect-[4/5]"],
  ["md:col-span-6 md:col-start-7 md:mt-24", "aspect-[16/11]"],
  ["md:col-span-6 md:mt-10", "aspect-[16/11]"],
  ["md:col-span-5 md:col-start-8 md:-mt-20", "aspect-[4/5]"],
];

export default function FeaturedProjects() {
  return (
    <section id="projects" className="relative bg-ivory py-28 md:py-40">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <Eyebrow index="04">Featured Projects</Eyebrow>
            <RevealText
              className="h-display mt-8 text-[clamp(42px,6vw,100px)] text-espresso"
              lines={[
                "Spaces We've",
                <em key="i" className="italic text-bronze">
                  Imagined.
                </em>,
              ]}
            />
          </div>
          <Reveal className="max-w-sm">
            <p className="text-[15px] leading-relaxed text-charcoal/70">
              A selection of residences, apartments and hospitality interiors. These are sample demonstration projects created for
              this prototype — to be replaced with verified studio work.
            </p>
            <Link href="/projects" className="btn btn-dark mt-6">
              View all projects <ArrowUpRight size={15} />
            </Link>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-x-8 gap-y-16 md:grid-cols-12">
          {PROJECTS.map((p, i) => (
            <div key={p.slug} className={LAYOUT[i][0]}>
              <ProjectCard
                project={p}
                aspect={LAYOUT[i][1]}
                index={`0${i + 1}`}
                sizes={i % 3 === 0 ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 768px) 45vw, 100vw"}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
