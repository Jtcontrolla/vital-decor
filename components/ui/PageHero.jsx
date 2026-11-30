"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function PageHero({ eyebrow, title, accent, intro, image, children, short = false }) {
  return (
    <section className={`relative flex overflow-hidden bg-espresso text-ivory ${short ? "min-h-[64svh]" : "min-h-[82svh]"}`}>
      {image && (
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.12, opacity: 0.4 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-espresso/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/10 to-espresso/40" />
        </motion.div>
      )}
      <div className="container-site relative mt-auto pb-16 pt-40 md:pb-20">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="label flex items-center gap-3 text-ivory/70"
        >
          <span className="h-px w-10 bg-bronze-light" /> {eyebrow}
        </motion.p>
        <h1 className="h-display mt-6 max-w-[18ch] text-[clamp(46px,7.4vw,124px)]">
          <span className="block overflow-hidden pb-[0.06em]">
            <motion.span className="block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}>
              {title}{" "}
              {accent && <em className="italic text-champagne">{accent}</em>}
            </motion.span>
          </span>
        </h1>
        {intro && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.45 }}
            className="mt-6 max-w-xl text-[16px] leading-relaxed text-ivory/70"
          >
            {intro}
          </motion.p>
        )}
        {children}
      </div>
    </section>
  );
}
