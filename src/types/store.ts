export type CategorySlug =
  | "men"
  | "women"
  | "kids"
  | "footwear"
  | "watches"
  | "bags"
  | "accessories"
  | "beauty";

export interface ColorVariant {
  name: string;
  hex: string;
  imageIndex?: number;
}

export interface ProductReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  title: string;
  body: string;
  verifiedSize?: string;
  helpfulCount: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: CategorySlug;
  subcategory: string;
  mrp: number;
  price: number;
  discountPercent: number;
  rating: number;
  reviewCount: number;
  images: string[];
  colors: ColorVariant[];
  sizes: string[];
  outOfStockSizes?: string[];
  shortDescription: string;
  description: string;
  material: string;
  care: string[];
  fitNote?: string;
  modelInfo?: string;
  origin: string;
  badges?: Array<"New" | "Bestseller" | "Trending" | "Limited" | "Handcrafted">;
  isTrending?: boolean;
  isNewArrival?: boolean;
  isBestseller?: boolean;
  fitFeedback: {
    trueToSize: number;
    qualityScore: number;
  };
  reviews: ProductReview[];
}

export interface BagItem {
  productId: string;
  size: string;
  color: string;
  quantity: number;
}

export interface Coupon {
  code: string;
  title: string;
  description: string;
  type: "percent" | "flat";
  value: number;
  minSpend: number;
  maxDiscount?: number;
  tag?: string;
}

export interface BrandHouse {
  id: string;
  name: string;
  tagline: string;
  specialty: string;
  image: string;
  categoryFilter: CategorySlug;
}

export interface EditorialCollection {
  id: string;
  slug: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  href: string;
  itemCount: number;
}

export interface DeliveryAddress {
  fullName: string;
  phone: string;
  pincode: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  label: "Home" | "Work";
}

export interface OrderConfirmation {
  orderId: string;
  placedAt: string;
  estimatedDelivery: string;
  deliveryMethod: "standard" | "express";
  paymentMethod: string;
  address: DeliveryAddress;
  items: Array<{
    product: Product;
    size: string;
    color: string;
    quantity: number;
  }>;
  bagTotal: number;
  bagDiscount: number;
  couponCode: string | null;
  couponDiscount: number;
  deliveryFee: number;
  finalTotal: number;
}
