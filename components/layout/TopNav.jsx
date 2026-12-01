"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";
import Logo from "./Logo";
import { NAV } from "@/lib/data";
import { useUI } from "./UIProvider";

export default function TopNav() {
  const pathname = usePathname();
  const { openSearch, menuOpen, setMenuOpen } = useUI();
  const [scrolled, setScrolled] = useState(false);
  const [inHero, setInHero] = useState(true);

  // The bar is only shown while the page's hero (first section) is on screen.
  // On the homepage the hero is pinned, so its pin-spacer is measured — the bar
  // stays for the whole scroll-scrubbed walkthrough and leaves with the hero.
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const hero = document.querySelector("main")?.firstElementChild?.firstElementChild;
      if (!hero) return setInHero(true);
      setInHero(hero.getBoundingClientRect().bottom > 90);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  const visible = inHero || menuOpen;

  useEffect(() => setMenuOpen(false), [pathname, setMenuOpen]);

  const isActive = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: visible ? "0%" : "-130%", opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        inert={!visible}
        aria-hidden={!visible}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4"
      >
        <nav
          aria-label="Primary"
          className={`mx-auto flex max-w-[1500px] items-center gap-2 rounded-[14px] border border-ivory/10 px-3 py-2.5 pl-4 text-ivory transition-colors duration-700 sm:px-4 sm:pl-5 ${
            scrolled ? "bg-espresso/85 shadow-[0_20px_60px_-30px_rgba(0,0,0,.6)] backdrop-blur-xl" : "bg-espresso/40 backdrop-blur-md"
          }`}
        >
          <Logo />

          <ul className="ml-auto hidden items-center gap-1 lg:flex">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`group relative px-3.5 py-2 text-[13px] tracking-wide transition-colors ${
                    isActive(item.href) ? "text-ivory" : "text-ivory/65 hover:text-ivory"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-3.5 -bottom-0.5 h-px origin-left bg-bronze-light transition-transform duration-500 ease-lux ${
                      isActive(item.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              </li>
            ))}
          </ul>

          <div className="ml-auto flex items-center gap-2 lg:ml-4">
            <button
              onClick={openSearch}
              aria-label="Search the site"
              className="group flex h-10 items-center gap-2 rounded-full border border-ivory/15 px-3 text-ivory/75 transition-colors hover:border-ivory/40 hover:text-ivory"
            >
              <Search size={16} strokeWidth={1.6} />
              <span className="hidden text-[12px] xl:inline">Search</span>
              <kbd className="hidden rounded border border-ivory/20 px-1.5 text-[10px] text-ivory/50 xl:inline">⌘K</kbd>
            </button>
            <Link href="/contact#inquiry" className="btn btn-light hidden !py-2.5 sm:inline-flex">
              Start a Project <ArrowUpRight size={15} />
            </Link>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 lg:hidden"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 bg-espresso/95 px-6 pb-28 pt-28 text-ivory backdrop-blur-xl lg:hidden"
          >
            <ul className="space-y-1">
              {NAV.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-baseline justify-between border-b border-ivory/10 py-4 font-serif text-4xl font-light"
                  >
                    {item.label}
                    <span className="label text-ivory/40">0{i + 1}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
            <Link href="/contact#inquiry" onClick={() => setMenuOpen(false)} className="btn btn-light mt-10 w-full justify-center">
              Start a Project <ArrowUpRight size={15} />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
