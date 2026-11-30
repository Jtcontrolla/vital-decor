import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Philosophy from "@/components/home/Philosophy";
import Process from "@/components/home/Process";
import { Eyebrow, Reveal, RevealImage, RevealText } from "@/components/ui/Reveal";
import { IMG } from "@/lib/data";

export const metadata = { title: "About Us" };

const VALUES = [
  ["Listen first", "Every brief starts with how you live, work and gather — not with a style."],
  ["Design with restraint", "One strong idea, carried through with discipline and care."],
  ["Build relationships", "We stay with you from first sketch to the last cushion — and after."],
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Vital Decor DC"
        title="Interiors with"
        accent="a pulse."
        intro="We are a Washington, DC interior design and architectural decoration studio creating residential and commercial spaces of quiet distinction."
        image={IMG.livingArched}
        short
      />

      <section className="bg-ivory py-24 md:py-36">
        <div className="container-site grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow index="01">Our Story</Eyebrow>
            <RevealText
              className="h-display mt-8 text-[clamp(38px,4.6vw,76px)] text-espresso"
              lines={["The name says it:", <em key="v" className="italic text-bronze">spaces should feel alive.</em>]}
            />
            <Reveal>
              <p className="mt-8 max-w-lg text-[16px] leading-relaxed text-charcoal/80">
                Vital Decor DC brings together interior designers, architectural designers and stylists who believe a room should do
                more than look finished. It should hold light beautifully, age gracefully, and make the people inside it feel more
                like themselves.
              </p>
              <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-charcoal/80">
                We work across the capital region on private residences, apartments, hospitality venues and workplaces — always
                with the same rigour: considered planning, honest materials and layered light.
              </p>
              <p className="mt-6 text-[12px] text-warmgrey">Studio story copy is placeholder text pending the company's approved biography.</p>
            </Reveal>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <RevealImage className="col-span-2 aspect-[16/10] rounded-sm">
              <Image src={IMG.livingTimber} alt="Timber-wrapped living room" fill sizes="50vw" className="object-cover" />
            </RevealImage>
            <RevealImage className="aspect-[4/5] rounded-sm" delay={0.1}>
              <Image src={IMG.bathMarble} alt="Marble bathroom" fill sizes="25vw" className="object-cover" />
            </RevealImage>
            <RevealImage className="aspect-[4/5] rounded-sm" delay={0.2}>
              <Image src={IMG.officeMoody} alt="Moody study" fill sizes="25vw" className="object-cover" />
            </RevealImage>
          </div>
        </div>

        <div className="container-site mt-24 grid gap-px overflow-hidden rounded-sm bg-espresso/10 md:grid-cols-3">
          {VALUES.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.1} className="bg-ivory p-10">
              <span className="font-mono text-[11px] text-bronze">0{i + 1}</span>
              <h3 className="mt-8 font-serif text-[32px] font-light text-espresso">{t}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-charcoal/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <Philosophy />
      <Process />

      <section className="bg-espresso py-24 text-ivory">
        <div className="container-site flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <p className="h-display text-[clamp(34px,4vw,60px)]">
            Ready when you are. <em className="italic text-champagne">Let's talk.</em>
          </p>
          <Link href="/contact#inquiry" className="btn btn-light">
            Start a Project <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>
    </>
  );
}
