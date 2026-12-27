import Link from "next/link";
import { ShieldCheck, RefreshCw, Truck, Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto">
      <div className="taram-assurance-band">
        <div className="taram-shell taram-assurance-grid">
          <div className="flex items-start gap-3">
            <ShieldCheck className="size-5 text-terracotta shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-ink">Ten partner workshops</p>
              <p className="text-[13px] text-ink-muted mt-0.5">
                Clothing, leather, horology, and fragrance sourced directly.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Truck className="size-5 text-terracotta shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-ink">Free shipping over ₹1,999</p>
              <p className="text-[13px] text-ink-muted mt-0.5">
                Insured delivery across India; ₹99 standard below ₹1,999.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <RefreshCw className="size-5 text-terracotta shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-ink">14-day size exchange</p>
              <p className="text-[13px] text-ink-muted mt-0.5">
                Doorstep pickup on unused items with original tags.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Sparkles className="size-5 text-terracotta shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-ink">Reusable garment sleeves</p>
              <p className="text-[13px] text-ink-muted mt-0.5">
                Packed in unbleached cotton bags and recycled board.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="taram-footer">
        <div className="taram-shell taram-footer-grid">
          <div className="space-y-4">
            <div className="taram-brand-link">
              <span className="taram-brand-mark" aria-hidden="true" />
              <span className="taram-wordmark text-surface">TARAM</span>
            </div>
            <p className="text-sm text-surface/80 leading-relaxed max-w-sm">
              Contemporary Indian clothing, footwear, leather goods, watches, and
              botanical extraits from ten partner houses.
            </p>
            <div className="pt-1 text-[13px] text-surface/70 space-y-1">
              <p>Kala Ghoda, Fort, Mumbai 400001</p>
              <p>concierge@taram.in · Monday to Saturday, 9 AM to 8 PM IST</p>
            </div>
          </div>

          <div>
            <h3 className="taram-footer-heading">Departments</h3>
            <ul className="taram-footer-links">
              <li><Link href="/shop?category=men">Men</Link></li>
              <li><Link href="/shop?category=women">Women</Link></li>
              <li><Link href="/shop?category=kids">Kids</Link></li>
              <li><Link href="/shop?category=footwear">Footwear</Link></li>
              <li><Link href="/shop?category=watches">Watches</Link></li>
              <li><Link href="/shop?category=bags">Bags</Link></li>
              <li><Link href="/shop?category=beauty">Beauty</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="taram-footer-heading">Houses</h3>
            <ul className="taram-footer-links">
              <li><Link href="/shop?brand=Taram+Atelier">Taram Atelier</Link></li>
              <li><Link href="/shop?brand=Noor+Craft">Noor Craft</Link></li>
              <li><Link href="/shop?brand=Kora+Studio">Kora Studio</Link></li>
              <li><Link href="/shop?brand=Deccan+Loom">Deccan Loom</Link></li>
              <li><Link href="/shop?brand=Solis+Footwear">Solis Footwear</Link></li>
              <li><Link href="/shop?brand=Sura+Leather">Sura Leather</Link></li>
              <li><Link href="/shop?brand=Raga+Horology">Raga Horology</Link></li>
              <li><Link href="/shop?brand=Mitti+Apothecary">Mitti Apothecary</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="taram-footer-heading">Shopping</h3>
            <ul className="taram-footer-links">
              <li><Link href="/bag">Shopping bag</Link></li>
              <li><Link href="/wishlist">Saved wishlist</Link></li>
              <li><Link href="/shop?tag=new">New arrivals</Link></li>
              <li><Link href="/shop?tag=bestseller">Bestsellers</Link></li>
              <li><Link href="/checkout">Demo checkout</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-surface/15">
          <div className="taram-shell py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-surface/70">
            <p>
              &copy; {new Date().getFullYear()} TARAM Retail Pvt. Ltd. Frontend
              e-commerce demonstration — no real payments are processed.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {["UPI", "RuPay", "VISA", "Mastercard", "NetBanking", "COD"].map((m) => (
                <span
                  key={m}
                  className="px-2.5 py-1 rounded-md border border-surface/20 text-xs font-medium text-surface/85"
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
