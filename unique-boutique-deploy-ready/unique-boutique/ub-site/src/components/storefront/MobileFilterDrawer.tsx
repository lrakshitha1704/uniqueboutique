"use client";

import { useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { ShopFilters } from "./ShopFilters";

export function MobileFilterDrawer() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="lg:hidden flex items-center gap-2 text-[12px] tracking-wide-xl uppercase text-charcoal border border-charcoal/20 px-4 py-2.5"
      >
        <SlidersHorizontal size={14} /> Filter
      </button>

      {open && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div
            className="absolute inset-0 bg-charcoal/40"
            onClick={() => setOpen(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-[85%] max-w-sm bg-ivory p-6 overflow-y-auto">
            <button
              onClick={() => setOpen(false)}
              aria-label="Close filters"
              className="mb-4 text-charcoal"
            >
              <X size={20} />
            </button>
            <ShopFilters />
          </div>
        </div>
      )}
    </>
  );
}
