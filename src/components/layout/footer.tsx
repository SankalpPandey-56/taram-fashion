import Link from "next/link";
import { ShieldCheck, RefreshCw, Truck, Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="taram-footer-root">
      <div className="taram-assurance-band">
        <div className="taram-shell taram-assurance-grid">
          <div className="taram-assurance-item">
            <ShieldCheck className="taram-assurance-icon" />
            <div>
              <p className="taram-assurance-title">Ten partner workshops</p>
              <p className="taram-assurance-text">
                Clothing, leather, horology, and fragrance sourced directly.
              </p>
            </div>
          </div>
          <div className="taram-assurance-item">
            <Truck className="taram-assurance-icon" />
            <div>
              <p className="taram-assurance-title">Free shipping over ₹1,999</p>
              <p className="taram-assurance-text">
                Insured delivery across India; ₹99 standard below ₹1,999.
              </p>
            </div>
          </div>
          <div className="taram-assurance-item">
            <RefreshCw className="taram-assurance-icon" />
            <div>
              <p className="taram-assurance-title">14-day size exchange</p>
              <p className="taram-assurance-text">
                Doorstep pickup on unused items with original tags.
              </p>
            </div>
          </div>
          <div className="taram-assurance-item">
            <Sparkles className="taram-assurance-icon" />
            <div>
              <p className="taram-assurance-title">Reusable garment sleeves</p>
              <p className="taram-assurance-text">
                Packed in unbleached cotton bags and recycled board.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="taram-footer">
        <div className="taram-shell taram-footer-grid">
          <div className="taram-footer-brand">
            <div className="taram-brand-link">
              <span className="taram-brand-mark" aria-hidden="true" />
              <span className="taram-wordmark taram-wordmark--inverse">TARAM</span>
            </div>
            <p className="taram-footer-desc">
              Contemporary Indian clothing, footwear, leather goods, watches, and
              botanical extraits from ten partner houses.
            </p>
            <div className="taram-footer-contact">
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

        <div className="taram-footer-bottom">
          <div className="taram-shell taram-footer-bottom-inner">
            <p>
              &copy; {new Date().getFullYear()} TARAM Retail Pvt. Ltd. Frontend
              e-commerce demonstration — no real payments are processed.
            </p>
            <div className="taram-payment-list">
              {["UPI", "RuPay", "VISA", "Mastercard", "NetBanking", "COD"].map((m) => (
                <span key={m} className="taram-payment-chip">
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
