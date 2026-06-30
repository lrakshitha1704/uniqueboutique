import Link from "next/link";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative bg-forest-deep overflow-hidden">
      <div className="absolute inset-0 opacity-[0.05]">
        <svg width="100%" height="100%">
          <pattern id="hero-weave" width="22" height="22" patternUnits="userSpaceOnUse">
            <path d="M0 11 H22 M11 0 V22" stroke="#E8C547" strokeWidth="0.5" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#hero-weave)" />
        </svg>
      </div>

      <div className="absolute -right-24 -top-24 w-[480px] h-[480px] rounded-full bg-gold/[0.06] blur-3xl" />
      <div className="absolute -left-32 bottom-0 w-[420px] h-[420px] rounded-full bg-gold/[0.04] blur-3xl" />

      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10 py-20 md:py-28 grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
        <div className="md:col-span-6 lg:col-span-5">
          <p className="feather-rule text-gold-soft text-[11px] tracking-wide-xl uppercase mb-6">
            <span className="shrink-0">Autumn Featured Collection</span>
          </p>
          <h1 className="font-display text-[2.6rem] sm:text-[3.4rem] leading-[1.05] text-ivory">
            Vana Mahal —
            <br />
            <span className="italic text-gold-soft">woven from</span>
            <br />
            the forest&rsquo;s silk
          </h1>
          <p className="mt-6 text-ivory/65 text-base leading-relaxed max-w-[42ch]">
            Twelve heirloom Kanjeevarams, each bordered in pure zari and
            finished by hand. A collection built for the moments that
            deserve weight, warmth, and ceremony.
          </p>
          <div className="mt-9 flex items-center gap-5">
            <Link
              href="/shop?collection=Vana Mahal"
              className="inline-flex items-center bg-gold text-forest-deep px-7 py-3.5 text-[13px] tracking-wide-xl uppercase font-medium hover:bg-gold-soft transition-colors"
            >
              Explore the Collection
            </Link>
            <Link
              href="/shop"
              className="text-ivory/80 text-[13px] tracking-wide-xl uppercase hover:text-gold transition-colors"
            >
              Shop All
            </Link>
          </div>
        </div>

        <div className="md:col-span-6 lg:col-span-7 relative">
          <div className="relative aspect-[4/5] md:aspect-[5/4.5] w-full max-w-[640px] mx-auto">
            <div className="absolute inset-0 border border-gold/25" style={{ transform: "translate(18px, 18px)" }} />
            <div className="relative w-full h-full overflow-hidden bg-forest">
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 30% 20%, rgba(232,197,71,0.18), transparent 55%), linear-gradient(135deg, #0b3d2e, #134a37 60%, #0b3d2e)",
                }}
              />
              <svg className="absolute inset-0 w-full h-full opacity-[0.07]" viewBox="0 0 200 250">
                <pattern id="hero-pattern" width="18" height="18" patternUnits="userSpaceOnUse">
                  <circle cx="9" cy="9" r="1" fill="#E8C547" />
                </pattern>
                <rect width="200" height="250" fill="url(#hero-pattern)" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src="/images/logo-mark.png"
                  alt=""
                  width={200}
                  height={200}
                  className="w-32 h-32 md:w-44 md:h-44 object-contain opacity-90"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
