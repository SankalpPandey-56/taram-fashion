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
    <section
      aria-labelledby="collections-heading"
      className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-20 sm:py-28 lg:py-36"
    >
      <div className="max-w-2xl space-y-4 mb-14 lg:mb-16">
        <h2
          id="collections-heading"
          className="font-editorial text-3xl sm:text-5xl font-normal text-ink leading-[1.08]"
        >
          Three seasonal collections
        </h2>
        <p className="text-base text-ink-secondary max-w-[56ch]">
          Every piece is grouped by material rather than trend, so garments and
          accessories pair cleanly across wardrobes.
        </p>
      </div>

      <div className="space-y-16 lg:space-y-24">
        {COLLECTION_CASES.map((item, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <RevealFade key={item.id}>
              <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <Link
                  href={item.href}
                  className={cn(
                    "group block lg:col-span-7 rounded-2xl overflow-hidden bg-studio border border-border",
                    reversed && "lg:order-2"
                  )}
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      className="size-full object-cover object-top transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
                    />
                  </div>
                </Link>

                <div
                  className={cn(
                    "lg:col-span-5 space-y-4",
                    reversed && "lg:order-1"
                  )}
                >
                  <h3 className="font-editorial text-3xl sm:text-4xl font-normal text-ink leading-[1.12]">
                    {item.title}
                  </h3>
                  <p className="text-base text-ink-secondary leading-[1.55] max-w-[44ch]">
                    {item.summary}
                  </p>
                  <p className="text-sm font-medium text-ink tabular-price pt-1">
                    {item.meta}
                  </p>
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
          );
        })}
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
      className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-20 sm:py-28 lg:py-36"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="space-y-3">
          <h2
            id="department-showcase-heading"
            className="font-editorial text-3xl sm:text-5xl font-normal text-ink leading-[1.08]"
          >
            Explore pieces by department
          </h2>
          <p className="text-base text-ink-secondary">
            Switch departments to preview pricing, sizes, and member savings.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter showcase by department"
          className="flex flex-wrap items-center gap-2"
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
                className={cn(
                  "min-h-[40px] px-4 rounded-xl text-sm font-medium border transition-colors",
                  active
                    ? "bg-ink text-surface border-ink"
                    : "bg-surface text-ink-secondary border-border hover:border-border-strong hover:text-ink"
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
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
      className="bg-surface border-y border-border py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl space-y-4 mb-12">
          <h2
            id="houses-heading"
            className="font-editorial text-3xl sm:text-5xl font-normal text-ink leading-[1.08]"
          >
            Eight houses in the directory
          </h2>
          <p className="text-base text-ink-secondary max-w-[56ch]">
            Each workshop focuses on one craft—from Banarasi handlooms to
            sapphire-glass chronographs—so quality stays consistent across categories.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Desktop Single Calm Preview Plate */}
          <div className="hidden lg:block lg:col-span-5 sticky top-24">
            <Link
              href={`/shop?brand=${encodeURIComponent(selected.name)}`}
              className="group block rounded-2xl overflow-hidden border border-border bg-studio"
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
          </div>

          {/* Typographic Index Rows */}
          <div className="lg:col-span-7 divide-y divide-border border-y border-border">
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
                    "py-5 px-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-colors rounded-lg",
                    active ? "bg-canvas" : "hover:bg-canvas/60"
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
    <section
      aria-labelledby="terms-heading"
      className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-2xl space-y-4 mb-12">
        <h2
          id="terms-heading"
          className="font-editorial text-3xl sm:text-5xl font-normal text-ink leading-[1.08]"
        >
          Shipping, codes, and seasonal notes
        </h2>
        <p className="text-base text-ink-secondary">
          Clear terms beside every order, with demo checkout saved locally in your
          browser.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Itemized Order Terms Receipt */}
        <div className="lg:col-span-6 rounded-2xl border border-border bg-surface p-6 sm:p-8 space-y-6">
          <h3 className="text-lg font-medium text-ink">Order and delivery terms</h3>
          <dl className="space-y-4 text-sm">
            {[
              { label: "Standard shipping", value: "Free over ₹1,999 (₹99 below)" },
              { label: "Priority air express", value: "₹149 across Indian metros" },
              { label: "Returns and size exchange", value: "14 days with original tags" },
              { label: "Checkout status", value: "Frontend demo — no real charge" },
            ].map((row) => (
              <div
                key={row.label}
                className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pb-3 border-b border-border last:border-0 last:pb-0"
              >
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
                      className="shrink-0 inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-lg border border-border bg-surface hover:border-ink text-[13px] font-medium text-ink transition-colors"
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

        {/* Right: Quiet Neutral Dispatch Card */}
        <div className="lg:col-span-6 rounded-2xl border border-border bg-surface p-6 sm:p-8 space-y-5">
          <h3 className="text-lg font-medium text-ink">Seasonal dispatch</h3>
          <p className="text-base text-ink-secondary leading-[1.55] max-w-[46ch]">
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
                  className="flex-1 h-12 rounded-xl px-4 bg-canvas border border-border text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-ink transition-colors"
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
