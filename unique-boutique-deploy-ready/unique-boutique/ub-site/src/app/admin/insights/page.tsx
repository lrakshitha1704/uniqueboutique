import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { getAllProducts } from "@/lib/data";

export default async function AdminInsightsPage() {
  const products = await getAllProducts();

  const byCollection = products.reduce<Record<string, number>>((acc, p) => {
    acc[p.collection] = (acc[p.collection] ?? 0) + 1;
    return acc;
  }, {});

  const byFabric = products.reduce<Record<string, number>>((acc, p) => {
    acc[p.fabric] = (acc[p.fabric] ?? 0) + 1;
    return acc;
  }, {});

  const maxCollection = Math.max(...Object.values(byCollection), 1);
  const maxFabric = Math.max(...Object.values(byFabric), 1);

  return (
    <div>
      <AdminPageHeader title="Insights" description="Catalogue composition at a glance" />

      <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg border border-charcoal/10 p-6">
          <h3 className="font-display text-lg text-charcoal mb-5">By Collection</h3>
          <div className="space-y-4">
            {Object.entries(byCollection).map(([name, count]) => (
              <div key={name}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-charcoal/70">{name}</span>
                  <span className="text-charcoal/45">{count}</span>
                </div>
                <div className="h-2 bg-ivory-dim rounded-full overflow-hidden">
                  <div
                    className="h-full bg-forest rounded-full"
                    style={{ width: `${(count / maxCollection) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg border border-charcoal/10 p-6">
          <h3 className="font-display text-lg text-charcoal mb-5">By Fabric</h3>
          <div className="space-y-4">
            {Object.entries(byFabric).map(([name, count]) => (
              <div key={name}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-charcoal/70">{name}</span>
                  <span className="text-charcoal/45">{count}</span>
                </div>
                <div className="h-2 bg-ivory-dim rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gold rounded-full"
                    style={{ width: `${(count / maxFabric) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
