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
      className="taram-product-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="taram-product-media">
        <Link
          href={`/product/${product.slug}`}
          className="taram-product-link"
          aria-label={`${product.brand} ${product.name}`}
        >
          <img
            src={product.images[0]}
            alt={`${product.brand} ${product.name}`}
            loading="lazy"
            className={cn(
              "taram-product-img",
              hovered && secondaryImage && "taram-product-img--hidden"
            )}
          />
          {hovered && secondaryImage && (
            <img
              src={secondaryImage}
              alt={`${product.name} alternate view`}
              className="taram-product-img-alt"
            />
          )}
        </Link>

        {product.badges?.[0] && (
          <span
            className={cn(
              "taram-product-badge",
              product.badges[0] === "Handcrafted" || product.badges[0] === "Limited"
                ? "taram-product-badge--slate"
                : product.badges[0] === "New"
                  ? "taram-product-badge--light"
                  : "taram-product-badge--accent"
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
          className={cn("taram-wishlist-btn", wishlisted && "taram-wishlist-btn--active")}
        >
          <Heart
            className={cn("taram-heart-icon", wishlisted && "taram-heart-icon--filled")}
          />
        </button>

        <div className="taram-rating-pill">
          <span>{product.rating.toFixed(1)}</span>
          <Star className="taram-rating-star" />
          <span className="taram-rating-count">| {product.reviewCount}</span>
        </div>

        <div className={cn("taram-quick-bar", hovered && "taram-quick-bar--open")}>
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            className="taram-quick-btn"
          >
            <Eye className="taram-icon-sm" /> Quick view
          </button>
          <button
            type="button"
            onClick={() =>
              addToBag(product.id, defaultSize, product.colors[0]?.name ?? "Default", 1)
            }
            className="taram-quick-btn taram-quick-btn--add"
          >
            <ShoppingBag className="taram-icon-sm" /> Add
          </button>
        </div>
      </div>

      <div className={cn("taram-product-meta", compact && "taram-product-meta--compact")}>
        <div className="taram-product-top">
          <p className="taram-product-brand">{product.brand}</p>
          {product.colors.length > 1 && (
            <div className="taram-color-dots" aria-label="Available colours">
              {product.colors.slice(0, 3).map((c) => (
                <span
                  key={c.name}
                  title={c.name}
                  className="taram-color-dot"
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          )}
        </div>

        <Link href={`/product/${product.slug}`} className="taram-product-title">
          {product.name}
        </Link>

        <div className="taram-price-row">
          <span className="taram-price-now">{formatINR(product.price)}</span>
          {product.mrp > product.price && (
            <>
              <span className="taram-price-mrp">{formatINR(product.mrp)}</span>
              <span className="taram-price-off">{product.discountPercent}% off</span>
            </>
          )}
        </div>

        {offerPrice && !compact && (
          <p className="taram-offer-note">{formatINR(offerPrice)} with bag code</p>
        )}
      </div>
    </article>
  );
}
