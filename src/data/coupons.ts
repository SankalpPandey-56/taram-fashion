import type { Coupon } from "@/types/store";

export const COUPONS: Coupon[] = [
  {
    code: "TARAM20",
    title: "20% Off First Atelier Order",
    description: "Save 20% up to ₹1,200 on orders of ₹2,499 and above.",
    type: "percent",
    value: 20,
    minSpend: 2499,
    maxDiscount: 1200,
    tag: "BEST VALUE",
  },
  {
    code: "FIRST500",
    title: "Flat ₹500 Off",
    description: "Instant ₹500 savings on orders above ₹1,999 across all houses.",
    type: "flat",
    value: 500,
    minSpend: 1999,
    tag: "POPULAR",
  },
  {
    code: "FESTIVE15",
    title: "15% Seasonal Privilege",
    description: "Extra 15% off up to ₹2,000 on orders of ₹4,999 and above.",
    type: "percent",
    value: 15,
    minSpend: 4999,
    maxDiscount: 2000,
    tag: "SEASONAL",
  },
  {
    code: "WELCOME250",
    title: "Flat ₹250 Welcome Credit",
    description: "Applicable on orders of ₹1,199 or more. No brand exclusions.",
    type: "flat",
    value: 250,
    minSpend: 1199,
  },
];

export function evaluateCoupon(coupon: Coupon, subtotal: number): {
  applicable: boolean;
  discount: number;
  shortfall: number;
} {
  if (subtotal < coupon.minSpend) {
    return {
      applicable: false,
      discount: 0,
      shortfall: coupon.minSpend - subtotal,
    };
  }
  const rawDiscount =
    coupon.type === "flat"
      ? coupon.value
      : Math.round((subtotal * coupon.value) / 100);
  const discount = coupon.maxDiscount
    ? Math.min(rawDiscount, coupon.maxDiscount)
    : rawDiscount;
  return {
    applicable: true,
    discount: Math.min(discount, subtotal),
    shortfall: 0,
  };
}
