"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function ProjectCard({ project, aspect = "aspect-[4/5]", sizes = "(min-width: 1024px) 40vw, 100vw", index, priority = false }) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <Link href={`/projects/${project.slug}`} className="block focus-visible:outline-none" aria-label={`${project.title} — view project`}>
        <div className={`relative overflow-hidden rounded-sm bg-sand/40 ${aspect}`}>
          <Image
            src={project.cover}
            alt={`${project.title}, ${project.type}`}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover transition-transform duration-[1.6s] ease-lux group-hover:scale-[1.06] group-focus-visible:scale-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 via-transparent to-transparent opacity-70 transition-opacity duration-700 group-hover:opacity-100" />
          <span className="absolute left-4 top-4 rounded-full bg-ivory/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-espresso backdrop-blur">
            {project.category}
          </span>
          <span className="absolute right-4 top-4 rounded-full border border-ivory/30 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-ivory/90 backdrop-blur">
            Sample
          </span>
          <span className="absolute bottom-4 right-4 flex h-12 w-12 translate-y-3 items-center justify-center rounded-full bg-ivory text-espresso opacity-0 transition-all duration-500 ease-lux group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
            <ArrowUpRight size={18} />
          </span>
        </div>
        <div className="mt-5 flex items-start justify-between gap-6">
          <div>
            <h3 className="font-serif text-[30px] font-light leading-tight text-espresso transition-colors group-hover:text-bronze">
              {index && <span className="mr-3 align-top font-mono text-[11px] text-warmgrey">{index}</span>}
              {project.title}
            </h3>
            <p className="mt-1 text-[13px] text-warmgrey">
              {project.type} · {project.location}
            </p>
          </div>
          <span className="font-mono text-[12px] text-warmgrey">{project.year}</span>
        </div>
        <p className="mt-3 max-w-md text-[14px] leading-relaxed text-charcoal/70">{project.excerpt}</p>
      </Link>
    </motion.article>
  );
}
