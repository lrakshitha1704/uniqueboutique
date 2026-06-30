"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import type { Product } from "@/types/product";
import { FabricSwatch } from "./FabricSwatch";
import { formatINR } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const hasDiscount =
    typeof product.discountedPrice === "number" &&
    product.discountedPrice < product.retailPrice;

  return (
    <Link href={`/shop/${product.slug}`} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden bg-forest-deep">
        <FabricSwatch
          seed={product.id}
          collection={product.collection}
          className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.trending && (
            <span className="bg-gold text-forest-deep text-[10px] tracking-wide-xl uppercase px-2.5 py-1 font-medium">
              Trending
            </span>
          )}
          {product.status === "Pre-order" && (
            <span className="bg-ivory/90 text-forest-deep text-[10px] tracking-wide-xl uppercase px-2.5 py-1 font-medium">
              Pre-order
            </span>
          )}
          {hasDiscount && (
            <span className="bg-forest-deep/80 text-gold-soft text-[10px] tracking-wide-xl uppercase px-2.5 py-1 font-medium border border-gold/30">
              Sale
            </span>
          )}
        </div>

        <button
          aria-label="Add to wishlist"
          onClick={(e) => e.preventDefault()}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-ivory/15 backdrop-blur flex items-center justify-center text-ivory hover:bg-gold hover:text-forest-deep transition-colors"
        >
          <Heart size={14} />
        </button>

        <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-forest-deep/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="text-ivory text-xs tracking-wide-xl uppercase">View Details</span>
        </div>
      </div>

      <div className="mt-4 space-y-1">
        <p className="text-[11px] tracking-wide-xl uppercase text-gold-dim">
          {product.collection}
        </p>
        <h3 className="font-display text-lg text-charcoal leading-snug">
          {product.name}
        </h3>
        <div className="flex items-baseline gap-2 pt-0.5">
          {hasDiscount ? (
            <>
              <span className="text-charcoal font-medium">
                {formatINR(product.discountedPrice!)}
              </span>
              <span className="text-charcoal/40 text-sm line-through">
                {formatINR(product.retailPrice)}
              </span>
            </>
          ) : (
            <span className="text-charcoal font-medium">
              {formatINR(product.retailPrice)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
