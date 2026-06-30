import { AdminSidebar } from "@/components/admin/AdminSidebar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-ivory-dim">
      <AdminSidebar />
      <div className="ml-60">{children}</div>
    </div>
  );
}
