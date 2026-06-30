import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { Logo } from "./Logo";

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <path d="M14 9h2.5V6H14c-1.93 0-3.5 1.57-3.5 3.5V12H8v3h2.5v6h3v-6H16l1-3h-3.5v-2.5c0-.55.45-1 1-1Z" />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-forest-deep text-ivory/80 border-t border-gold/15">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <Logo />
            <p className="mt-5 text-sm leading-relaxed text-ivory/60 max-w-[26ch]">
              Handwoven sarees and heirloom textiles, curated for the
              moments that deserve them.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" aria-label="Instagram" className="hover:text-gold transition-colors"><InstagramIcon className="w-[18px] h-[18px]" /></a>
              <a href="#" aria-label="Facebook" className="hover:text-gold transition-colors"><FacebookIcon className="w-[18px] h-[18px]" /></a>
            </div>
          </div>

          <div>
            <h4 className="text-gold-soft text-[12px] tracking-wide-xl uppercase mb-5">Shop</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/shop" className="hover:text-gold transition-colors">All Sarees</Link></li>
              <li><Link href="/shop?occasion=Wedding" className="hover:text-gold transition-colors">Bridal Edit</Link></li>
              <li><Link href="/shop?trending=true" className="hover:text-gold transition-colors">Trending</Link></li>
              <li><Link href="/shop" className="hover:text-gold transition-colors">New Arrivals</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gold-soft text-[12px] tracking-wide-xl uppercase mb-5">The House</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-gold transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Fabric Care</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Custom Stitching</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Shipping &amp; Returns</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gold-soft text-[12px] tracking-wide-xl uppercase mb-5">Visit / Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5"><MapPin size={16} className="mt-0.5 shrink-0 text-gold-dim" /> Chennai, Tamil Nadu</li>
              <li className="flex items-center gap-2.5"><Phone size={16} className="shrink-0 text-gold-dim" /> +91 98765 43210</li>
              <li className="flex items-center gap-2.5"><Mail size={16} className="shrink-0 text-gold-dim" /> hello@uniqueboutique.in</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-ivory/10 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-ivory/45">
          <p>&copy; {new Date().getFullYear()} Unique Boutique. All rights reserved.</p>
          <p>Crafted with care, woven with heritage.</p>
        </div>
      </div>
    </footer>
  );
}
