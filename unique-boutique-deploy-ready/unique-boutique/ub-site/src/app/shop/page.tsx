import { SiteHeader } from "@/components/storefront/SiteHeader";
import { SiteFooter } from "@/components/storefront/SiteFooter";
import { ProductCard } from "@/components/storefront/ProductCard";
import { ShopFilters } from "@/components/storefront/ShopFilters";
import { PRICE_RANGES } from "@/lib/filters";
import { MobileFilterDrawer } from "@/components/storefront/MobileFilterDrawer";
import { getAllProducts } from "@/lib/data";

export const metadata = {
  title: "Shop All Sarees | Unique Boutique",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const products = await getAllProducts();

  const fabric = typeof searchParams.fabric === "string" ? searchParams.fabric : undefined;
  const collection = typeof searchParams.collection === "string" ? searchParams.collection : undefined;
  const occasion = typeof searchParams.occasion === "string" ? searchParams.occasion : undefined;
  const priceLabel = typeof searchParams.price === "string" ? searchParams.price : undefined;
  const trendingOnly = searchParams.trending === "true";

  const priceRange = PRICE_RANGES.find((p) => p.label === priceLabel);

  const filtered = products.filter((p) => {
    if (fabric && p.fabric !== fabric) return false;
    if (collection && p.collection !== collection) return false;
    if (occasion && !p.occasions.includes(occasion)) return false;
    if (trendingOnly && !p.trending) return false;
    if (priceRange) {
      const effectivePrice = p.discountedPrice ?? p.retailPrice;
      if (effectivePrice < priceRange.min || effectivePrice >= priceRange.max) return false;
    }
    return true;
  });

  return (
    <main className="bg-ivory min-h-screen">
      <SiteHeader />

      <div className="bg-forest-deep py-12">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <p className="text-[11px] tracking-wide-xl uppercase text-gold-soft mb-2">
            {filtered.length} {filtered.length === 1 ? "Piece" : "Pieces"}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl text-ivory">
            {collection ? collection : "Shop All Sarees"}
          </h1>
        </div>
      </div>

      <div className="mx-auto max-w-[1400px] px-5 md:px-10 py-12">
        <div className="flex justify-between items-center mb-8 lg:hidden">
          <MobileFilterDrawer />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10">
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <ShopFilters />
            </div>
          </aside>

          <div>
            {filtered.length === 0 ? (
              <div className="py-20 text-center">
                <p className="font-display text-2xl text-charcoal mb-2">
                  No pieces match these filters
                </p>
                <p className="text-charcoal/55 text-sm">
                  Try clearing a filter or exploring a different collection.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-12">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <SiteFooter />
    </main>
  );
}
