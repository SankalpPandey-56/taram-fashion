"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Heart, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import { useStore } from "@/context/store-context";
import { getProductById, PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";
import { formatINR } from "@/lib/utils";

export default function WishlistPage() {
  const { wishlist, toggleWishlist, addToBag, hydrated } = useStore();
  const [sizeOverrides, setSizeOverrides] = useState<Record<string, string>>({});

  const items = wishlist
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const recommended = PRODUCTS.filter(
    (p) => !wishlist.includes(p.id) && p.isBestseller
  ).slice(0, 4);

  return (
    <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 py-10 lg:py-12">
      <div className="pb-6 border-b border-border flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-terracotta">
            Saved Closet
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-medium text-ink mt-1">
            Your Wishlist{" "}
            <span className="font-sans text-sm font-semibold text-ink-muted tabular-price">
              ({hydrated ? items.length : 0})
            </span>
          </h1>
        </div>
        <Link href="/shop">
          <Button variant="outline" size="md">
            Continue Exploring <ArrowRight className="size-3.5" />
          </Button>
        </Link>
      </div>

      {!hydrated ? (
        <div className="py-16 text-center text-sm text-ink-muted">
          Loading saved pieces...
        </div>
      ) : items.length === 0 ? (
        <div className="my-12 bg-surface border border-border p-12 text-center max-w-xl mx-auto">
          <div className="size-14 bg-studio mx-auto flex items-center justify-center mb-4">
            <Heart className="size-6 text-terracotta" />
          </div>
          <h2 className="font-editorial text-3xl text-ink">
            Your saved closet is empty
          </h2>
          <p className="text-sm text-ink-muted mt-2 leading-relaxed">
            Tap the heart icon on any piece to curate your personal edit. Saved items
            persist locally across your browsing sessions.
          </p>
          <Link href="/shop" className="inline-block mt-6">
            <Button variant="primary" size="lg">
              Explore Catalogue
            </Button>
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((product) => {
            const availSizes = product.sizes.filter(
              (s) => !product.outOfStockSizes?.includes(s)
            );
            const selectedSize =
              sizeOverrides[product.id] ?? availSizes[0] ?? product.sizes[0];
            return (
              <div
                key={product.id}
                className="bg-surface border border-border flex flex-col"
              >
                <div className="relative aspect-[4/5] bg-studio overflow-hidden">
                  <Link href={`/product/${product.slug}`} className="block size-full">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="size-full object-cover object-top hover:scale-[1.03] transition-transform duration-500"
                    />
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    className="absolute top-2.5 right-2.5 size-9 rounded-full bg-surface/90 text-ink hover:text-crimson inline-flex items-center justify-center"
                    aria-label={`Remove ${product.name} from wishlist`}
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-terracotta">
                      {product.brand}
                    </p>
                    <Link
                      href={`/product/${product.slug}`}
                      className="text-xs font-medium text-ink hover:text-terracotta line-clamp-1 mt-1"
                    >
                      {product.name}
                    </Link>
                    <div className="mt-2 flex items-baseline gap-2 tabular-price">
                      <span className="text-sm font-bold text-ink">
                        {formatINR(product.price)}
                      </span>
                      <span className="text-xs line-through text-ink-muted">
                        {formatINR(product.mrp)}
                      </span>
                      <span className="text-[11px] font-semibold text-terracotta">
                        ({product.discountPercent}% off)
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-border space-y-2.5">
                    {availSizes.length > 1 && (
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor={`wl-size-${product.id}`}
                          className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted"
                        >
                          Size
                        </label>
                        <select
                          id={`wl-size-${product.id}`}
                          value={selectedSize}
                          onChange={(e) =>
                            setSizeOverrides((prev) => ({
                              ...prev,
                              [product.id]: e.target.value,
                            }))
                          }
                          className="h-8 px-2 border border-border bg-canvas text-xs font-semibold text-ink focus:outline-none focus:border-ink"
                        >
                          {availSizes.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                    <Button
                      variant="primary"
                      size="sm"
                      className="w-full"
                      onClick={() => {
                        addToBag(
                          product.id,
                          selectedSize,
                          product.colors[0]?.name ?? "Default",
                          1
                        );
                        toggleWishlist(product.id);
                      }}
                    >
                      <ShoppingBag className="size-3.5" /> Move To Bag
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Recommendations */}
      <section className="mt-16 pt-12 border-t border-border">
        <div className="flex items-end justify-between mb-7">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-terracotta">
              You May Also Admire
            </p>
            <h2 className="font-editorial text-3xl font-medium text-ink mt-1">
              Bestsellers From Our Houses
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {recommended.map((p) => (
            <ProductCard key={p.id} product={p} compact />
          ))}
        </div>
      </section>
    </div>
  );
}
