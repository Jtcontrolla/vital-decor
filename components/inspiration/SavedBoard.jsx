"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Trash2 } from "lucide-react";
import InspirationLibrary from "./InspirationLibrary";
import { useFavourites } from "@/lib/useFavourites";

export default function SavedBoard() {
  const { ids, clear, hydrated } = useFavourites();
  const [confirm, setConfirm] = useState(false);

  return (
    <div>
      {hydrated && ids.length > 0 && (
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-espresso px-6 py-5 text-ivory">
          <p className="text-[14px]">
            <span className="font-serif text-[24px]">{ids.length}</span> saved {ids.length === 1 ? "image" : "images"} — include them in your
            brief.
          </p>
          <div className="flex gap-2">
            <Link href="/contact?saved=1#inquiry" className="btn btn-light !py-2.5">
              Use in a project inquiry <ArrowUpRight size={14} />
            </Link>
            {confirm ? (
              <>
                <button
                  onClick={() => {
                    clear();
                    setConfirm(false);
                  }}
                  className="btn !bg-[#8a3b2a] !py-2.5 text-ivory"
                >
                  Confirm clear
                </button>
                <button onClick={() => setConfirm(false)} className="btn btn-ghost-light !py-2.5">
                  Cancel
                </button>
              </>
            ) : (
              <button onClick={() => setConfirm(true)} className="btn btn-ghost-light !py-2.5">
                <Trash2 size={14} /> Clear board
              </button>
            )}
          </div>
        </div>
      )}
      <InspirationLibrary onlySaved />
    </div>
  );
}
