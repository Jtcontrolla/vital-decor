import Link from "next/link";

export default function Logo({ light = true, className = "" }) {
  return (
    <Link href="/" aria-label="Vital Decor DC — home" className={`group inline-flex items-center gap-3 ${className}`}>
      <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
        <rect x="1" y="1" width="30" height="30" rx="2" fill="none" stroke="currentColor" strokeOpacity=".35" />
        <path d="M8 8 L16 24 L24 8" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 8 H20" stroke="#A6774B" strokeWidth="1.6" className="transition-all duration-500 group-hover:[stroke-dasharray:2_2]" />
      </svg>
      <span className={`leading-none ${light ? "text-ivory" : "text-espresso"}`}>
        <span className="block font-serif text-[21px] tracking-[0.02em]">
          Vital <em className="font-light">Decor</em>
        </span>
        <span className="mt-1 block text-[8.5px] font-semibold uppercase tracking-[0.42em] opacity-60">Interiors · DC</span>
      </span>
    </Link>
  );
}
