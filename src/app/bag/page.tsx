"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  Trash2,
  Heart,
  Plus,
  Minus,
  Tag,
  ArrowRight,
  Truck,
  ShieldCheck,
  Check,
  X,
} from "lucide-react";
import { useStore } from "@/context/store-context";
import { getProductById, PRODUCTS } from "@/data/products";
import { COUPONS, evaluateCoupon } from "@/data/coupons";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";
import { cn, formatINR } from "@/lib/utils";

export default function BagPage() {
  const {
    hydrated,
    bag,
    bagCount,
    bagMrpTotal,
    bagSellingTotal,
    bagDiscount,
    appliedCouponCode,
    couponDiscount,
    deliveryFee,
    finalTotal,
    updateBagQuantity,
    updateBagSize,
    removeFromBag,
    toggleWishlist,
    isWishlisted,
    applyCoupon,
    removeCoupon,
  } = useStore();

  const [couponInput, setCouponInput] = useState("");
  const [couponFeedback, setCouponFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const handleApplyInput = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyCoupon(couponInput);
    setCouponFeedback(res);
    if (res.ok) setCouponInput("");
  };

  const freeShippingThreshold = 1999;
  const shortfallForFreeShip = Math.max(
    0,
    freeShippingThreshold - Math.max(0, bagSellingTotal - couponDiscount)
  );

  const suggestions = PRODUCTS.filter(
    (p) => !bag.some((i) => i.productId === p.id) && p.isTrending
  ).slice(0, 4);

  return (
    <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 py-8 lg:py-12">
      {/* 3-Step Commerce Stepper */}
      <div className="pb-8 mb-8 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3 sm:gap-5 text-xs uppercase tracking-[0.14em]">
          <span className="font-bold text-ink border-b-2 border-terracotta pb-1">
            01. Shopping Bag
          </span>
          <span className="text-border-strong">/</span>
          <span className="text-ink-muted">02. Delivery &amp; Payment</span>
          <span className="text-border-strong">/</span>
          <span className="text-ink-muted">03. Confirmation</span>
        </div>
        <Link
          href="/shop"
          className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary hover:text-terracotta"
        >
          Continue Shopping
        </Link>
      </div>

      {!hydrated ? (
        <div className="py-16 text-center text-sm text-ink-muted">
          Loading your shopping bag...
        </div>
      ) : bag.length === 0 ? (
        <div className="my-10 bg-surface border border-border p-12 text-center max-w-xl mx-auto">
          <div className="size-16 bg-studio mx-auto flex items-center justify-center mb-5">
            <ShoppingBag className="size-7 text-ink-muted" />
          </div>
          <h1 className="font-editorial text-4xl font-medium text-ink">
            Your Shopping Bag is Empty
          </h1>
          <p className="text-sm text-ink-muted mt-2 leading-relaxed">
            Explore seasonal linen tailoring, handwoven sarees, footwear, and leather
            goods. Items you add will remain saved in your browser.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/shop">
              <Button variant="primary" size="lg">
                Explore Catalogue
              </Button>
            </Link>
            <Link href="/wishlist">
              <Button variant="outline" size="lg">
                Add From Wishlist
              </Button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT: Bag Items */}
          <div className="lg:col-span-8 space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <h1 className="font-editorial text-3xl sm:text-4xl font-medium text-ink">
                My Bag{" "}
                <span className="font-sans text-sm font-semibold text-ink-muted tabular-price">
                  ({bagCount} {bagCount === 1 ? "item" : "items"})
                </span>
              </h1>
              <Link
                href="/wishlist"
                className="text-xs font-semibold uppercase tracking-[0.12em] text-terracotta hover:underline"
              >
                + Add from Wishlist
              </Link>
            </div>

            {/* Free Delivery Banner */}
            <div className="bg-surface border border-border p-4 flex items-center gap-3 text-xs">
              <Truck className="size-4 text-sage shrink-0" />
              {shortfallForFreeShip === 0 ? (
                <p className="text-sage font-medium">
                  Your order qualifies for complimentary insured pan-India delivery.
                </p>
              ) : (
                <p className="text-ink-secondary">
                  Add{" "}
                  <strong className="text-ink tabular-price">
                    {formatINR(shortfallForFreeShip)}
                  </strong>{" "}
                  more to unlock complimentary delivery (save ₹99).
                </p>
              )}
            </div>

            {/* Item List */}
            <div className="space-y-4">
              {bag.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                const availSizes = product.sizes.filter(
                  (s) => !product.outOfStockSizes?.includes(s)
                );
                const lineMrp = product.mrp * item.quantity;
                const linePrice = product.price * item.quantity;
                const lineSaved = Math.max(0, lineMrp - linePrice);

                return (
                  <article
                    key={`${item.productId}-${item.size}-${item.color}`}
                    className="rounded-2xl bg-surface border border-border p-4 sm:p-5 flex gap-4 sm:gap-6"
                  >
                    <Link
                      href={`/product/${product.slug}`}
                      className="w-24 sm:w-28 aspect-[4/5] rounded-xl shrink-0 bg-studio overflow-hidden"
                    >
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="size-full object-cover object-top"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-terracotta">
                              {product.brand}
                            </p>
                            <Link
                              href={`/product/${product.slug}`}
                              className="text-sm sm:text-base font-medium text-ink hover:text-terracotta transition-colors"
                            >
                              {product.name}
                            </Link>
                            <p className="text-xs text-ink-muted mt-0.5">
                              Colour: {item.color}
                            </p>
                          </div>

                          <div className="text-right tabular-price">
                            <p className="text-base font-bold text-ink">
                              {formatINR(linePrice)}
                            </p>
                            {lineMrp > linePrice && (
                              <p className="text-xs text-ink-muted">
                                <span className="line-through mr-1.5">
                                  {formatINR(lineMrp)}
                                </span>
                                <span className="text-terracotta font-semibold">
                                  ({product.discountPercent}% off)
                                </span>
                              </p>
                            )}
                            {lineSaved > 0 && (
                              <p className="text-[11px] font-medium text-sage mt-0.5">
                                You save {formatINR(lineSaved)}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Inline Size & Qty Controls */}
                        <div className="mt-4 flex flex-wrap items-center gap-3">
                          {availSizes.length > 1 ? (
                            <label className="inline-flex items-center gap-2 text-xs bg-canvas border border-border px-2.5 h-9">
                              <span className="text-ink-muted">Size</span>
                              <select
                                value={item.size}
                                onChange={(e) =>
                                  updateBagSize(
                                    item.productId,
                                    item.size,
                                    e.target.value,
                                    item.color
                                  )
                                }
                                className="bg-transparent font-semibold text-ink focus:outline-none"
                              >
                                {availSizes.map((s) => (
                                  <option key={s} value={s}>
                                    {s}
                                  </option>
                                ))}
                              </select>
                            </label>
                          ) : (
                            <span className="inline-flex items-center text-xs bg-canvas border border-border px-3 h-9 text-ink font-medium">
                              Size: {item.size}
                            </span>
                          )}

                          <div className="inline-flex items-center border border-border bg-canvas h-9">
                            <button
                              type="button"
                              onClick={() =>
                                updateBagQuantity(
                                  item.productId,
                                  item.size,
                                  item.color,
                                  item.quantity - 1
                                )
                              }
                              className="size-8 inline-flex items-center justify-center text-ink hover:bg-studio"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="size-3" />
                            </button>
                            <span className="w-8 text-center text-xs font-semibold tabular-price">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateBagQuantity(
                                  item.productId,
                                  item.size,
                                  item.color,
                                  item.quantity + 1
                                )
                              }
                              className="size-8 inline-flex items-center justify-center text-ink hover:bg-studio"
                              aria-label="Increase quantity"
                            >
                              <Plus className="size-3" />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Actions Row */}
                      <div className="mt-4 pt-3 border-t border-border flex flex-wrap items-center gap-5 text-xs">
                        <button
                          type="button"
                          onClick={() => {
                            if (!isWishlisted(product.id)) {
                              toggleWishlist(product.id);
                            }
                            removeFromBag(item.productId, item.size, item.color);
                          }}
                          className="inline-flex items-center gap-1.5 font-semibold text-ink-secondary hover:text-ink"
                        >
                          <Heart className="size-3.5" /> Move to Wishlist
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            removeFromBag(item.productId, item.size, item.color)
                          }
                          className="inline-flex items-center gap-1.5 font-semibold text-ink-muted hover:text-crimson"
                        >
                          <Trash2 className="size-3.5" /> Remove
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Coupons + Order Summary */}
          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
            {/* Coupon Engine Card */}
            <div className="rounded-2xl bg-surface border border-dashed border-border-strong p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-ink">
                  <Tag className="size-4 text-terracotta" />
                  <span>Apply Coupon</span>
                </div>
                {appliedCouponCode && (
                  <button
                    type="button"
                    onClick={() => {
                      removeCoupon();
                      setCouponFeedback(null);
                    }}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-crimson hover:underline"
                  >
                    <X className="size-3" /> Remove {appliedCouponCode}
                  </button>
                )}
              </div>

              <form onSubmit={handleApplyInput} className="flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                  placeholder="Enter code (e.g. TARAM20)"
                  aria-label="Coupon code"
                  className="flex-1 h-10 px-3 bg-canvas border border-border text-xs uppercase tracking-[0.1em] text-ink focus:outline-none focus:border-ink"
                />
                <Button type="submit" variant="outline" size="sm" className="h-10">
                  Apply
                </Button>
              </form>

              {couponFeedback && (
                <p
                  className={cn(
                    "text-xs font-medium",
                    couponFeedback.ok ? "text-sage" : "text-crimson"
                  )}
                >
                  {couponFeedback.message}
                </p>
              )}

              {/* Available & Unlockable Coupons */}
              <div className="space-y-2.5 pt-2 border-t border-border">
                {COUPONS.map((c) => {
                  const evalResult = evaluateCoupon(c, bagSellingTotal);
                  const isApplied = appliedCouponCode === c.code;
                  return (
                    <div
                      key={c.code}
                      className={cn(
                        "p-3 border text-xs transition-colors",
                        isApplied
                          ? "border-sage bg-sage-soft/50"
                          : evalResult.applicable
                            ? "border-border bg-canvas/50"
                            : "border-border/60 bg-studio/40 opacity-75"
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold tracking-[0.12em] text-ink">
                          {c.code}
                        </span>
                        {evalResult.applicable ? (
                          isApplied ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-sage">
                              <Check className="size-3.5" /> Applied
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                const res = applyCoupon(c.code);
                                setCouponFeedback(res);
                              }}
                              className="text-[11px] font-bold uppercase tracking-[0.12em] text-terracotta hover:underline"
                            >
                              Save {formatINR(evalResult.discount)}
                            </button>
                          )
                        ) : (
                          <span className="text-[11px] text-ink-muted tabular-price">
                            Add {formatINR(evalResult.shortfall)} more
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-ink-muted mt-1">{c.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Order Summary Breakdown */}
            <div className="rounded-2xl bg-surface border border-border p-6 space-y-4">
              <h2 className="font-editorial text-2xl font-medium text-ink pb-3 border-b border-border">
                Order Details
              </h2>

              <dl className="space-y-2.5 text-xs sm:text-[13px] tabular-price">
                <div className="flex justify-between text-ink-secondary">
                  <dt>Bag Total (MRP)</dt>
                  <dd>{formatINR(bagMrpTotal)}</dd>
                </div>
                <div className="flex justify-between text-sage font-medium">
                  <dt>Bag Discount</dt>
                  <dd>- {formatINR(bagDiscount)}</dd>
                </div>
                {couponDiscount > 0 && (
                  <div className="flex justify-between text-sage font-medium">
                    <dt>Coupon Savings ({appliedCouponCode})</dt>
                    <dd>- {formatINR(couponDiscount)}</dd>
                  </div>
                )}
                <div className="flex justify-between text-ink-secondary">
                  <dt>Delivery Charges</dt>
                  <dd>
                    {deliveryFee === 0 ? (
                      <span className="text-sage font-semibold">Free</span>
                    ) : (
                      formatINR(deliveryFee)
                    )}
                  </dd>
                </div>
                <div className="pt-3 border-t border-border flex justify-between text-base font-bold text-ink">
                  <dt>Order Total</dt>
                  <dd>{formatINR(finalTotal)}</dd>
                </div>
              </dl>

              {bagDiscount + couponDiscount > 0 && (
                <div className="px-3 py-2 bg-sage-soft text-sage text-xs font-semibold text-center tabular-price">
                  Total Savings on this Bag: {formatINR(bagDiscount + couponDiscount)}
                </div>
              )}

              <Link href="/checkout" className="block pt-1">
                <Button variant="primary" size="lg" className="w-full h-12">
                  Proceed To Checkout <ArrowRight className="size-4" />
                </Button>
              </Link>

              <div className="pt-2 flex items-center justify-center gap-2 text-[11px] text-ink-muted">
                <ShieldCheck className="size-4 text-sage" />
                <span>Frontend Demo Checkout &bull; Safe Local Persistence</span>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Recommendations */}
      <section className="mt-16 pt-12 border-t border-border">
        <div className="flex items-end justify-between mb-7">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-terracotta">
              Complete The Look
            </p>
            <h2 className="font-editorial text-3xl font-medium text-ink mt-1">
              Trending Pieces Across Houses
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-xs font-semibold uppercase tracking-[0.14em] text-ink hover:text-terracotta"
          >
            View All
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {suggestions.map((p) => (
            <ProductCard key={p.id} product={p} compact />
          ))}
        </div>
      </section>
    </div>
  );
}
