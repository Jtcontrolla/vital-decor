import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { Eyebrow, Reveal, RevealImage } from "@/components/ui/Reveal";
import { IMG, SERVICES } from "@/lib/data";

export const metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Thoughtful Design."
        accent="Exceptional Spaces."
        intro="Eight disciplines under one roof — commission one, or let us orchestrate everything from first sketch to final styling."
        image={IMG.kitchenOak}
        short
      />

      <nav aria-label="Services" className="sticky top-[84px] z-20 border-b border-espresso/10 bg-ivory/90 backdrop-blur-xl">
        <ul className="container-site no-scrollbar flex gap-6 overflow-x-auto py-4">
          {SERVICES.map((s) => (
            <li key={s.slug} className="shrink-0">
              <a href={`#${s.slug}`} className="text-[13px] text-warmgrey transition-colors hover:text-espresso">
                <span className="mr-2 font-mono text-[11px] text-bronze">{s.no}</span>
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="bg-ivory">
        {SERVICES.map((s, i) => (
          <section key={s.slug} id={s.slug} className="scroll-mt-40 border-b border-espresso/10 py-20 md:py-28">
            <div className="container-site grid items-center gap-12 md:grid-cols-12">
              <RevealImage className={`aspect-[4/3] rounded-sm md:col-span-6 ${i % 2 ? "md:order-2 md:col-start-7" : ""}`}>
                <Image src={s.image} alt={s.title} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
              </RevealImage>
              <div className={`md:col-span-5 ${i % 2 ? "md:order-1" : "md:col-start-8"}`}>
                <Eyebrow index={s.no}>Service</Eyebrow>
                <Reveal>
                  <h2 className="h-display mt-6 text-[clamp(36px,4vw,64px)] text-espresso">{s.title}</h2>
                  <p className="mt-6 text-[16px] leading-relaxed text-charcoal/80">{s.body}</p>
                  <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3">
                    {s.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-[14px] text-charcoal">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-bronze" /> {d}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/contact?service=${s.slug}#inquiry`} className="btn btn-dark mt-10">
                    Enquire about this service <ArrowUpRight size={15} />
                  </Link>
                </Reveal>
              </div>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
