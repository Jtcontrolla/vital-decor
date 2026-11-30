"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUp, ArrowUpRight, Check } from "lucide-react";
import Logo from "./Logo";
import { CONTACT, NAV, SERVICES } from "@/lib/data";

// Simple line-style social glyphs (lucide v1 no longer ships brand icons)
const Glyph = ({ children }) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);
const Instagram = () => (
  <Glyph>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r=".6" fill="currentColor" />
  </Glyph>
);
const Facebook = () => (
  <Glyph>
    <path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V10H6.5v3.5H9V21h3.5v-7.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15z" />
  </Glyph>
);
const Linkedin = () => (
  <Glyph>
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
  </Glyph>
);
const Pinterest = () => (
  <Glyph>
    <path d="M12 2a10 10 0 0 0-3.6 19.3c-.1-.8-.2-2 0-2.9l1.3-5.4s-.3-.7-.3-1.6c0-1.5.9-2.7 2-2.7.9 0 1.4.7 1.4 1.6 0 1-.6 2.4-.9 3.7-.3 1.1.6 2 1.7 2 2 0 3.5-2.1 3.5-5.2 0-2.7-2-4.6-4.8-4.6-3.3 0-5.2 2.5-5.2 5 0 1 .4 2.1.9 2.7" />
  </Glyph>
);

export default function Footer() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState("idle");

  const subscribe = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setState("error");
    // Front-end only: ready to wire to a newsletter provider.
    setState("done");
    setEmail("");
  };

  return (
    <footer className="relative bg-espresso pb-28 pt-24 text-ivory lg:pb-10">
      <div className="container-site">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-8 max-w-sm text-[15px] leading-relaxed text-ivory/60">
              Vital Decor DC is a luxury interior design and architectural decoration studio creating residential and commercial
              spaces of quiet distinction across Washington, DC, Maryland and Virginia.
            </p>
            <form onSubmit={subscribe} className="mt-10 max-w-sm" noValidate>
              <label htmlFor="newsletter" className="label text-ivory/50">
                Journal — seasonal notes on design
              </label>
              <div className="mt-3 flex items-center border-b border-ivory/20 focus-within:border-bronze-light">
                <input
                  id="newsletter"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setState("idle");
                  }}
                  placeholder="Email address"
                  className="flex-1 bg-transparent py-3 text-[14px] outline-none placeholder:text-ivory/35"
                />
                <button type="submit" aria-label="Subscribe" className="p-2 text-ivory/70 hover:text-ivory">
                  {state === "done" ? <Check size={18} /> : <ArrowUpRight size={18} />}
                </button>
              </div>
              <p className="mt-2 h-4 text-[12px]" aria-live="polite">
                {state === "error" && <span className="text-[#e7a98a]">Please enter a valid email address.</span>}
                {state === "done" && <span className="text-ivory/60">Thank you — you're on the list (demo, not yet sent to a server).</span>}
              </p>
            </form>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="label text-ivory/40">Navigate</h3>
              <ul className="mt-5 space-y-2.5 text-[14px]">
                {NAV.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="text-ivory/75 transition-colors hover:text-bronze-light">
                      {n.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/saved" className="text-ivory/75 transition-colors hover:text-bronze-light">
                    Saved
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="label text-ivory/40">Services</h3>
              <ul className="mt-5 space-y-2.5 text-[14px]">
                {SERVICES.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services#${s.slug}`} className="text-ivory/75 transition-colors hover:text-bronze-light">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h3 className="label text-ivory/40">Studio</h3>
              <ul className="mt-5 space-y-2.5 text-[14px] text-ivory/75">
                <li>
                  <a href={`mailto:${CONTACT.email}`} className="hover:text-bronze-light">{CONTACT.email}</a>
                </li>
                <li>
                  <a href={`tel:${CONTACT.phone.replace(/[^+\d]/g, "")}`} className="hover:text-bronze-light">{CONTACT.phone}</a>
                </li>
                <li className="text-ivory/50">{CONTACT.address}</li>
                <li className="text-ivory/50">{CONTACT.hours}</li>
                <li className="pt-1 text-[11px] text-ivory/35">Contact details are placeholders.</li>
              </ul>
              <div className="mt-6 flex gap-2">
                {[
                  { l: "Instagram", I: Instagram, h: "https://instagram.com" },
                  { l: "Pinterest", I: Pinterest, h: "https://pinterest.com" },
                  { l: "LinkedIn", I: Linkedin, h: "https://linkedin.com" },
                  { l: "Facebook", I: Facebook, h: "https://facebook.com" },
                ].map(({ l, I, h }) => (
                  <a
                    key={l}
                    href={h}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Vital Decor DC on ${l} (opens in new tab)`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 text-ivory/70 transition-colors hover:border-bronze-light hover:text-bronze-light"
                  >
                    <I />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-24 overflow-hidden">
          <p className="select-none whitespace-nowrap font-serif text-[18vw] font-light leading-[0.8] tracking-[-0.03em] text-ivory/[0.06] lg:text-[13vw]">
            Vital Decor
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-4 border-t border-ivory/10 pt-6 text-[12px] text-ivory/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Vital Decor DC. All rights reserved.</p>
          <p>Project imagery: Unsplash (demonstration). Sample projects are illustrative.</p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2 self-start text-ivory/70 hover:text-ivory sm:self-auto"
          >
            Back to top <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
