"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Heart,
  ShoppingBag,
  Star,
  Check,
  ChevronLeft,
  ChevronRight,
  Ruler,
  Truck,
  ShieldCheck,
  RefreshCw,
  Tag,
  Plus,
  Minus,
  ThumbsUp,
  X,
  MapPin,
  Copy,
} from "lucide-react";
import type { Product } from "@/types/store";
import { CATEGORY_LABELS } from "@/data/navigation";
import { useStore } from "@/context/store-context";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";
import { cn, formatINR, checkPincodeDelivery, type PincodeEstimate } from "@/lib/utils";

interface ProductDetailClientProps {
  product: Product;
  similarProducts: Product[];
}

const SIZE_CHART_IN = [
  { size: "XS", chest: "36", waist: "30", shoulder: "16.5", length: "27" },
  { size: "S", chest: "38", waist: "32", shoulder: "17.2", length: "28" },
  { size: "M", chest: "40", waist: "34", shoulder: "18.0", length: "29" },
  { size: "L", chest: "42", waist: "36", shoulder: "18.8", length: "30" },
  { size: "XL", chest: "44", waist: "38", shoulder: "19.5", length: "31" },
  { size: "XXL", chest: "46", waist: "40", shoulder: "20.2", length: "31.5" },
];

const SIZE_CHART_CM = [
  { size: "XS", chest: "91", waist: "76", shoulder: "42", length: "69" },
  { size: "S", chest: "97", waist: "81", shoulder: "44", length: "71" },
  { size: "M", chest: "102", waist: "86", shoulder: "46", length: "74" },
  { size: "L", chest: "107", waist: "91", shoulder: "48", length: "76" },
  { size: "XL", chest: "112", waist: "97", shoulder: "50", length: "79" },
  { size: "XXL", chest: "117", waist: "102", shoulder: "51", length: "80" },
];

export function ProductDetailClient({
  product,
  similarProducts,
}: ProductDetailClientProps) {
  const {
    addToBag,
    isWishlisted,
    toggleWishlist,
    recordRecentlyViewed,
    setMiniBagOpen,
    pushToast,
  } = useStore();

  const firstAvailSize =
    product.sizes.find((s) => !product.outOfStockSizes?.includes(s)) ??
    product.sizes[0];

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState(
    product.colors[0]?.name ?? "Default"
  );
  const [selectedSize, setSelectedSize] = useState(firstAvailSize);
  const [quantity, setQuantity] = useState(1);
  const [addedToBag, setAddedToBag] = useState(false);

  const [promiseTab, setPromiseTab] = useState<"returns" | "promise">("returns");
  const [detailTab, setDetailTab] = useState<"details" | "care" | "origin">("details");
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [sizeUnit, setSizeUnit] = useState<"in" | "cm">("in");

  const [pincode, setPincode] = useState("400001");
  const [pincodeResult, setPincodeResult] = useState<PincodeEstimate>(() =>
    checkPincodeDelivery("400001")
  );
  const [helpfulIds, setHelpfulIds] = useState<string[]>([]);
  const [copiedOffer, setCopiedOffer] = useState(false);

  useEffect(() => {
    recordRecentlyViewed(product.id);
  }, [product.id, recordRecentlyViewed]);

  useEffect(() => {
    setAddedToBag(false);
  }, [selectedSize, selectedColor]);

  const wishlisted = isWishlisted(product.id);
  const effectiveOfferPrice =
    product.price >= 2499
      ? product.price - Math.min(Math.round(product.price * 0.2), 1200)
      : product.price >= 1999
        ? product.price - 500
        : product.price >= 1199
          ? product.price - 250
          : product.price;
  const recommendedCode =
    product.price >= 2499
      ? "TARAM20"
      : product.price >= 1999
        ? "FIRST500"
        : "WELCOME250";

  const handleAddToBag = () => {
    addToBag(product.id, selectedSize, selectedColor, quantity);
    setAddedToBag(true);
  };

  const handlePincodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPincodeResult(checkPincodeDelivery(pincode));
  };

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(recommendedCode).catch(() => {});
    setCopiedOffer(true);
    pushToast(`Code ${recommendedCode} Copied`, "Apply in Shopping Bag.", "success");
    setTimeout(() => setCopiedOffer(false), 2000);
  };

  const nextImg = () =>
    setActiveImageIdx((i) => (i + 1) % product.images.length);
  const prevImg = () =>
    setActiveImageIdx((i) => (i - 1 + product.images.length) % product.images.length);

  return (
    <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 py-6 lg:py-10">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="text-xs text-ink-muted flex flex-wrap items-center gap-2 mb-6"
      >
        <Link href="/" className="hover:text-ink">
          Home
        </Link>
        <span>/</span>
        <Link href={`/shop?category=${product.category}`} className="hover:text-ink">
          {CATEGORY_LABELS[product.category] ?? product.category}
        </Link>
        <span>/</span>
        <Link
          href={`/shop?brand=${encodeURIComponent(product.brand)}`}
          className="hover:text-ink"
        >
          {product.brand}
        </Link>
        <span>/</span>
        <span className="text-ink font-medium truncate max-w-[240px] sm:max-w-none">
          {product.name}
        </span>
      </nav>

      {/* Main PDP Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* LEFT COLUMN: Gallery + Trust Tabs */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex flex-col-reverse sm:flex-row gap-3.5">
            {/* Thumbnails */}
            <div className="flex sm:flex-col gap-2.5 overflow-x-auto sm:overflow-visible sm:w-20 shrink-0">
              {product.images.map((img, idx) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  aria-label={`View product image ${idx + 1}`}
                  className={cn(
                    "w-16 sm:w-20 aspect-[4/5] shrink-0 rounded-xl overflow-hidden bg-studio border-2 transition-all duration-200",
                    activeImageIdx === idx
                      ? "border-ink opacity-100"
                      : "border-transparent opacity-65 hover:opacity-100"
                  )}
                >
                  <img
                    src={img}
                    alt={`${product.name} view ${idx + 1}`}
                    className="size-full object-cover object-top"
                  />
                </button>
              ))}
            </div>

            {/* Main 4:5 Studio Viewer */}
            <div className="relative flex-1 aspect-[4/5] rounded-2xl bg-studio overflow-hidden border border-border">
              <img
                src={product.images[activeImageIdx] ?? product.images[0]}
                alt={`${product.brand} ${product.name}`}
                className="size-full object-cover object-top transition-opacity duration-300"
              />

              {product.badges?.[0] && (
                <span className="absolute top-4 left-4 rounded-full px-3 py-1 bg-slate text-surface text-[10px] font-bold uppercase tracking-[0.16em]">
                  {product.badges[0]}
                </span>
              )}

              {product.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prevImg}
                    className="absolute left-3 top-1/2 -translate-y-1/2 size-10 rounded-full bg-surface/90 border border-border hover:border-ink inline-flex items-center justify-center text-ink transition-all duration-200 hover:scale-105"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextImg}
                    className="absolute right-3 top-1/2 -translate-y-1/2 size-10 rounded-full bg-surface/90 border border-border hover:border-ink inline-flex items-center justify-center text-ink transition-all duration-200 hover:scale-105"
                    aria-label="Next image"
                  >
                    <ChevronRight className="size-4" />
                  </button>
                </>
              )}

              {product.modelInfo && (
                <div className="absolute inset-x-0 bottom-0 px-4 py-2.5 bg-surface/90 backdrop-blur-xs border-t border-border text-[11px] text-ink-secondary">
                  {product.modelInfo}
                </div>
              )}
            </div>
          </div>

          {/* Returns & Our Promise Trust Card */}
          <div className="rounded-2xl overflow-hidden bg-surface border border-border">
            <div className="grid grid-cols-2 border-b border-border">
              <button
                type="button"
                onClick={() => setPromiseTab("returns")}
                className={cn(
                  "py-3.5 text-xs font-bold uppercase tracking-[0.14em] transition-colors border-b-2",
                  promiseTab === "returns"
                    ? "border-ink text-ink bg-canvas/50"
                    : "border-transparent text-ink-muted hover:text-ink"
                )}
              >
                Returns &amp; Exchanges
              </button>
              <button
                type="button"
                onClick={() => setPromiseTab("promise")}
                className={cn(
                  "py-3.5 text-xs font-bold uppercase tracking-[0.14em] transition-colors border-b-2",
                  promiseTab === "promise"
                    ? "border-ink text-ink bg-canvas/50"
                    : "border-transparent text-ink-muted hover:text-ink"
                )}
              >
                The TARAM Promise
              </button>
            </div>
            <div className="p-5 text-xs text-ink-secondary leading-relaxed">
              {promiseTab === "returns" ? (
                <div className="flex items-start gap-3">
                  <RefreshCw className="size-4 text-terracotta shrink-0 mt-0.5" />
                  <p>
                    Easy 14-day return and doorstep size exchange on unused garments with
                    original atelier tags intact. Fragrance bottles must remain factory-sealed.
                  </p>
                </div>
              ) : (
                <div className="flex items-start gap-3">
                  <ShieldCheck className="size-4 text-sage shrink-0 mt-0.5" />
                  <p>
                    Every piece is sourced directly from our ten curated Indian houses and
                    multi-point inspected for stitch tension, colour fastness, and authentic
                    material provenance before dispatch.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Buy Box */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
          <div>
            <Link
              href={`/shop?brand=${encodeURIComponent(product.brand)}`}
              className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta hover:underline"
            >
              {product.brand}
            </Link>
            <h1 className="font-editorial text-3xl sm:text-4xl font-medium text-ink mt-1.5 leading-[1.12]">
              {product.name}
            </h1>

            <div className="mt-3 flex items-center gap-3">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-sage-soft text-sage text-xs font-bold tabular-price">
                {product.rating.toFixed(1)}
                <Star className="size-3.5 fill-current" />
              </span>
              <a
                href="#reviews"
                className="text-xs text-ink-secondary hover:text-ink underline underline-offset-4"
              >
                {product.reviewCount} Verified Ratings &amp; Reviews
              </a>
            </div>
          </div>

          {/* Pricing Block */}
          <div className="pt-4 border-t border-border">
            <div className="flex flex-wrap items-baseline gap-3 tabular-price">
              <span className="text-3xl font-bold text-ink">
                {formatINR(product.price)}
              </span>
              {product.mrp > product.price && (
                <>
                  <span className="text-base line-through text-ink-muted">
                    MRP {formatINR(product.mrp)}
                  </span>
                  <span className="text-sm font-bold text-terracotta uppercase tracking-[0.06em]">
                    ({product.discountPercent}% OFF)
                  </span>
                </>
              )}
            </div>
            <p className="text-xs text-ink-muted mt-1">
              Price inclusive of all taxes. Complimentary shipping on orders ₹1,999+.
            </p>
          </div>

          {/* Dashed Offer / Coupon Box */}
          {effectiveOfferPrice < product.price && (
            <div className="rounded-2xl border border-dashed border-terracotta/60 bg-terracotta-soft/45 p-4 flex items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-sage tabular-price">
                  <Tag className="size-3.5" />
                  <span>Get it for {formatINR(effectiveOfferPrice)}</span>
                </div>
                <p className="text-xs text-ink-secondary mt-1">
                  Apply code{" "}
                  <strong className="text-ink tracking-[0.1em]">
                    {recommendedCode}
                  </strong>{" "}
                  in Shopping Bag for instant member savings.
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyCode}
                className="shrink-0 px-3 py-2 bg-surface border border-border hover:border-ink text-[11px] font-bold uppercase tracking-[0.12em] text-ink inline-flex items-center gap-1.5"
              >
                {copiedOffer ? (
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
          )}

          {/* Color Variants */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Colour: <span className="text-ink">{selectedColor}</span>
            </p>
            <div className="mt-2.5 flex items-center gap-3">
              {product.colors.map((c) => {
                const active = selectedColor === c.name;
                return (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    className={cn(
                      "size-9 rounded-full p-1 border transition-all",
                      active
                        ? "border-ink ring-2 ring-ink/15 scale-105"
                        : "border-border hover:border-ink/60"
                    )}
                    title={c.name}
                    aria-label={`Select colour ${c.name}`}
                    aria-pressed={active}
                  >
                    <span
                      className="block size-full rounded-full border border-ink/15"
                      style={{ backgroundColor: c.hex }}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Selector + Size Guide Trigger */}
          <div>
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                Select Size: <span className="text-ink">{selectedSize}</span>
              </p>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="inline-flex items-center gap-1.5 min-h-[36px] px-2 -mr-2 text-xs font-semibold text-terracotta hover:underline"
              >
                <Ruler className="size-3.5" /> Size Guide
              </button>
            </div>

            <div className="mt-3 flex flex-wrap gap-2.5">
              {product.sizes.map((size) => {
                const out = product.outOfStockSizes?.includes(size);
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    disabled={out}
                    onClick={() => setSelectedSize(size)}
                    aria-pressed={active}
                    className={cn(
                      "min-w-[52px] h-11 px-4 rounded-xl text-xs font-semibold border transition-all duration-200",
                      active
                        ? "bg-slate text-surface border-slate"
                        : "bg-surface text-ink border-border hover:border-ink",
                      out && "opacity-35 line-through cursor-not-allowed bg-studio"
                    )}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
            {product.fitNote && (
              <p className="mt-2.5 text-xs text-ink-muted">{product.fitNote}</p>
            )}
          </div>

          {/* Quantity + Primary CTAs */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center border border-border bg-surface h-12">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="size-11 inline-flex items-center justify-center text-ink hover:bg-studio"
                  aria-label="Decrease quantity"
                >
                  <Minus className="size-3.5" />
                </button>
                <span className="w-10 text-center text-sm font-semibold tabular-price">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  className="size-11 inline-flex items-center justify-center text-ink hover:bg-studio"
                  aria-label="Increase quantity"
                >
                  <Plus className="size-3.5" />
                </button>
              </div>

              {addedToBag ? (
                <Button
                  variant="slate"
                  size="lg"
                  className="flex-1 h-12"
                  onClick={() => setMiniBagOpen(true)}
                >
                  <Check className="size-4" /> Added — View Shopping Bag
                </Button>
              ) : (
                <Button
                  variant="primary"
                  size="lg"
                  className="flex-1 h-12"
                  onClick={handleAddToBag}
                >
                  <ShoppingBag className="size-4" /> Add To Bag
                </Button>
              )}
            </div>

            <Button
              variant="outline"
              size="lg"
              className="w-full h-12"
              onClick={() => toggleWishlist(product.id)}
            >
              <Heart
                className={cn(
                  "size-4",
                  wishlisted && "fill-terracotta text-terracotta"
                )}
              />
              {wishlisted ? "Saved In Wishlist" : "Save To Wishlist"}
            </Button>
          </div>

          {/* Delivery Availability Checker */}
          <div className="rounded-2xl bg-surface border border-border p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-ink">
              <Truck className="size-4 text-terracotta" />
              <span>Delivery Availability</span>
            </div>
            <form onSubmit={handlePincodeSubmit} className="flex gap-2">
              <div className="relative flex-1">
                <MapPin className="size-3.5 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Enter 6-digit pincode"
                  aria-label="Delivery pincode"
                  className="w-full h-10 pl-8 pr-3 bg-canvas border border-border text-xs text-ink focus:outline-none focus:border-ink tabular-price"
                />
              </div>
              <Button type="submit" variant="subtle" size="sm" className="h-10 px-4">
                Check
              </Button>
            </form>
            {pincodeResult.valid ? (
              <div className="text-xs space-y-1 pt-1">
                <p className="font-semibold text-sage">{pincodeResult.message}</p>
                <p className="text-ink-secondary">
                  Standard Free Delivery by{" "}
                  <strong className="text-ink">{pincodeResult.standardDate}</strong>
                </p>
                <p className="text-ink-secondary">
                  Priority Express by{" "}
                  <strong className="text-ink">{pincodeResult.expressDate}</strong> &bull;
                  Cash on Delivery available
                </p>
              </div>
            ) : (
              <p className="text-xs text-crimson">{pincodeResult.message}</p>
            )}
          </div>

          {/* Product Details / Material & Care / Provenance */}
          <div className="border-t border-border pt-4">
            <div className="flex gap-6 border-b border-border">
              {[
                { id: "details", label: "Product Details" },
                { id: "care", label: "Material & Care" },
                { id: "origin", label: "Provenance" },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setDetailTab(t.id as typeof detailTab)}
                  className={cn(
                    "pb-3 text-xs font-bold uppercase tracking-[0.12em] border-b-2 transition-colors",
                    detailTab === t.id
                      ? "border-ink text-ink"
                      : "border-transparent text-ink-muted hover:text-ink"
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="pt-4 text-xs sm:text-[13px] text-ink-secondary leading-relaxed space-y-2.5">
              {detailTab === "details" && (
                <>
                  <p>{product.description}</p>
                  <p className="text-ink font-medium pt-1">
                    House: {product.brand} &bull; Category: {product.subcategory}
                  </p>
                </>
              )}
              {detailTab === "care" && (
                <>
                  <p className="font-semibold text-ink">{product.material}</p>
                  <ul className="list-disc pl-4 space-y-1.5">
                    {product.care.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </>
              )}
              {detailTab === "origin" && (
                <>
                  <p className="font-semibold text-ink">{product.origin}</p>
                  <p>
                    Packed in unbleached reusable cotton sleeves and FSC-certified board
                    at TARAM&apos;s Mumbai fulfilment studio.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Ratings, Fit Bars & Verified Buyer Reviews */}
      <section
        id="reviews"
        aria-labelledby="reviews-heading"
        className="mt-16 pt-12 border-t border-border"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Summary & Fit Feedback */}
          <div className="lg:col-span-4 rounded-2xl bg-surface border border-border p-6 space-y-6">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-terracotta">
                Client Impressions
              </p>
              <h2
                id="reviews-heading"
                className="font-editorial text-3xl font-medium text-ink mt-1"
              >
                Ratings &amp; Reviews
              </h2>
            </div>

            <div className="flex items-center gap-4 pb-5 border-b border-border">
              <div className="font-editorial text-6xl font-medium text-ink leading-none tabular-price">
                {product.rating.toFixed(1)}
              </div>
              <div>
                <div className="flex items-center gap-1 text-sage">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      className={cn(
                        "size-4",
                        n <= Math.round(product.rating)
                          ? "fill-current"
                          : "text-border"
                      )}
                    />
                  ))}
                </div>
                <p className="text-xs text-ink-muted mt-1.5 tabular-price">
                  Based on {product.reviewCount} verified buyers
                </p>
              </div>
            </div>

            {/* Fit & Quality Opinion Bars */}
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-semibold text-ink">True to Size</span>
                  <span className="font-bold text-terracotta tabular-price">
                    {product.fitFeedback.trueToSize}%
                  </span>
                </div>
                <div className="h-1.5 bg-studio overflow-hidden">
                  <div
                    className="h-full bg-terracotta"
                    style={{ width: `${product.fitFeedback.trueToSize}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-semibold text-ink">Fabric &amp; Craft Quality</span>
                  <span className="font-bold text-sage tabular-price">
                    {product.fitFeedback.qualityScore}%
                  </span>
                </div>
                <div className="h-1.5 bg-studio overflow-hidden">
                  <div
                    className="h-full bg-sage"
                    style={{ width: `${product.fitFeedback.qualityScore}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Written Verified Reviews */}
          <div className="lg:col-span-8 space-y-4">
            {product.reviews.map((rev) => {
              const marked = helpfulIds.includes(rev.id);
              return (
                <article
                  key={rev.id}
                  className="rounded-2xl bg-surface border border-border p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-sage-soft text-sage text-xs font-bold tabular-price">
                        {rev.rating}.0 <Star className="size-3 fill-current" />
                      </span>
                      <h3 className="text-sm font-semibold text-ink">{rev.title}</h3>
                    </div>
                    <span className="text-xs text-ink-muted">{rev.date}</span>
                  </div>

                  <p className="mt-3 text-sm text-ink-secondary leading-relaxed">
                    {rev.body}
                  </p>

                  <div className="mt-4 pt-3 border-t border-border flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                    <span>
                      <strong className="text-ink">{rev.author}</strong> &bull; {rev.city}
                      {rev.verifiedSize && ` • Bought Size ${rev.verifiedSize}`}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setHelpfulIds((prev) =>
                          prev.includes(rev.id)
                            ? prev.filter((x) => x !== rev.id)
                            : [...prev, rev.id]
                        )
                      }
                      className={cn(
                        "inline-flex items-center gap-1.5 transition-colors",
                        marked ? "text-ink font-semibold" : "hover:text-ink"
                      )}
                    >
                      <ThumbsUp className="size-3.5" />
                      Helpful ({rev.helpfulCount + (marked ? 1 : 0)})
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Similar Products */}
      {similarProducts.length > 0 && (
        <section
          aria-labelledby="similar-heading"
          className="mt-16 pt-12 border-t border-border"
        >
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-terracotta">
                Complementary Pieces
              </p>
              <h2
                id="similar-heading"
                className="font-editorial text-3xl sm:text-4xl font-medium text-ink mt-1"
              >
                Similar Styles
              </h2>
            </div>
            <Link
              href={`/shop?category=${product.category}`}
              className="text-xs font-semibold uppercase tracking-[0.14em] text-ink hover:text-terracotta"
            >
              View All {CATEGORY_LABELS[product.category]}
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {similarProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Slide-Over Size Guide Drawer */}
      <AnimatePresence>
        {sizeGuideOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[55] bg-ink/55 backdrop-blur-[2px] flex justify-end"
            onClick={() => setSizeGuideOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.24, ease: [0.32, 0.72, 0, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="TARAM Size Guide"
              className="w-full max-w-[460px] h-full bg-surface flex flex-col shadow-[var(--shadow-drawer)]"
            >
              <div className="px-6 h-16 border-b border-border flex items-center justify-between">
                <h2 className="font-editorial text-2xl font-medium text-ink">
                  Size &amp; Fit Guide
                </h2>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(false)}
                  className="size-10 inline-flex items-center justify-center text-ink hover:bg-studio"
                  aria-label="Close size guide"
                >
                  <X className="size-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs text-ink-secondary">
                    Standard TARAM body measurements ({sizeUnit === "in" ? "Inches" : "Centimetres"})
                  </p>
                  <div
                    role="group"
                    aria-label="Measurement unit"
                    className="inline-flex border border-border shrink-0"
                  >
                    <button
                      type="button"
                      data-testid="size-unit-in"
                      aria-pressed={sizeUnit === "in"}
                      onClick={() => setSizeUnit("in")}
                      className={cn(
                        "h-9 px-4 text-xs font-semibold transition-colors",
                        sizeUnit === "in"
                          ? "bg-ink text-surface"
                          : "bg-surface text-ink hover:bg-studio"
                      )}
                    >
                      IN
                    </button>
                    <button
                      type="button"
                      data-testid="size-unit-cm"
                      aria-pressed={sizeUnit === "cm"}
                      onClick={() => setSizeUnit("cm")}
                      className={cn(
                        "h-9 px-4 text-xs font-semibold transition-colors border-l border-border",
                        sizeUnit === "cm"
                          ? "bg-ink text-surface"
                          : "bg-surface text-ink hover:bg-studio"
                      )}
                    >
                      CM
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto border border-border">
                  <table className="w-full text-xs text-left tabular-price">
                    <thead className="bg-studio border-b border-border text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                      <tr>
                        <th className="py-3 px-3">Size</th>
                        <th className="py-3 px-3">Chest ({sizeUnit})</th>
                        <th className="py-3 px-3">Waist ({sizeUnit})</th>
                        <th className="py-3 px-3">Shoulder ({sizeUnit})</th>
                        <th className="py-3 px-3">Length ({sizeUnit})</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {(sizeUnit === "in" ? SIZE_CHART_IN : SIZE_CHART_CM).map((row) => (
                        <tr key={row.size} className="hover:bg-canvas">
                          <td className="py-3 px-3 font-bold text-ink">{row.size}</td>
                          <td className="py-3 px-3 text-ink-secondary">{row.chest}</td>
                          <td className="py-3 px-3 text-ink-secondary">{row.waist}</td>
                          <td className="py-3 px-3 text-ink-secondary">{row.shoulder}</td>
                          <td className="py-3 px-3 text-ink-secondary">{row.length}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="bg-canvas border border-border p-4 space-y-2 text-xs text-ink-secondary leading-relaxed">
                  <p className="font-bold uppercase tracking-[0.12em] text-ink text-[11px]">
                    How To Measure
                  </p>
                  <p>
                    <strong>Chest:</strong> Measure around the fullest part of your chest,
                    keeping the tape level under your arms.
                  </p>
                  <p>
                    <strong>Waist:</strong> Measure comfortably around your natural
                    waistline. If between sizes, choose the larger size for tailored linen.
                  </p>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
