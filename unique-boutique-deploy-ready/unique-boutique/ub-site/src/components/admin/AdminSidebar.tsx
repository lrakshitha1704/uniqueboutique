"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, ShoppingBag, MessageSquare, BarChart3, LogOut } from "lucide-react";
import Image from "next/image";

const NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/products", label: "Products", icon: ShoppingBag },
  { href: "/admin/enquiries", label: "Enquiries", icon: MessageSquare },
  { href: "/admin/insights", label: "Insights", icon: BarChart3 },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-60 shrink-0 bg-forest-deep min-h-screen flex flex-col fixed left-0 top-0 bottom-0 z-30">
      <div className="px-6 py-6 flex items-center gap-3 border-b border-ivory/10">
        <Image
          src="/images/logo-mark.png"
          alt="Unique Boutique"
          width={32}
          height={32}
          className="w-8 h-8 object-contain"
        />
        <div className="leading-tight">
          <p className="text-ivory text-sm font-medium">Unique Boutique</p>
          <p className="text-gold-soft text-[10px] tracking-wide uppercase">Admin Panel</p>
        </div>
      </div>

      <nav className="flex-1 px-3 py-5 space-y-1">
        {NAV.map(({ href, label, icon: Icon, exact }) => {
          const active = exact ? pathname === href : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-md text-sm transition-colors ${
                active
                  ? "bg-gold/15 text-gold-soft"
                  : "text-ivory/60 hover:bg-ivory/5 hover:text-ivory"
              }`}
            >
              <Icon size={17} />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="px-3 py-5 border-t border-ivory/10">
        <div className="flex items-center gap-3 px-3.5 py-2 mb-2">
          <div className="w-8 h-8 rounded-full bg-gold/20 text-gold-soft flex items-center justify-center text-xs font-medium">
            UB
          </div>
          <div className="leading-tight">
            <p className="text-ivory text-xs">Boutique Owner</p>
            <p className="text-ivory/40 text-[11px]">admin@uniqueboutique.in</p>
          </div>
        </div>
        <button className="flex items-center gap-3 px-3.5 py-2.5 rounded-md text-sm text-ivory/50 hover:bg-ivory/5 hover:text-ivory transition-colors w-full">
          <LogOut size={16} /> Sign Out
        </button>
      </div>
    </aside>
  );
}
