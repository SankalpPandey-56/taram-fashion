import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  PRODUCTS,
  getProductBySlug,
  getSimilarProducts,
} from "@/data/products";
import { ProductDetailClient } from "@/components/product/product-detail-client";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Piece Not Found | TARAM" };
  }
  return {
    title: `${product.name} by ${product.brand} | TARAM`,
    description: product.shortDescription,
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    notFound();
  }
  const similar = getSimilarProducts(product, 4);
  return <ProductDetailClient product={product} similarProducts={similar} />;
}
