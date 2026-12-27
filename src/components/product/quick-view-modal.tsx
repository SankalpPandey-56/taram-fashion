"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, Heart, ShoppingBag, Star, ArrowRight, Check } from "lucide-react";
import { useStore } from "@/context/store-context";
import { cn, formatINR } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function QuickViewModal() {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToBag,
    isWishlisted,
    toggleWishlist,
    setMiniBagOpen,
  } = useStore();

  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [activeImage, setActiveImage] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (quickViewProduct) {
      const firstAvail =
        quickViewProduct.sizes.find(
          (s) => !quickViewProduct.outOfStockSizes?.includes(s)
        ) ?? quickViewProduct.sizes[0];
      setSelectedSize(firstAvail);
      setSelectedColor(quickViewProduct.colors[0]?.name ?? "Default");
      setActiveImage(0);
      setJustAdded(false);
    }
  }, [quickViewProduct]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setQuickViewProduct(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setQuickViewProduct]);

  if (!quickViewProduct) return null;

  const wishlisted = isWishlisted(quickViewProduct.id);

  const handleAdd = () => {
    addToBag(quickViewProduct.id, selectedSize, selectedColor, 1);
    setJustAdded(true);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        className="fixed inset-0 z-50 bg-ink/60 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6"
        onClick={() => setQuickViewProduct(null)}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view: ${quickViewProduct.name}`}
          className="relative w-full max-w-[880px] max-h-[90vh] overflow-y-auto rounded-2xl bg-surface border border-border shadow-[var(--shadow-popover)] grid md:grid-cols-12"
        >
          <button
            type="button"
            onClick={() => setQuickViewProduct(null)}
            className="absolute top-3.5 right-3.5 z-10 size-9 rounded-full bg-surface/90 border border-border inline-flex items-center justify-center text-ink hover:bg-studio transition-colors"
            aria-label="Close quick view"
          >
            <X className="size-4" />
          </button>

          {/* Left Image Gallery */}
          <div className="md:col-span-6 bg-studio flex flex-col">
            <div className="aspect-[4/5] w-full overflow-hidden">
              <img
                src={quickViewProduct.images[activeImage] ?? quickViewProduct.images[0]}
                alt={quickViewProduct.name}
                className="size-full object-cover object-top"
              />
            </div>
            {quickViewProduct.images.length > 1 && (
              <div className="flex gap-2 p-3 bg-surface border-t border-border">
                {quickViewProduct.images.map((img, i) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImage(i)}
                    className={cn(
                      "w-14 h-16 overflow-hidden border-2 transition-colors",
                      activeImage === i ? "border-ink" : "border-transparent opacity-70 hover:opacity-100"
                    )}
                  >
                    <img src={img} alt="" className="size-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Product Details */}
          <div className="md:col-span-6 p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-terracotta">
                {quickViewProduct.brand}
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-ink mt-1 leading-tight">
                {quickViewProduct.name}
              </h2>

              <div className="mt-2.5 flex items-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-sage-soft text-sage font-semibold tabular-price">
                  {quickViewProduct.rating.toFixed(1)}
                  <Star className="size-3 fill-current" />
                </span>
                <span className="text-ink-muted">
                  {quickViewProduct.reviewCount} verified ratings
                </span>
              </div>

              <div className="mt-4 flex items-baseline gap-2.5 tabular-price">
                <span className="text-2xl font-bold text-ink">
                  {formatINR(quickViewProduct.price)}
                </span>
                <span className="text-sm line-through text-ink-muted">
                  {formatINR(quickViewProduct.mrp)}
                </span>
                <span className="text-xs font-bold text-terracotta uppercase tracking-[0.06em]">
                  {quickViewProduct.discountPercent}% OFF
                </span>
              </div>
              <p className="text-[11px] text-ink-muted mt-0.5">
                Inclusive of all taxes
              </p>

              <p className="mt-4 text-xs text-ink-secondary leading-relaxed">
                {quickViewProduct.shortDescription}
              </p>

              {/* Color Swatches */}
              <div className="mt-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                  Colour: <span className="text-ink">{selectedColor}</span>
                </p>
                <div className="mt-2 flex items-center gap-2.5">
                  {quickViewProduct.colors.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setSelectedColor(c.name)}
                      className={cn(
                        "size-7 rounded-full p-0.5 border transition-all",
                        selectedColor === c.name
                          ? "border-ink scale-110"
                          : "border-border hover:border-ink/50"
                      )}
                      aria-label={`Select colour ${c.name}`}
                    >
                      <span
                        className="block size-full rounded-full border border-ink/10"
                        style={{ backgroundColor: c.hex }}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div className="mt-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                  Select Size: <span className="text-ink">{selectedSize}</span>
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {quickViewProduct.sizes.map((size) => {
                    const out = quickViewProduct.outOfStockSizes?.includes(size);
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        disabled={out}
                        onClick={() => setSelectedSize(size)}
                        className={cn(
                          "min-w-[44px] h-10 px-3 rounded-xl text-xs font-semibold border transition-all duration-150",
                          active
                            ? "bg-slate text-surface border-slate"
                            : "bg-surface text-ink border-border hover:border-ink",
                          out && "opacity-35 line-through cursor-not-allowed"
                        )}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-border space-y-2.5">
              <div className="flex gap-2.5">
                {justAdded ? (
                  <Button
                    variant="slate"
                    size="lg"
                    className="flex-1"
                    onClick={() => {
                      setQuickViewProduct(null);
                      setMiniBagOpen(true);
                    }}
                  >
                    <Check className="size-4" /> View In Bag
                  </Button>
                ) : (
                  <Button
                    variant="primary"
                    size="lg"
                    className="flex-1"
                    onClick={handleAdd}
                  >
                    <ShoppingBag className="size-4" /> Add To Bag
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="lg"
                  className="px-4"
                  onClick={() => toggleWishlist(quickViewProduct.id)}
                  aria-label="Toggle wishlist"
                >
                  <Heart
                    className={cn("size-4", wishlisted && "fill-terracotta text-terracotta")}
                  />
                </Button>
              </div>

              <Link
                href={`/product/${quickViewProduct.slug}`}
                onClick={() => setQuickViewProduct(null)}
                className="flex items-center justify-center gap-1.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink-secondary hover:text-terracotta transition-colors"
              >
                View Full Product Details <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
