"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Bookmark, Compass, Home, LayoutGrid, Mail, Sparkles } from "lucide-react";
import { useFavourites } from "@/lib/useFavourites";

// `section` = the homepage section this item scrolls to; `href` = its dedicated page.
export const SIDE_ITEMS = [
  { key: "home", label: "Home", href: "/", section: "home", Icon: Home },
  { key: "projects", label: "Projects", href: "/projects", section: "projects", Icon: LayoutGrid },
  { key: "services", label: "Services", href: "/services", section: "services", Icon: Compass },
  { key: "inspiration", label: "Inspiration", href: "/inspiration", section: "inspiration", Icon: Sparkles },
  { key: "saved", label: "Saved", href: "/saved", Icon: Bookmark },
  { key: "contact", label: "Contact", href: "/contact", section: "contact", Icon: Mail },
];

export function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return false;
  // pinned sections are wrapped in a pin-spacer — measure that so we land at the start of the pin
  const target = el.parentElement?.classList.contains("pin-spacer") ? el.parentElement : el;
  const top = id === "home" ? 0 : target.getBoundingClientRect().top + window.scrollY - 20;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  return true;
}

/** Tracks which homepage section is in the middle of the viewport. */
export function useActiveSection() {
  const pathname = usePathname();
  const [active, setActive] = useState("home");

  useEffect(() => {
    if (pathname !== "/") return;
    const ids = SIDE_ITEMS.map((i) => i.section).filter(Boolean);
    const onScroll = () => {
      const mid = window.innerHeight * 0.5;
      let current = "home";
      let best = -Infinity;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const box = (el.parentElement?.classList.contains("pin-spacer") ? el.parentElement : el).getBoundingClientRect();
        // the section whose start is closest above the viewport middle wins
        if (box.top <= mid && box.top > best) {
          best = box.top;
          current = id;
        }
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  if (pathname === "/") return active;
  const hit = SIDE_ITEMS.find((i) => i.href !== "/" && pathname.startsWith(i.href));
  return hit?.key || (pathname === "/about" ? null : null);
}

export function useSideNav() {
  const pathname = usePathname();
  const router = useRouter();
  const active = useActiveSection();
  const onNavigate = (e, item) => {
    if (pathname === "/" && item.section) {
      if (scrollToSection(item.section)) e.preventDefault();
    } else if (item.key === "home" && pathname === "/") {
      e.preventDefault();
      scrollToSection("home");
    }
  };
  return { active, onNavigate, router };
}

export default function Sidebar() {
  const { active, onNavigate } = useSideNav();
  const { ids, hydrated } = useFavourites();

  return (
    <aside
      aria-label="Quick navigation"
      className="fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 lg:block xl:left-6"
    >
      <ul className="flex flex-col gap-1 rounded-[18px] border border-ivory/10 bg-espresso/80 p-1.5 shadow-[0_30px_60px_-30px_rgba(0,0,0,.7)] backdrop-blur-xl">
        {SIDE_ITEMS.map((item) => {
          const isActive = active === item.key;
          return (
            <li key={item.key} className="group relative">
              <Link
                href={item.href}
                onClick={(e) => onNavigate(e, item)}
                aria-label={item.label}
                aria-current={isActive ? "page" : undefined}
                className={`relative flex h-11 w-11 items-center justify-center rounded-xl transition-colors duration-300 ${
                  isActive ? "text-espresso" : "text-ivory/60 hover:bg-ivory/10 hover:text-ivory"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="side-active"
                    className="absolute inset-0 rounded-xl bg-ivory"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <item.Icon size={18} strokeWidth={1.6} className="relative" />
                {item.key === "saved" && hydrated && ids.length > 0 && (
                  <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-bronze px-1 text-[9px] font-bold text-ivory">
                    {ids.length}
                  </span>
                )}
              </Link>
              <span
                role="tooltip"
                className="pointer-events-none absolute left-[calc(100%+14px)] top-1/2 -translate-x-1 -translate-y-1/2 whitespace-nowrap rounded-md bg-espresso px-3 py-1.5 text-[11px] font-medium tracking-wide text-ivory opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-within:translate-x-0 group-focus-within:opacity-100"
              >
                {item.label}
              </span>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}

/** Mobile/tablet: the same items as a compact bottom dock. */
export function MobileDock() {
  const { active, onNavigate } = useSideNav();
  const { ids, hydrated } = useFavourites();
  return (
    <nav aria-label="Quick navigation" className="fixed inset-x-3 bottom-3 z-40 lg:hidden">
      <ul className="mx-auto flex max-w-md items-center justify-between rounded-2xl border border-ivory/10 bg-espresso/85 p-1.5 backdrop-blur-xl">
        {SIDE_ITEMS.map((item) => {
          const isActive = active === item.key;
          return (
            <li key={item.key} className="flex-1">
              <Link
                href={item.href}
                onClick={(e) => onNavigate(e, item)}
                aria-current={isActive ? "page" : undefined}
                className={`relative flex flex-col items-center gap-1 rounded-xl py-2 text-[9px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                  isActive ? "text-espresso" : "text-ivory/60"
                }`}
              >
                {isActive && <motion.span layoutId="dock-active" className="absolute inset-0 rounded-xl bg-ivory" />}
                <item.Icon size={17} strokeWidth={1.6} className="relative" />
                <span className="relative">{item.label}</span>
                {item.key === "saved" && hydrated && ids.length > 0 && (
                  <span className="absolute right-2 top-1 h-2 w-2 rounded-full bg-bronze" />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
