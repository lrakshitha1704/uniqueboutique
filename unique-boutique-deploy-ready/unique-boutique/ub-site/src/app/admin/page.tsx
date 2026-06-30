import Link from "next/link";
import { Plus, ShoppingBag, MessageSquare, TrendingUp, IndianRupee } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { getAllProducts, getAllEnquiries } from "@/lib/data";
import { formatINR } from "@/lib/utils";

export default async function AdminDashboardPage() {
  const products = await getAllProducts();
  const enquiries = await getAllEnquiries();

  const totalStockValue = products.reduce(
    (sum, p) => sum + (p.discountedPrice ?? p.retailPrice) * p.stockCount,
    0
  );
  const newEnquiries = enquiries.filter((e) => e.status === "New").length;
  const trendingCount = products.filter((p) => p.trending).length;

  const stats = [
    { label: "Total Products", value: products.length, icon: ShoppingBag },
    { label: "New Enquiries", value: newEnquiries, icon: MessageSquare },
    { label: "Trending Items", value: trendingCount, icon: TrendingUp },
    { label: "Stock Value", value: formatINR(totalStockValue), icon: IndianRupee },
  ];

  return (
    <div>
      <AdminPageHeader
        title="Dashboard"
        description="A quick look at the boutique's catalogue and activity."
        actions={
          <Link
            href="/admin/products/new"
            className="flex items-center gap-2 bg-gold text-forest-deep px-5 py-2.5 rounded-md text-[13px] tracking-wide uppercase font-medium hover:bg-gold-soft transition-colors"
          >
            <Plus size={16} /> Create Product
          </Link>
        }
      />

      <div className="p-8 space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map(({ label, value, icon: Icon }) => (
            <div key={label} className="bg-white rounded-lg border border-charcoal/10 p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs tracking-wide uppercase text-charcoal/45">{label}</p>
                <Icon size={16} className="text-gold-dim" />
              </div>
              <p className="font-display text-2xl text-charcoal">{value}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-lg border border-charcoal/10 p-6">
          <h3 className="font-display text-lg text-charcoal mb-4">Recent Enquiries</h3>
          <div className="space-y-3">
            {enquiries.slice(0, 4).map((e) => (
              <div key={e.id} className="flex items-center justify-between py-2.5 border-b border-charcoal/5 last:border-0">
                <div>
                  <p className="text-sm text-charcoal">{e.customerName}</p>
                  <p className="text-xs text-charcoal/45">{e.productName ?? "General enquiry"}</p>
                </div>
                <span
                  className={`text-xs px-2.5 py-1 rounded-full ${
                    e.status === "New" ? "bg-gold/15 text-gold-dim" : "bg-forest/10 text-forest"
                  }`}
                >
                  {e.status}
                </span>
              </div>
            ))}
          </div>
          <Link
            href="/admin/enquiries"
            className="inline-block mt-4 text-xs tracking-wide uppercase text-forest hover:text-gold-dim transition-colors"
          >
            View all enquiries →
          </Link>
        </div>
      </div>
    </div>
  );
}
