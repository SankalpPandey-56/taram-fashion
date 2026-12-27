import Link from "next/link";
import { ShieldCheck, RefreshCw, Truck, Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto">
      {/* Editorial Assurance Bar */}
      <div className="bg-studio border-t border-border">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 py-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-start gap-3.5">
            <ShieldCheck className="size-5 text-terracotta shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-ink">
                100% Handpicked Houses
              </p>
              <p className="text-xs text-ink-muted mt-1 leading-relaxed">
                Curated Indian and contemporary labels inspected for craft and fit.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <Truck className="size-5 text-terracotta shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-ink">
                Complimentary Shipping
              </p>
              <p className="text-xs text-ink-muted mt-1 leading-relaxed">
                Free insured delivery across India on orders of ₹1,999 and above.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <RefreshCw className="size-5 text-terracotta shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-ink">
                14-Day Easy Exchanges
              </p>
              <p className="text-xs text-ink-muted mt-1 leading-relaxed">
                Hassle-free doorstep pickup and instant size exchanges.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <Sparkles className="size-5 text-terracotta shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-ink">
                Atelier Packaging
              </p>
              <p className="text-xs text-ink-muted mt-1 leading-relaxed">
                Delivered in reusable unbleached cotton garment bags and recycled board.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Deep Indigo-Slate Footer */}
      <div className="bg-slate text-surface">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 py-14 lg:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="size-2.5 rotate-45 bg-terracotta" />
              <span className="font-editorial text-3xl font-semibold tracking-[0.26em] text-surface">
                TARAM
              </span>
            </div>
            <p className="text-sm text-surface/75 leading-relaxed max-w-sm">
              A contemporary Indian house of fashion and lifestyle — uniting architectural
              tailoring, heritage handlooms, handcrafted footwear, horology, and botanical
              rituals under one curated roof.
            </p>
            <div className="pt-2 text-xs text-surface/65 space-y-1">
              <p>Flagship Studio: Kala Ghoda, Fort, Mumbai 400001</p>
              <p>Concierge: concierge@taram.in &bull; Mon–Sat, 9 AM – 8 PM IST</p>
            </div>
          </div>

          {/* Shop Categories */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-surface/60 mb-4">
              Departments
            </h3>
            <ul className="space-y-2.5 text-[13px] text-surface/85">
              <li>
                <Link href="/shop?category=men" className="hover:text-surface transition-colors">
                  Men&apos;s Apparel
                </Link>
              </li>
              <li>
                <Link href="/shop?category=women" className="hover:text-surface transition-colors">
                  Women&apos;s Apparel
                </Link>
              </li>
              <li>
                <Link href="/shop?category=kids" className="hover:text-surface transition-colors">
                  Kids&apos; Edit
                </Link>
              </li>
              <li>
                <Link href="/shop?category=footwear" className="hover:text-surface transition-colors">
                  Footwear
                </Link>
              </li>
              <li>
                <Link href="/shop?category=watches" className="hover:text-surface transition-colors">
                  Watches
                </Link>
              </li>
              <li>
                <Link href="/shop?category=bags" className="hover:text-surface transition-colors">
                  Leather Bags
                </Link>
              </li>
              <li>
                <Link href="/shop?category=beauty" className="hover:text-surface transition-colors">
                  Beauty &amp; Lifestyle
                </Link>
              </li>
            </ul>
          </div>

          {/* Curated Houses */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-surface/60 mb-4">
              Curated Houses
            </h3>
            <ul className="space-y-2.5 text-[13px] text-surface/85">
              <li>
                <Link href="/shop?brand=Taram+Atelier" className="hover:text-surface transition-colors">
                  Taram Atelier
                </Link>
              </li>
              <li>
                <Link href="/shop?brand=Noor+Craft" className="hover:text-surface transition-colors">
                  Noor Craft
                </Link>
              </li>
              <li>
                <Link href="/shop?brand=Kora+Studio" className="hover:text-surface transition-colors">
                  Kora Studio
                </Link>
              </li>
              <li>
                <Link href="/shop?brand=Deccan+Loom" className="hover:text-surface transition-colors">
                  Deccan Loom
                </Link>
              </li>
              <li>
                <Link href="/shop?brand=Solis+Footwear" className="hover:text-surface transition-colors">
                  Solis Footwear
                </Link>
              </li>
              <li>
                <Link href="/shop?brand=Sura+Leather" className="hover:text-surface transition-colors">
                  Sura Leather
                </Link>
              </li>
              <li>
                <Link href="/shop?brand=Raga+Horology" className="hover:text-surface transition-colors">
                  Raga Horology
                </Link>
              </li>
              <li>
                <Link href="/shop?brand=Mitti+Apothecary" className="hover:text-surface transition-colors">
                  Mitti Apothecary
                </Link>
              </li>
            </ul>
          </div>

          {/* Client Care */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-surface/60 mb-4">
              Client Services
            </h3>
            <ul className="space-y-2.5 text-[13px] text-surface/85">
              <li>
                <Link href="/bag" className="hover:text-surface transition-colors">
                  Shopping Bag &amp; Coupons
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="hover:text-surface transition-colors">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link href="/shop?tag=new" className="hover:text-surface transition-colors">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link href="/shop?tag=bestseller" className="hover:text-surface transition-colors">
                  Bestselling Styles
                </Link>
              </li>
              <li>
                <Link href="/shop?tag=trending" className="hover:text-surface transition-colors">
                  Trending Edit
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="hover:text-surface transition-colors">
                  Express Checkout
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Payment & Legal Row */}
        <div className="border-t border-surface/15">
          <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-surface/65">
            <p>
              &copy; {new Date().getFullYear()} TARAM Retail Pvt. Ltd. All rights reserved. Frontend e-commerce demonstration — no real payments are processed.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {["UPI", "RuPay", "VISA", "Mastercard", "NetBanking", "COD"].map((m) => (
                <span
                  key={m}
                  className="px-2.5 py-1 border border-surface/20 text-[10px] font-semibold tracking-[0.1em] text-surface/80"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
