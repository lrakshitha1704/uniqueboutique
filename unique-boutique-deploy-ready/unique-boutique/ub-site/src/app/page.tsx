import { SiteHeader } from "@/components/storefront/SiteHeader";
import { SiteFooter } from "@/components/storefront/SiteFooter";
import { Hero } from "@/components/storefront/Hero";
import { SectionHeading } from "@/components/storefront/SectionHeading";
import { ProductCard } from "@/components/storefront/ProductCard";
import { ClientDiaries } from "@/components/storefront/ClientDiaries";
import { getAllProducts } from "@/lib/data";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default async function Home() {
  const products = await getAllProducts();
  const newArrivals = [...products]
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
    .slice(0, 8);
  const trending = products.filter((p) => p.trending);

  return (
    <main className="bg-ivory">
      <SiteHeader />
      <Hero />

      {/* New Arrivals */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <SectionHeading
              eyebrow="Just In"
              title="New Arrivals"
              description="The latest weaves to enter the boutique, curated weekly by our team."
            />
            <Link
              href="/shop"
              className="hidden sm:flex items-center gap-2 text-[12px] tracking-wide-xl uppercase text-forest hover:text-gold-dim transition-colors shrink-0"
            >
              View All <ArrowRight size={14} />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <Link
            href="/shop"
            className="sm:hidden mt-10 flex items-center justify-center gap-2 text-[12px] tracking-wide-xl uppercase text-forest border border-forest/20 py-3.5"
          >
            View All <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* Trending */}
      {trending.length > 0 && (
        <section className="py-20 md:py-28 bg-ivory-dim">
          <div className="mx-auto max-w-[1400px] px-5 md:px-10">
            <SectionHeading
              eyebrow="What Everyone Wants"
              title="Trending This Season"
              description="The pieces our clients keep returning for — proven favourites across every occasion."
            />
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12">
              {trending.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      <ClientDiaries />

      {/* Newsletter / CTA strip */}
      <section className="bg-charcoal py-16">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl text-ivory">
              Be first to see new weaves
            </h3>
            <p className="text-ivory/55 text-sm mt-1.5">
              One email a week. No noise, only new arrivals and private previews.
            </p>
          </div>
          <form className="flex w-full md:w-auto gap-3">
            <input
              type="email"
              placeholder="Your email address"
              className="bg-transparent border border-ivory/25 px-4 py-3 text-sm text-ivory placeholder:text-ivory/40 flex-1 md:w-72 focus:outline-none focus:border-gold"
            />
            <button
              type="submit"
              className="bg-gold text-forest-deep px-6 py-3 text-[12px] tracking-wide-xl uppercase font-medium hover:bg-gold-soft transition-colors shrink-0"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
