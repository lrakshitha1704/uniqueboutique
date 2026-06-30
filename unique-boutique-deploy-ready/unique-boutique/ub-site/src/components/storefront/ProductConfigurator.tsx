"use client";

import { useState } from "react";
import { ShoppingBag, Check } from "lucide-react";
import type { Product } from "@/types/product";
import { formatINR } from "@/lib/utils";

const STITCHING_OPTIONS = ["No Stitching (As Is)", "Standard Blouse Stitching", "Custom Measurements"];
const BLOUSE_SIZES = ["32", "34", "36", "38", "40", "42", "Custom"];

export function ProductConfigurator({ product }: { product: Product }) {
  const [stitching, setStitching] = useState(STITCHING_OPTIONS[0]);
  const [size, setSize] = useState(BLOUSE_SIZES[1]);
  const [added, setAdded] = useState(false);

  const stitchingCharge =
    stitching === "Standard Blouse Stitching" ? 1200 : stitching === "Custom Measurements" ? 2200 : 0;
  const base = product.discountedPrice ?? product.retailPrice;
  const total = base + stitchingCharge;

  return (
    <div className="space-y-7">
      {product.blousePiece !== "No" && (
        <div>
          <h4 className="text-[11px] tracking-wide-xl uppercase text-charcoal mb-3">
            Blouse Stitching
          </h4>
          <div className="grid grid-cols-1 gap-2">
            {STITCHING_OPTIONS.map((opt) => (
              <button
                key={opt}
                onClick={() => setStitching(opt)}
                className={`flex items-center justify-between text-left px-4 py-3 border text-sm transition-colors ${
                  stitching === opt
                    ? "border-forest bg-forest/5 text-charcoal"
                    : "border-charcoal/15 text-charcoal/65 hover:border-charcoal/30"
                }`}
              >
                <span>{opt}</span>
                <span className="text-xs text-gold-dim">
                  {opt === STITCHING_OPTIONS[0] ? "Free" : opt === STITCHING_OPTIONS[1] ? "+ ₹1,200" : "+ ₹2,200"}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {stitching !== STITCHING_OPTIONS[0] && (
        <div>
          <h4 className="text-[11px] tracking-wide-xl uppercase text-charcoal mb-3">
            Blouse Size
          </h4>
          <div className="flex flex-wrap gap-2">
            {BLOUSE_SIZES.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`w-12 h-11 text-sm border transition-colors ${
                  size === s
                    ? "border-forest bg-forest text-ivory"
                    : "border-charcoal/15 text-charcoal/70 hover:border-charcoal/30"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          {size === "Custom" && (
            <p className="text-xs text-charcoal/50 mt-2.5">
              Our stitching team will reach out for detailed measurements after checkout.
            </p>
          )}
        </div>
      )}

      <div className="border-t border-charcoal/10 pt-5 flex items-end justify-between">
        <div>
          <p className="text-[11px] tracking-wide-xl uppercase text-charcoal/50 mb-1">Total</p>
          <p className="font-display text-2xl text-charcoal">{formatINR(total)}</p>
        </div>
        <button
          onClick={() => setAdded(true)}
          className={`flex items-center gap-2.5 px-7 py-3.5 text-[13px] tracking-wide-xl uppercase font-medium transition-colors ${
            added ? "bg-forest text-ivory" : "bg-gold text-forest-deep hover:bg-gold-soft"
          }`}
        >
          {added ? (
            <>
              <Check size={16} /> Added
            </>
          ) : (
            <>
              <ShoppingBag size={16} /> Add to Cart
            </>
          )}
        </button>
      </div>
    </div>
  );
}
