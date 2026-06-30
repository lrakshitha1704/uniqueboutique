import { Star } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { FabricSwatch } from "./FabricSwatch";

const DIARIES = [
  {
    name: "Ananya Krishnan",
    occasion: "Wedding Reception, Chennai",
    quote:
      "The Kanjeevaram I bought for my reception still gets stopped on the street. The zari work is unlike anything I tried on elsewhere.",
    rating: 5,
  },
  {
    name: "Meera Iyer",
    occasion: "Sangeet, Bengaluru",
    quote:
      "Custom blouse stitching was effortless — they got my measurements right on the first try and the sequence drape moved beautifully on the dance floor.",
    rating: 5,
  },
  {
    name: "Divya Shah",
    occasion: "Family Pooja, Coimbatore",
    quote:
      "Three generations of our family now shop only here. The handloom cottons are honestly the most comfortable sarees I own.",
    rating: 5,
  },
];

export function ClientDiaries() {
  return (
    <section className="bg-forest-deep py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <SectionHeading
          eyebrow="Client Diaries"
          title="Worn, loved, photographed"
          description="Real moments from the women who've made these weaves part of their story."
          light
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-px bg-ivory/10">
          {DIARIES.map((d) => (
            <div key={d.name} className="bg-forest-deep p-8 flex flex-col gap-6">
              <div className="aspect-square w-full max-w-[140px] overflow-hidden rounded-full ring-1 ring-gold/20">
                <FabricSwatch seed={d.name} className="w-full h-full" />
              </div>
              <div className="flex gap-1 text-gold">
                {Array.from({ length: d.rating }).map((_, i) => (
                  <Star key={i} size={13} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <p className="text-ivory/75 text-sm leading-relaxed italic font-display text-[17px]">
                &ldquo;{d.quote}&rdquo;
              </p>
              <div>
                <p className="text-ivory text-sm font-medium">{d.name}</p>
                <p className="text-gold-dim text-xs tracking-wide uppercase mt-1">{d.occasion}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
