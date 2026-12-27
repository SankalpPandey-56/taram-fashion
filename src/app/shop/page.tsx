import React, { Suspense } from "react";
import type { Metadata } from "next";
import { CatalogueClient } from "@/components/shop/catalogue-client";

export const metadata: Metadata = {
  title: "Catalogue | TARAM Fashion & Lifestyle",
  description:
    "Explore TARAM's curated collection across Men, Women, Kids, Footwear, Watches, Leather Bags, Accessories, and Apothecary Beauty.",
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1400px] px-6 py-16 text-sm text-ink-muted">
          Loading curated catalogue...
        </div>
      }
    >
      <CatalogueClient />
    </Suspense>
  );
}
