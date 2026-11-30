import { Clock, Mail, MapPin, Phone } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import InquiryForm from "@/components/contact/InquiryForm";
import { Eyebrow } from "@/components/ui/Reveal";
import { CONTACT, IMG } from "@/lib/data";

export const metadata = { title: "Contact & Start a Project" };

export default function ContactPage() {
  const rows = [
    [Mail, "Email", CONTACT.email, `mailto:${CONTACT.email}`],
    [Phone, "Phone", CONTACT.phone, `tel:${CONTACT.phone.replace(/[^+\d]/g, "")}`],
    [MapPin, "Studio", CONTACT.address],
    [Clock, "Hours", CONTACT.hours],
  ];
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's Create a Space"
        accent="Worth Experiencing."
        intro="Share a few details about your project. A senior designer reviews every inquiry personally."
        image={IMG.houseDusk}
        short
      />
      <section className="bg-champagne/40 py-20 md:py-28">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <Eyebrow>Studio</Eyebrow>
              <ul className="mt-8 space-y-6">
                {rows.map(([I, k, val, href]) => (
                  <li key={k} className="flex gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-espresso/15 text-bronze">
                      <I size={17} strokeWidth={1.6} />
                    </span>
                    <span>
                      <span className="label block text-warmgrey">{k}</span>
                      {href ? (
                        <a href={href} className="mt-1 block text-[15px] text-espresso hover:text-bronze">{val}</a>
                      ) : (
                        <span className="mt-1 block text-[15px] text-espresso">{val}</span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-[12px] text-warmgrey">Contact details shown are placeholders until the studio's details are confirmed.</p>
              <div className="mt-10 rounded-2xl bg-espresso p-6 text-ivory">
                <p className="font-serif text-[24px] leading-tight">What happens next?</p>
                <ol className="mt-4 space-y-3 text-[14px] text-ivory/70">
                  <li>1 · We review your brief within two working days.</li>
                  <li>2 · A short call to understand scope and priorities.</li>
                  <li>3 · A tailored consultation proposal.</li>
                </ol>
              </div>
            </div>
          </aside>
          <div id="inquiry" className="scroll-mt-28 lg:col-span-8">
            <InquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
