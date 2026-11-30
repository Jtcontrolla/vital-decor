import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import ProjectGallery from "@/components/projects/ProjectGallery";
import ProjectCard from "@/components/projects/ProjectCard";
import { Eyebrow, Reveal } from "@/components/ui/Reveal";
import { PROJECTS } from "@/lib/data";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.excerpt } : {};
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const i = PROJECTS.findIndex((x) => x.slug === slug);
  if (i === -1) notFound();
  const p = PROJECTS[i];
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const related = PROJECTS.filter((x) => x.slug !== p.slug)
    .sort((a, b) => (b.category === p.category) - (a.category === p.category))
    .slice(0, 2);

  const facts = [
    ["Location", p.location],
    ["Category", p.category],
    ["Scope", p.type],
    ["Year", p.year],
    ["Area", p.area],
    ["Duration", p.duration],
  ];

  return (
    <>
      <PageHero eyebrow={`${p.category} · Sample demonstration project`} title={p.title} intro={p.excerpt} image={p.cover}>
        <Link href="/projects" className="mt-8 inline-flex items-center gap-2 text-[13px] text-ivory/70 hover:text-ivory">
          <ArrowLeft size={15} /> All projects
        </Link>
      </PageHero>

      <section className="bg-ivory py-20 md:py-28">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <dl className="grid grid-cols-2 gap-x-8 gap-y-6 self-start border-t border-espresso/10 pt-6 lg:col-span-4 lg:grid-cols-1">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt className="label text-warmgrey">{k}</dt>
                <dd className="mt-1 font-serif text-[22px] text-espresso">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="lg:col-span-7 lg:col-start-6">
            <Eyebrow>Design Concept</Eyebrow>
            <Reveal>
              <p className="mt-6 font-serif text-[clamp(26px,2.6vw,38px)] font-light leading-[1.25] text-espresso">{p.concept}</p>
            </Reveal>
            <Eyebrow className="mt-16">Project Overview</Eyebrow>
            <Reveal>
              <p className="mt-6 text-[16px] leading-relaxed text-charcoal/80">{p.overview}</p>
            </Reveal>

            <div className="mt-16 grid gap-12 sm:grid-cols-2">
              <div>
                <Eyebrow>Materials & Finishes</Eyebrow>
                <ul className="mt-6 divide-y divide-espresso/10 border-y border-espresso/10">
                  {p.materials.map((m, n) => (
                    <li key={m} className="flex items-center gap-4 py-3 text-[15px]">
                      <span className="font-mono text-[11px] text-bronze">0{n + 1}</span> {m}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <Eyebrow>Colour Palette</Eyebrow>
                <ul className="mt-6 space-y-2">
                  {p.palette.map((c) => (
                    <li key={c.hex} className="flex items-center gap-4">
                      <span className="h-12 w-12 shrink-0 rounded-sm border border-espresso/10" style={{ background: c.hex }} />
                      <span className="text-[14px]">{c.name}</span>
                      <span className="ml-auto font-mono text-[12px] uppercase text-warmgrey">{c.hex}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory pb-24">
        <div className="container-site">
          <div className="mb-10 flex items-end justify-between">
            <Eyebrow>Gallery · {p.gallery.length} images</Eyebrow>
            <p className="hidden text-[12px] text-warmgrey sm:block">Click any image for fullscreen · ← → to browse</p>
          </div>
          <ProjectGallery title={p.title} images={p.gallery} />
        </div>
      </section>

      {/* Next project */}
      <Link href={`/projects/${next.slug}`} className="group relative block h-[60svh] overflow-hidden bg-espresso text-ivory">
        <Image src={next.cover} alt="" fill sizes="100vw" className="object-cover opacity-60 transition-all duration-[1.6s] ease-lux group-hover:scale-105 group-hover:opacity-75" />
        <div className="container-site relative flex h-full flex-col justify-end pb-16">
          <p className="label text-ivory/70">Next project</p>
          <p className="h-display mt-4 flex items-center gap-6 text-[clamp(40px,6vw,96px)]">
            {next.title} <ArrowUpRight className="h-[0.6em] w-[0.6em] transition-transform duration-500 group-hover:translate-x-2 group-hover:-translate-y-2" />
          </p>
        </div>
      </Link>

      <section className="bg-ivory py-24">
        <div className="container-site">
          <Eyebrow>Related Projects</Eyebrow>
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            {related.map((r) => (
              <ProjectCard key={r.slug} project={r} aspect="aspect-[4/3]" sizes="(min-width:768px) 45vw, 100vw" />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
