"use client";

import React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight, Truck } from "lucide-react";
import { useStore } from "@/context/store-context";
import { getProductById } from "@/data/products";
import { formatINR } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function MiniBagDrawer() {
  const {
    miniBagOpen,
    setMiniBagOpen,
    bag,
    bagCount,
    bagSellingTotal,
    bagDiscount,
    deliveryFee,
    finalTotal,
    updateBagQuantity,
    removeFromBag,
  } = useStore();

  const freeShippingThreshold = 1999;
  const remainingForFreeShip = Math.max(0, freeShippingThreshold - bagSellingTotal);

  return (
    <AnimatePresence>
      {miniBagOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-ink/50 backdrop-blur-[2px] flex justify-end"
          onClick={() => setMiniBagOpen(false)}
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[430px] h-full bg-surface flex flex-col shadow-[var(--shadow-drawer)]"
            aria-label="Shopping Bag Drawer"
          >
            {/* Header */}
            <div className="px-6 h-16 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="size-4 text-ink" />
                <h2 className="font-editorial text-2xl font-medium text-ink">
                  Shopping Bag{" "}
                  <span className="font-sans text-xs font-semibold text-ink-muted tabular-price">
                    ({bagCount})
                  </span>
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setMiniBagOpen(false)}
                className="size-9 inline-flex items-center justify-center text-ink hover:bg-studio transition-colors"
                aria-label="Close shopping bag"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Free Delivery Progress Bar */}
            {bag.length > 0 && (
              <div className="px-6 py-3 bg-studio/70 border-b border-border">
                <div className="flex items-center gap-2 text-xs text-ink">
                  <Truck className="size-3.5 text-sage shrink-0" />
                  {remainingForFreeShip === 0 ? (
                    <span className="font-medium text-sage">
                      Unlocked complimentary insured delivery across India.
                    </span>
                  ) : (
                    <span>
                      Add{" "}
                      <strong className="tabular-price">
                        {formatINR(remainingForFreeShip)}
                      </strong>{" "}
                      more for complimentary delivery.
                    </span>
                  )}
                </div>
                <div className="mt-2 h-1 w-full bg-border overflow-hidden">
                  <div
                    className="h-full bg-sage transition-all duration-300"
                    style={{
                      width: `${Math.min(100, (bagSellingTotal / freeShippingThreshold) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {bag.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="size-14 bg-studio flex items-center justify-center mb-4">
                    <ShoppingBag className="size-6 text-ink-muted" />
                  </div>
                  <p className="font-editorial text-2xl text-ink">
                    Your bag is currently empty
                  </p>
                  <p className="text-xs text-ink-muted mt-1.5 max-w-[260px] leading-relaxed">
                    Discover tailored silhouettes, handwoven textiles, and architectural
                    accessories curated across our houses.
                  </p>
                  <Link
                    href="/shop"
                    onClick={() => setMiniBagOpen(false)}
                    className="mt-6"
                  >
                    <Button variant="primary" size="md">
                      Explore Catalogue
                    </Button>
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-border">
                  {bag.map((item) => {
                    const product = getProductById(item.productId);
                    if (!product) return null;
                    return (
                      <li
                        key={`${item.productId}-${item.size}-${item.color}`}
                        className="py-4 first:pt-0 flex gap-4"
                      >
                        <Link
                          href={`/product/${product.slug}`}
                          onClick={() => setMiniBagOpen(false)}
                          className="w-20 h-[100px] shrink-0 bg-studio overflow-hidden"
                        >
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="size-full object-cover"
                          />
                        </Link>
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-terracotta">
                                {product.brand}
                              </p>
                              <button
                                type="button"
                                onClick={() =>
                                  removeFromBag(item.productId, item.size, item.color)
                                }
                                className="text-ink-muted hover:text-crimson transition-colors p-0.5"
                                aria-label={`Remove ${product.name}`}
                              >
                                <Trash2 className="size-3.5" />
                              </button>
                            </div>
                            <Link
                              href={`/product/${product.slug}`}
                              onClick={() => setMiniBagOpen(false)}
                              className="text-xs font-medium text-ink hover:underline line-clamp-1 mt-0.5"
                            >
                              {product.name}
                            </Link>
                            <p className="text-[11px] text-ink-muted mt-1">
                              Size: <span className="text-ink font-medium">{item.size}</span>{" "}
                              &bull; {item.color}
                            </p>
                          </div>

                          <div className="flex items-center justify-between mt-3">
                            <div className="inline-flex items-center border border-border">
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
                                className="size-7 inline-flex items-center justify-center text-ink hover:bg-studio"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="size-3" />
                              </button>
                              <span className="w-7 text-center text-xs font-semibold tabular-price">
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
                                className="size-7 inline-flex items-center justify-center text-ink hover:bg-studio"
                                aria-label="Increase quantity"
                              >
                                <Plus className="size-3" />
                              </button>
                            </div>

                            <div className="text-right tabular-price">
                              <p className="text-xs font-bold text-ink">
                                {formatINR(product.price * item.quantity)}
                              </p>
                              {product.mrp > product.price && (
                                <p className="text-[10px] line-through text-ink-muted">
                                  {formatINR(product.mrp * item.quantity)}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Footer Totals & Actions */}
            {bag.length > 0 && (
              <div className="p-6 border-t border-border bg-canvas space-y-4">
                <div className="space-y-1.5 text-xs">
                  {bagDiscount > 0 && (
                    <div className="flex justify-between text-sage font-medium">
                      <span>Bag Savings</span>
                      <span className="tabular-price">- {formatINR(bagDiscount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-ink-secondary">
                    <span>Delivery</span>
                    <span className="tabular-price">
                      {deliveryFee === 0 ? "Free" : formatINR(deliveryFee)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-ink pt-2 border-t border-border">
                    <span>Estimated Total</span>
                    <span className="tabular-price">{formatINR(finalTotal)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    href="/bag"
                    onClick={() => setMiniBagOpen(false)}
                    className="w-full"
                  >
                    <Button variant="outline" size="md" className="w-full">
                      View Bag
                    </Button>
                  </Link>
                  <Link
                    href="/checkout"
                    onClick={() => setMiniBagOpen(false)}
                    className="w-full"
                  >
                    <Button variant="primary" size="md" className="w-full">
                      Checkout <ArrowRight className="size-3.5" />
                    </Button>
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
