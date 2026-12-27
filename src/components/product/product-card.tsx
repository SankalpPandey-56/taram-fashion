"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Heart, Eye, Star, ShoppingBag } from "lucide-react";
import type { Product } from "@/types/store";
import { useStore } from "@/context/store-context";
import { cn, formatINR } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

export function ProductCard({ product, compact = false }: ProductCardProps) {
  const { isWishlisted, toggleWishlist, setQuickViewProduct, addToBag } = useStore();
  const [hovered, setHovered] = useState(false);

  const wishlisted = isWishlisted(product.id);
  const secondaryImage = product.images[1];
  const defaultSize =
    product.sizes.find((s) => !product.outOfStockSizes?.includes(s)) ??
    product.sizes[0];
  const offerPrice =
    product.price >= 2499
      ? Math.max(product.price - Math.min(Math.round(product.price * 0.2), 1200), 0)
      : product.price >= 1999
        ? product.price - 500
        : null;

  return (
    <article
      className="taram-card-elevate group relative flex flex-col rounded-2xl overflow-hidden bg-surface border border-border/80 hover:border-border-strong"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* 4:5 Studio Portrait Frame */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-studio">
        <Link
          href={`/product/${product.slug}`}
          className="block size-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
          aria-label={`${product.brand} ${product.name}`}
        >
          <img
            src={product.images[0]}
            alt={`${product.brand} ${product.name}`}
            loading="lazy"
            className={cn(
              "size-full object-cover object-top transition-all duration-500 ease-[var(--ease-out-expo)]",
              hovered && secondaryImage
                ? "opacity-0 scale-[1.03]"
                : "opacity-100 group-hover:scale-[1.04]"
            )}
          />
          {hovered && secondaryImage && (
            <img
              src={secondaryImage}
              alt={`${product.name} alternate view`}
              className="absolute inset-0 size-full object-cover object-top scale-[1.03] transition-opacity duration-300"
            />
          )}
        </Link>

        {/* Top-Left Minimal Badge */}
        {product.badges?.[0] && (
          <span
            className={cn(
              "pointer-events-none absolute top-3 left-3 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em]",
              product.badges[0] === "Handcrafted" || product.badges[0] === "Limited"
                ? "bg-slate text-surface"
                : product.badges[0] === "New"
                  ? "bg-surface/95 text-ink border border-border"
                  : "bg-terracotta text-surface"
            )}
          >
            {product.badges[0]}
          </span>
        )}

        {/* Top-Right Discreet Wishlist Toggle */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label={wishlisted ? "Remove from wishlist" : "Save to wishlist"}
          aria-pressed={wishlisted}
          className={cn(
            "absolute top-2.5 right-2.5 size-9 rounded-full inline-flex items-center justify-center transition-all duration-150 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            wishlisted
              ? "bg-surface text-terracotta shadow-sm"
              : "bg-surface/85 text-ink hover:bg-surface"
          )}
        >
          <Heart
            className={cn("size-4 transition-transform", wishlisted && "fill-current scale-110")}
          />
        </button>

        {/* Bottom-Left Rating Pill */}
        <div className="pointer-events-none absolute bottom-2.5 left-2.5 rounded-full inline-flex items-center gap-1 px-2.5 py-0.5 bg-surface/92 backdrop-blur-xs text-[11px] font-semibold text-ink tabular-price">
          <span>{product.rating.toFixed(1)}</span>
          <Star className="size-3 fill-sage text-sage" />
          <span className="text-ink-muted font-normal">| {product.reviewCount}</span>
        </div>

        {/* Desktop Hover Quick Actions Bar */}
        <div
          className={cn(
            "hidden sm:grid grid-cols-2 absolute inset-x-2.5 bottom-2.5 rounded-xl overflow-hidden bg-surface/95 backdrop-blur-sm border border-border shadow-md transition-all duration-300 ease-[var(--ease-out-expo)]",
            hovered
              ? "translate-y-0 opacity-100"
              : "translate-y-3 opacity-0 pointer-events-none"
          )}
        >
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            className="h-10 inline-flex items-center justify-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink hover:bg-studio transition-colors border-r border-border"
          >
            <Eye className="size-3.5" /> Quick View
          </button>
          <button
            type="button"
            onClick={() =>
              addToBag(product.id, defaultSize, product.colors[0]?.name ?? "Default", 1)
            }
            className="h-10 inline-flex items-center justify-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink hover:bg-ink hover:text-surface transition-colors"
          >
            <ShoppingBag className="size-3.5" /> Quick Add
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className={cn("flex flex-col flex-1 p-3.5", compact && "p-3")}>
        <div className="flex items-center justify-between gap-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-terracotta truncate">
            {product.brand}
          </p>
          {/* Color Swatches */}
          {product.colors.length > 1 && (
            <div className="flex items-center gap-1 shrink-0" aria-label="Available colours">
              {product.colors.slice(0, 3).map((c) => (
                <span
                  key={c.name}
                  title={c.name}
                  className="size-2.5 rounded-full border border-ink/20"
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          )}
        </div>

        <Link
          href={`/product/${product.slug}`}
          className="mt-1 text-[13px] font-medium text-ink leading-snug line-clamp-1 hover:text-terracotta transition-colors"
        >
          {product.name}
        </Link>

        {/* Pricing Hierarchy (INR Tabular Numerals) */}
        <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 tabular-price">
          <span className="text-sm font-bold text-ink">{formatINR(product.price)}</span>
          {product.mrp > product.price && (
            <>
              <span className="text-xs line-through text-ink-muted">
                {formatINR(product.mrp)}
              </span>
              <span className="text-[11px] font-semibold text-terracotta">
                ({product.discountPercent}% off)
              </span>
            </>
          )}
        </div>

        {offerPrice && !compact && (
          <p className="mt-1 text-[11px] font-medium text-sage tabular-price">
            Offer Price {formatINR(offerPrice)} with code
          </p>
        )}
      </div>
    </article>
  );
}
