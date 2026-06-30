"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { X } from "lucide-react";
import { PRICE_RANGES } from "@/lib/filters";

const FABRICS = ["Georgette", "Silk", "Organza", "Sequence Net", "Cotton", "Banarasi Silk", "Chiffon", "Crepe", "Linen"];
const COLLECTIONS = ["Vana Mahal", "Moonlit Reverie", "Garden Letters"];
const OCCASIONS = ["Wedding", "Reception", "Sangeet", "Cocktail Party", "Festive Pooja", "Engagement", "Office Wear", "Casual Outing"];

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="py-6 border-b border-charcoal/10">
      <h4 className="text-[11px] tracking-wide-xl uppercase text-charcoal mb-4">{title}</h4>
      <div className="space-y-2.5">{children}</div>
    </div>
  );
}

export function ShopFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function updateParam(key: string, value: string | null) {
    const params = new URLSearchParams(searchParams.toString());
    if (value === null || params.get(key) === value) {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  }

  const activeFabric = searchParams.get("fabric");
  const activeCollection = searchParams.get("collection");
  const activeOccasion = searchParams.get("occasion");
  const activePrice = searchParams.get("price");

  const hasActiveFilters = activeFabric || activeCollection || activeOccasion || activePrice;

  return (
    <div className="text-sm">
      <div className="flex items-center justify-between pb-5">
        <h3 className="font-display text-lg text-charcoal">Filter</h3>
        {hasActiveFilters && (
          <button
            onClick={() => router.push(pathname)}
            className="flex items-center gap-1 text-[11px] tracking-wide uppercase text-gold-dim hover:text-charcoal transition-colors"
          >
            <X size={12} /> Clear
          </button>
        )}
      </div>

      <FilterGroup title="Collection">
        {COLLECTIONS.map((c) => (
          <label key={c} className="flex items-center gap-2.5 cursor-pointer group">
            <input
              type="checkbox"
              checked={activeCollection === c}
              onChange={() => updateParam("collection", c)}
              className="accent-forest w-3.5 h-3.5"
            />
            <span className="text-charcoal/70 group-hover:text-charcoal transition-colors">{c}</span>
          </label>
        ))}
      </FilterGroup>

      <FilterGroup title="Fabric">
        {FABRICS.map((f) => (
          <label key={f} className="flex items-center gap-2.5 cursor-pointer group">
            <input
              type="checkbox"
              checked={activeFabric === f}
              onChange={() => updateParam("fabric", f)}
              className="accent-forest w-3.5 h-3.5"
            />
            <span className="text-charcoal/70 group-hover:text-charcoal transition-colors">{f}</span>
          </label>
        ))}
      </FilterGroup>

      <FilterGroup title="Occasion">
        {OCCASIONS.map((o) => (
          <label key={o} className="flex items-center gap-2.5 cursor-pointer group">
            <input
              type="checkbox"
              checked={activeOccasion === o}
              onChange={() => updateParam("occasion", o)}
              className="accent-forest w-3.5 h-3.5"
            />
            <span className="text-charcoal/70 group-hover:text-charcoal transition-colors">{o}</span>
          </label>
        ))}
      </FilterGroup>

      <FilterGroup title="Price">
        {PRICE_RANGES.map((p) => (
          <label key={p.label} className="flex items-center gap-2.5 cursor-pointer group">
            <input
              type="checkbox"
              checked={activePrice === p.label}
              onChange={() => updateParam("price", p.label)}
              className="accent-forest w-3.5 h-3.5"
            />
            <span className="text-charcoal/70 group-hover:text-charcoal transition-colors">{p.label}</span>
          </label>
        ))}
      </FilterGroup>
    </div>
  );
}

