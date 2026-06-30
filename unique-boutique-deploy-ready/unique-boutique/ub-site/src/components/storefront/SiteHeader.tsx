"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Search, Heart, ShoppingBag } from "lucide-react";
import { Logo } from "./Logo";

const NAV_LINKS = [
  { href: "/shop", label: "Shop All" },
  { href: "/shop?collection=Vana Mahal", label: "Vana Mahal" },
  { href: "/shop?collection=Moonlit Reverie", label: "Moonlit Reverie" },
  { href: "/shop?collection=Garden Letters", label: "Garden Letters" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-forest-deep/95 backdrop-blur supports-[backdrop-filter]:bg-forest-deep/90 border-b border-gold/15">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex items-center justify-between h-20">
          <button
            className="md:hidden text-ivory"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>

          <Logo />

          <nav className="hidden md:flex items-center gap-9">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[13px] tracking-wide-xl uppercase text-ivory/85 hover:text-gold transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-5 text-ivory">
            <button aria-label="Search" className="hover:text-gold transition-colors">
              <Search size={19} />
            </button>
            <button aria-label="Wishlist" className="hidden sm:block hover:text-gold transition-colors">
              <Heart size={19} />
            </button>
            <button aria-label="Cart" className="hover:text-gold transition-colors relative">
              <ShoppingBag size={19} />
              <span className="absolute -top-2 -right-2 bg-gold text-forest-deep text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-medium">
                0
              </span>
            </button>
          </div>
        </div>
      </div>

      {open && (
        <nav className="md:hidden border-t border-gold/15 bg-forest-deep px-5 py-5 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-sm tracking-wide uppercase text-ivory/90 hover:text-gold transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
