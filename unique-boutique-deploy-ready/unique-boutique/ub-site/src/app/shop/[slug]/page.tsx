import { notFound } from "next/navigation";
import Link from "next/link";
import { Check, Truck, ShieldCheck, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/storefront/SiteHeader";
import { SiteFooter } from "@/components/storefront/SiteFooter";
import { ProductGallery } from "@/components/storefront/ProductGallery";
import { ProductConfigurator } from "@/components/storefront/ProductConfigurator";
import { ProductCard } from "@/components/storefront/ProductCard";
import { getAllProducts, getProductBySlug } from "@/lib/data";
import { formatINR } from "@/lib/utils";

export async function generateStaticParams() {
  const products = await getAllProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const product = await getProductBySlug(params.slug);
  if (!product) return {};
  return {
    title: product.seoTitle,
    description: product.metaDescription,
  };
}

export default async function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = await getProductBySlug(params.slug);
  if (!product) notFound();

  const allProducts = await getAllProducts();
  const related = allProducts
    .filter((p) => p.id !== product.id && p.collection === product.collection)
    .slice(0, 4);

  const hasDiscount =
    typeof product.discountedPrice === "number" && product.discountedPrice < product.retailPrice;

  return (
    <main className="bg-ivory min-h-screen">
      <SiteHeader />

      <div className="mx-auto max-w-[1400px] px-5 md:px-10 py-4">
        <nav className="text-xs text-charcoal/50 flex items-center gap-2">
          <Link href="/" className="hover:text-charcoal">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-charcoal">Shop</Link>
          <span>/</span>
          <span className="text-charcoal/70">{product.name}</span>
        </nav>
      </div>

      <div className="mx-auto max-w-[1400px] px-5 md:px-10 py-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Left: Gallery */}
        <div>
          <ProductGallery product={product} />
        </div>

        {/* Right: Details */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            {product.trending && (
              <span className="bg-gold text-forest-deep text-[10px] tracking-wide-xl uppercase px-2.5 py-1 font-medium">
                Trending
              </span>
            )}
            {product.status === "Pre-order" && (
              <span className="bg-charcoal/10 text-charcoal text-[10px] tracking-wide-xl uppercase px-2.5 py-1 font-medium">
                Pre-order
              </span>
            )}
          </div>

          <p className="text-[11px] tracking-wide-xl uppercase text-gold-dim mb-2">
            {product.collection} &middot; {product.fabric}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl text-charcoal leading-tight">
            {product.name}
          </h1>

          <div className="flex items-baseline gap-3 mt-4">
            {hasDiscount ? (
              <>
                <span className="font-display text-2xl text-charcoal">
                  {formatINR(product.discountedPrice!)}
                </span>
                <span className="text-charcoal/40 line-through text-base">
                  {formatINR(product.retailPrice)}
                </span>
              </>
            ) : (
              <span className="font-display text-2xl text-charcoal">
                {formatINR(product.retailPrice)}
              </span>
            )}
            {product.priceMode === "Custom Tailoring Charges Apply" && (
              <span className="text-xs text-charcoal/50">+ custom tailoring charges apply</span>
            )}
          </div>

          <p className="text-charcoal/65 text-sm leading-relaxed mt-6 max-w-[58ch]">
            {product.description}
          </p>

          {/* Ideal Occasions */}
          <div className="mt-8">
            <h3 className="text-[11px] tracking-wide-xl uppercase text-charcoal mb-3">
              Ideal Occasions
            </h3>
            <ul className="grid grid-cols-2 gap-2.5">
              {product.occasions.map((occ) => (
                <li key={occ} className="flex items-center gap-2 text-sm text-charcoal/75">
                  <Sparkles size={13} className="text-gold-dim shrink-0" />
                  {occ}
                </li>
              ))}
            </ul>
          </div>

          {/* Fabric details */}
          <div className="mt-8 grid grid-cols-2 gap-4 text-sm border-y border-charcoal/10 py-6">
            <div>
              <p className="text-charcoal/45 text-xs mb-1">Length</p>
              <p className="text-charcoal">{product.length}</p>
            </div>
            <div>
              <p className="text-charcoal/45 text-xs mb-1">Blouse Piece</p>
              <p className="text-charcoal">{product.blousePiece}</p>
            </div>
            <div>
              <p className="text-charcoal/45 text-xs mb-1">Work / Embellishment</p>
              <p className="text-charcoal">{product.workType}</p>
            </div>
            <div>
              <p className="text-charcoal/45 text-xs mb-1">Care Instructions</p>
              <p className="text-charcoal">{product.careInstructions}</p>
            </div>
          </div>

          {/* Configurator + Add to cart */}
          <div className="mt-8">
            <ProductConfigurator product={product} />
          </div>

          {/* Trust strip */}
          <div className="mt-8 flex flex-col gap-3 text-xs text-charcoal/55">
            <div className="flex items-center gap-2.5">
              <Truck size={15} className="text-gold-dim" /> Ships in 5–7 business days, tracked delivery
            </div>
            <div className="flex items-center gap-2.5">
              <ShieldCheck size={15} className="text-gold-dim" /> Authenticity guaranteed, handloom certified
            </div>
            <div className="flex items-center gap-2.5">
              <Check size={15} className="text-gold-dim" /> {product.stockCount} in stock, ready to dispatch
            </div>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="bg-ivory-dim py-16 md:py-20 mt-12">
          <div className="mx-auto max-w-[1400px] px-5 md:px-10">
            <h2 className="font-display text-2xl sm:text-3xl text-charcoal mb-10">
              More from {product.collection}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <SiteFooter />
    </main>
  );
}
