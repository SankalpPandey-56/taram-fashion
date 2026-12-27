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
      className="taram-product-card group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="taram-product-media">
        <Link
          href={`/product/${product.slug}`}
          className="block size-full"
          aria-label={`${product.brand} ${product.name}`}
        >
          <img
            src={product.images[0]}
            alt={`${product.brand} ${product.name}`}
            loading="lazy"
            className={cn(
              "size-full object-cover object-top transition-all duration-500 ease-[var(--taram-ease-out)]",
              hovered && secondaryImage
                ? "opacity-0 scale-[1.03]"
                : "opacity-100 group-hover:scale-[1.03]"
            )}
          />
          {hovered && secondaryImage && (
            <img
              src={secondaryImage}
              alt={`${product.name} alternate view`}
              className="absolute inset-0 size-full object-cover object-top scale-[1.03]"
            />
          )}
        </Link>

        {product.badges?.[0] && (
          <span
            className={cn(
              "taram-product-badge",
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

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label={wishlisted ? "Remove from wishlist" : "Save to wishlist"}
          aria-pressed={wishlisted}
          className={cn("taram-wishlist-btn", wishlisted && "text-terracotta")}
        >
          <Heart className={cn("size-4", wishlisted && "fill-current")} />
        </button>

        <div className="taram-rating-pill">
          <span>{product.rating.toFixed(1)}</span>
          <Star className="size-3 fill-sage text-sage" />
          <span className="text-ink-muted font-normal">| {product.reviewCount}</span>
        </div>

        <div
          className={cn(
            "taram-quick-bar",
            hovered
              ? "translate-y-0 opacity-100"
              : "translate-y-2 opacity-0 pointer-events-none"
          )}
        >
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            className="h-10 inline-flex items-center justify-center gap-1.5 text-xs font-medium text-ink hover:bg-studio transition-colors border-r border-border"
          >
            <Eye className="size-3.5" /> Quick view
          </button>
          <button
            type="button"
            onClick={() =>
              addToBag(product.id, defaultSize, product.colors[0]?.name ?? "Default", 1)
            }
            className="h-10 inline-flex items-center justify-center gap-1.5 text-xs font-medium text-ink hover:bg-ink hover:text-surface transition-colors"
          >
            <ShoppingBag className="size-3.5" /> Add
          </button>
        </div>
      </div>

      <div className={cn("taram-product-meta", compact && "p-3")}>
        <div className="flex items-center justify-between gap-2">
          <p className="text-[13px] font-medium text-terracotta truncate">
            {product.brand}
          </p>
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
          className="mt-1 text-sm font-medium text-ink leading-snug line-clamp-1 hover:text-terracotta transition-colors"
        >
          {product.name}
        </Link>

        <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 tabular-price">
          <span className="text-sm font-semibold text-ink">{formatINR(product.price)}</span>
          {product.mrp > product.price && (
            <>
              <span className="text-[13px] line-through text-ink-muted">
                {formatINR(product.mrp)}
              </span>
              <span className="text-[13px] font-medium text-terracotta">
                {product.discountPercent}% off
              </span>
            </>
          )}
        </div>

        {offerPrice && !compact && (
          <p className="mt-1 text-[13px] text-sage tabular-price">
            {formatINR(offerPrice)} with bag code
          </p>
        )}
      </div>
    </article>
  );
}
