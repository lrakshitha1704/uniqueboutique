import Link from "next/link";
import { Plus, Pencil, Star, TrendingUp } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { getAllProducts } from "@/lib/data";
import { formatINR } from "@/lib/utils";

export default async function AdminProductsPage() {
  const products = await getAllProducts();

  return (
    <div>
      <AdminPageHeader
        title="Products"
        description={`${products.length} listings in the catalogue`}
        actions={
          <Link
            href="/admin/products/new"
            className="flex items-center gap-2 bg-gold text-forest-deep px-5 py-2.5 rounded-md text-[13px] tracking-wide uppercase font-medium hover:bg-gold-soft transition-colors"
          >
            <Plus size={16} /> Create Product
          </Link>
        }
      />

      <div className="p-8">
        <div className="bg-white rounded-lg border border-charcoal/10 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-charcoal/10 bg-ivory-dim/50 text-left">
                <th className="px-5 py-3 font-medium text-charcoal/55 text-xs tracking-wide uppercase">Product</th>
                <th className="px-5 py-3 font-medium text-charcoal/55 text-xs tracking-wide uppercase">Collection</th>
                <th className="px-5 py-3 font-medium text-charcoal/55 text-xs tracking-wide uppercase">Fabric</th>
                <th className="px-5 py-3 font-medium text-charcoal/55 text-xs tracking-wide uppercase">Price</th>
                <th className="px-5 py-3 font-medium text-charcoal/55 text-xs tracking-wide uppercase">Stock</th>
                <th className="px-5 py-3 font-medium text-charcoal/55 text-xs tracking-wide uppercase">Status</th>
                <th className="px-5 py-3 font-medium text-charcoal/55 text-xs tracking-wide uppercase">Flags</th>
                <th className="px-5 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-b border-charcoal/5 last:border-0 hover:bg-ivory-dim/30 transition-colors">
                  <td className="px-5 py-3.5">
                    <p className="text-charcoal font-medium">{p.name}</p>
                    <p className="text-charcoal/40 text-xs">{p.sku}</p>
                  </td>
                  <td className="px-5 py-3.5 text-charcoal/70">{p.collection}</td>
                  <td className="px-5 py-3.5 text-charcoal/70">{p.fabric}</td>
                  <td className="px-5 py-3.5 text-charcoal">
                    {formatINR(p.discountedPrice ?? p.retailPrice)}
                  </td>
                  <td className="px-5 py-3.5 text-charcoal/70">{p.stockCount}</td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`text-xs px-2.5 py-1 rounded-full ${
                        p.status === "Available"
                          ? "bg-forest/10 text-forest"
                          : p.status === "Pre-order"
                          ? "bg-gold/15 text-gold-dim"
                          : "bg-red-50 text-red-500"
                      }`}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2 text-charcoal/40">
                      {p.featuredOnHomepage && <Star size={14} className="text-gold-dim" />}
                      {p.trending && <TrendingUp size={14} className="text-forest" />}
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button className="text-charcoal/40 hover:text-forest transition-colors">
                      <Pencil size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
