"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { PRODUCTS, BRAND_HOUSES } from "@/data/products";
import { COUPONS } from "@/data/coupons";
import { ProductCard } from "@/components/product/product-card";
import { RevealFade } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { useStore } from "@/context/store-context";
import { cn, formatINR } from "@/lib/utils";

const COLLECTION_CASES = [
  {
    id: "linen",
    title: "Sunlit linen tailoring",
    summary:
      "Shirts, field jackets, and tie-waist dresses woven in breathable European flax and long-staple cotton across Jaipur and Karur.",
    meta: "8 pieces · ₹2,199 to ₹8,999",
    cta: "Shop linen edit",
    href: "/shop?q=linen",
    image:
      "https://images.unsplash.com/photo-1789110853872-f416085557fa?auto=format&fit=crop&w=1000&q=85",
    alt: "Terracotta tie-waist linen midi dress by Taram Atelier",
  },
  {
    id: "handloom",
    title: "Chanderi and Bagru drapes",
    summary:
      "Handwoven silk-cotton sarees and festive kurta sets finished with antique zari borders and breathable cotton linings.",
    meta: "5 pieces · ₹3,899 to ₹10,999",
    cta: "Shop Noor Craft",
    href: "/shop?brand=Noor+Craft",
    image: "/images/campaigns/indigo-craft.jpg",
    alt: "Deep indigo handwoven silk-cotton saree-gown and Nehru bandhgala",
  },
  {
    id: "objects",
    title: "Leather, steel, and vetiver",
    summary:
      "Blake-stitched calfskin footwear, structured work totes, sapphire-crystal watches, and small-batch extraits from Kannauj.",
    meta: "17 pieces · ₹2,499 to ₹16,499",
    cta: "Shop accessories",
    href: "/shop?category=bags",
    image: "/images/campaigns/accessories-edit.jpg",
    alt: "Cognac leather tote, suede loafers, brushed-steel wristwatch, sunglasses, and perfume",
  },
];

const DEPARTMENT_TABS = [
  { id: "featured", label: "Featured" },
  { id: "men", label: "Men" },
  { id: "women", label: "Women" },
  { id: "footwear", label: "Footwear" },
  { id: "objects", label: "Watches & bags" },
  { id: "beauty", label: "Beauty" },
];

export function CollectionRows() {
  return (
    <section aria-labelledby="collections-heading" className="taram-shell taram-band">
      <div className="taram-section-head">
        <h2 id="collections-heading" className="taram-section-h2">
          Three seasonal collections
        </h2>
        <p className="taram-lead">
          Every piece is grouped by material rather than trend, so garments and
          accessories pair cleanly across wardrobes.
        </p>
      </div>

      <div className="taram-cases">
        {COLLECTION_CASES.map((item, idx) => (
          <RevealFade key={item.id}>
            <article
              className={cn("taram-case-row", idx % 2 === 1 && "taram-case-row--reverse")}
            >
              <Link href={item.href} className="taram-case-media">
                <div className="taram-case-media-frame">
                  <img src={item.image} alt={item.alt} loading="lazy" />
                </div>
              </Link>

              <div className="taram-case-body">
                <h3 className="taram-case-title">{item.title}</h3>
                <p className="taram-case-summary">{item.summary}</p>
                <p className="taram-case-meta">{item.meta}</p>
                <div className="pt-2">
                  <Link href={item.href}>
                    <Button variant="outline" size="md">
                      {item.cta}
                    </Button>
                  </Link>
                </div>
              </div>
            </article>
          </RevealFade>
        ))}
      </div>
    </section>
  );
}

export function DepartmentShowcase() {
  const [activeTab, setActiveTab] = useState("featured");

  const items = PRODUCTS.filter((p) => {
    if (activeTab === "featured") return p.isBestseller;
    if (activeTab === "men") return p.category === "men";
    if (activeTab === "women") return p.category === "women";
    if (activeTab === "footwear") return p.category === "footwear";
    if (activeTab === "objects") return p.category === "watches" || p.category === "bags";
    return p.category === "beauty";
  }).slice(0, 4);

  return (
    <section
      aria-labelledby="department-showcase-heading"
      className="taram-shell taram-band"
    >
      <div className="taram-dept-head">
        <div>
          <h2 id="department-showcase-heading" className="taram-section-h2">
            Explore pieces by department
          </h2>
          <p className="taram-lead">
            Switch departments to preview pricing, sizes, and member savings.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter showcase by department"
          className="taram-dept-tabs"
        >
          {DEPARTMENT_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={cn("taram-tab-btn", active && "taram-tab-btn--active")}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="taram-product-grid">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <Link href="/shop">
          <Button variant="outline" size="lg">
            Browse all 42 pieces
          </Button>
        </Link>
      </div>
    </section>
  );
}

export function HouseDirectory() {
  const [selectedId, setSelectedId] = useState(BRAND_HOUSES[0].id);
  const selected =
    BRAND_HOUSES.find((b) => b.id === selectedId) ?? BRAND_HOUSES[0];

  return (
    <section
      aria-labelledby="houses-heading"
      className="taram-band taram-band--surface"
    >
      <div className="taram-shell">
        <div className="taram-section-head">
          <h2 id="houses-heading" className="taram-section-h2">
            Eight houses in the directory
          </h2>
          <p className="taram-lead">
            Each workshop focuses on one craft—from Banarasi handlooms to
            sapphire-glass chronographs—so quality stays consistent across categories.
          </p>
        </div>

        <div className="taram-directory-grid">
          <Link
            href={`/shop?brand=${encodeURIComponent(selected.name)}`}
            className="taram-directory-preview group"
          >
            <div className="aspect-[4/5] relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={selected.id}
                  src={selected.image}
                  alt={selected.name}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </AnimatePresence>
            </div>
            <div className="p-5 bg-canvas border-t border-border">
              <p className="text-lg font-medium text-ink">{selected.name}</p>
              <p className="text-sm text-ink-secondary mt-1">{selected.tagline}</p>
            </div>
          </Link>

          <div className="taram-directory-list">
            {BRAND_HOUSES.map((house) => {
              const active = house.id === selected.id;
              const count = PRODUCTS.filter((p) => p.brand === house.name).length;
              return (
                <Link
                  key={house.id}
                  href={`/shop?brand=${encodeURIComponent(house.name)}`}
                  onMouseEnter={() => setSelectedId(house.id)}
                  onFocus={() => setSelectedId(house.id)}
                  className={cn(
                    "taram-directory-row",
                    active && "taram-directory-row--active"
                  )}
                >
                  <div>
                    <span
                      className={cn(
                        "text-xl font-medium transition-colors",
                        active ? "text-terracotta" : "text-ink"
                      )}
                    >
                      {house.name}
                    </span>
                    <p className="text-sm text-ink-secondary mt-0.5">
                      {house.specialty}
                    </p>
                  </div>
                  <span className="text-sm text-ink-muted tabular-price shrink-0">
                    {count} {count === 1 ? "piece" : "pieces"}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function TermsAndDispatch() {
  const { pushToast } = useStore();
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleCopy = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedCode(code);
    pushToast(`Code ${code} copied`, "Apply it in your shopping bag.", "success");
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email address, such as name@example.com.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <section aria-labelledby="terms-heading" className="taram-shell taram-band">
      <div className="taram-section-head">
        <h2 id="terms-heading" className="taram-section-h2">
          Shipping, codes, and seasonal notes
        </h2>
        <p className="taram-lead">
          Clear terms beside every order, with demo checkout saved locally in your
          browser.
        </p>
      </div>

      <div className="taram-terms-grid">
        <div className="taram-surface-card space-y-6">
          <h3 className="text-lg font-medium text-ink">Order and delivery terms</h3>
          <dl className="space-y-3">
            {[
              { label: "Standard shipping", value: "Free over ₹1,999 (₹99 below)" },
              { label: "Priority air express", value: "₹149 across Indian metros" },
              { label: "Returns and size exchange", value: "14 days with original tags" },
              { label: "Checkout status", value: "Frontend demo — no real charge" },
            ].map((row) => (
              <div key={row.label} className="taram-receipt-row">
                <dt className="text-ink-secondary">{row.label}</dt>
                <dd className="font-medium text-ink tabular-price">{row.value}</dd>
              </div>
            ))}
          </dl>

          <div className="pt-2 space-y-3">
            <p className="text-sm font-medium text-ink">Active bag codes</p>
            <div className="divide-y divide-border border border-border rounded-xl overflow-hidden bg-canvas/60">
              {COUPONS.slice(0, 3).map((coupon) => {
                const isCopied = copiedCode === coupon.code;
                return (
                  <div
                    key={coupon.code}
                    className="px-4 py-3 flex items-center justify-between gap-3 text-sm"
                  >
                    <div className="min-w-0">
                      <span className="font-semibold text-ink mr-2">
                        {coupon.code}
                      </span>
                      <span className="text-[13px] text-ink-muted tabular-price">
                        Min. {formatINR(coupon.minSpend)} · {coupon.title}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(coupon.code)}
                      className="taram-tool-btn shrink-0"
                    >
                      {isCopied ? (
                        <>
                          <Check className="size-3.5 text-sage" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy className="size-3.5" /> Copy
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="taram-surface-card space-y-5">
          <h3 className="text-lg font-medium text-ink">Seasonal dispatch</h3>
          <p className="taram-lead mt-0">
            One note per month when small-batch Chanderi weaves or footwear runs open.
            Subscribing reveals the ₹250 welcome code for orders over ₹1,199.
          </p>

          {submitted ? (
            <div className="rounded-xl p-5 bg-sage-soft border border-sage/30 space-y-1">
              <p className="text-sm font-semibold text-sage">
                Email saved for seasonal previews.
              </p>
              <p className="text-sm text-ink-secondary">
                Enter <strong className="text-ink">WELCOME250</strong> in your bag for
                ₹250 off orders of ₹1,199 or more.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-3 pt-1">
              <label
                htmlFor="dispatch-email"
                className="block text-sm font-medium text-ink"
              >
                Email address
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  id="dispatch-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  aria-invalid={Boolean(error)}
                  className="taram-input flex-1"
                />
                <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
                  Join dispatch
                </Button>
              </div>
              {error && (
                <p role="alert" className="text-[13px] text-crimson">
                  {error}
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
