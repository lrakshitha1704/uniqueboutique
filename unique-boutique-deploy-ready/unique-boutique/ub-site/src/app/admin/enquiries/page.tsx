import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { getAllEnquiries } from "@/lib/data";

export default async function AdminEnquiriesPage() {
  const enquiries = await getAllEnquiries();

  return (
    <div>
      <AdminPageHeader title="Enquiries" description={`${enquiries.length} customer enquiries`} />

      <div className="p-8 space-y-4">
        {enquiries.map((e) => (
          <div key={e.id} className="bg-white rounded-lg border border-charcoal/10 p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-charcoal font-medium">{e.customerName}</p>
                <p className="text-charcoal/45 text-xs mt-0.5">{e.email} &middot; {e.phone}</p>
              </div>
              <span
                className={`text-xs px-2.5 py-1 rounded-full shrink-0 ${
                  e.status === "New"
                    ? "bg-gold/15 text-gold-dim"
                    : e.status === "Responded"
                    ? "bg-forest/10 text-forest"
                    : "bg-charcoal/10 text-charcoal/50"
                }`}
              >
                {e.status}
              </span>
            </div>
            {e.productName && (
              <p className="text-xs text-charcoal/50 mt-3">
                Regarding: <span className="text-charcoal">{e.productName}</span>
              </p>
            )}
            <p className="text-sm text-charcoal/70 mt-2 leading-relaxed">{e.message}</p>
            <p className="text-[11px] text-charcoal/35 mt-3">
              {new Date(e.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
