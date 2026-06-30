"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { FabricSwatch } from "./FabricSwatch";
import type { Product } from "@/types/product";

export function ProductGallery({ product }: { product: Product }) {
  const slides = [
    ...product.images.map((src, i) => ({ type: "image" as const, src, key: `img-${i}` })),
    ...(product.videoUrl ? [{ type: "video" as const, src: product.videoUrl, key: "video" }] : []),
  ];
  const [active, setActive] = useState(0);
  const current = slides[active] ?? slides[0];

  return (
    <div className="flex flex-col-reverse md:flex-row gap-4">
      <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-visible">
        {slides.map((slide, i) => (
          <button
            key={slide.key}
            onClick={() => setActive(i)}
            className={`relative shrink-0 w-16 h-20 md:w-20 md:h-24 overflow-hidden border transition-colors ${
              active === i ? "border-gold" : "border-transparent opacity-70 hover:opacity-100"
            }`}
          >
            {slide.type === "video" ? (
              <div className="w-full h-full bg-forest-deep flex items-center justify-center">
                <Play size={18} className="text-gold-soft" />
              </div>
            ) : (
              <FabricSwatch seed={slide.key + product.id} collection={product.collection} className="w-full h-full" />
            )}
          </button>
        ))}
      </div>

      <div className="relative flex-1 aspect-[3/4] bg-forest-deep overflow-hidden">
        {current?.type === "video" ? (
          <div className="w-full h-full flex flex-col items-center justify-center gap-4 bg-forest-deep text-center px-6">
            <div className="w-16 h-16 rounded-full border border-gold/40 flex items-center justify-center">
              <Play size={22} className="text-gold ml-0.5" />
            </div>
            <p className="text-ivory/60 text-sm max-w-[28ch]">
              Video walkthrough — fabric movement &amp; drape reel
            </p>
            <a
              href={current.src}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-soft text-xs tracking-wide-xl uppercase underline underline-offset-4"
            >
              Watch on original platform
            </a>
          </div>
        ) : (
          <FabricSwatch seed={(current?.key ?? "0") + product.id} collection={product.collection} className="w-full h-full" />
        )}
      </div>
    </div>
  );
}
