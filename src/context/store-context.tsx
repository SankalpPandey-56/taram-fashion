"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useCallback,
} from "react";
import type { BagItem, Product } from "@/types/store";
import { getProductById } from "@/data/products";
import { COUPONS, evaluateCoupon } from "@/data/coupons";

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  tone?: "default" | "success" | "error";
}

interface StoreContextValue {
  hydrated: boolean;
  bag: BagItem[];
  wishlist: string[];
  recentlyViewed: string[];
  appliedCouponCode: string | null;
  miniBagOpen: boolean;
  quickViewProduct: Product | null;
  toasts: ToastMessage[];
  // Bag operations
  addToBag: (productId: string, size: string, color: string, quantity?: number) => void;
  removeFromBag: (productId: string, size: string, color: string) => void;
  updateBagQuantity: (productId: string, size: string, color: string, quantity: number) => void;
  updateBagSize: (productId: string, oldSize: string, newSize: string, color: string) => void;
  clearBag: () => void;
  isInBag: (productId: string, size?: string) => boolean;
  // Wishlist operations
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  // Recently viewed
  recordRecentlyViewed: (productId: string) => void;
  // Coupons
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  // Computed bag totals
  bagCount: number;
  bagMrpTotal: number;
  bagSellingTotal: number;
  bagDiscount: number;
  couponDiscount: number;
  deliveryFee: number;
  finalTotal: number;
  // UI controls
  setMiniBagOpen: (open: boolean) => void;
  setQuickViewProduct: (product: Product | null) => void;
  pushToast: (title: string, description?: string, tone?: ToastMessage["tone"]) => void;
  dismissToast: (id: string) => void;
}

const BAG_KEY = "taram_bag_v1";
const WISHLIST_KEY = "taram_wishlist_v1";
const RECENT_KEY = "taram_recent_v1";
const COUPON_KEY = "taram_coupon_v1";

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [bag, setBag] = useState<BagItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);
  const [appliedCouponCode, setAppliedCouponCode] = useState<string | null>(null);
  const [miniBagOpen, setMiniBagOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Safe client hydration from localStorage
  useEffect(() => {
    try {
      const savedBag = localStorage.getItem(BAG_KEY);
      if (savedBag) {
        const parsed = JSON.parse(savedBag);
        if (Array.isArray(parsed)) setBag(parsed);
      }
      const savedWishlist = localStorage.getItem(WISHLIST_KEY);
      if (savedWishlist) {
        const parsed = JSON.parse(savedWishlist);
        if (Array.isArray(parsed)) setWishlist(parsed);
      }
      const savedRecent = localStorage.getItem(RECENT_KEY);
      if (savedRecent) {
        const parsed = JSON.parse(savedRecent);
        if (Array.isArray(parsed)) setRecentlyViewed(parsed);
      }
      const savedCoupon = localStorage.getItem(COUPON_KEY);
      if (savedCoupon) {
        setAppliedCouponCode(savedCoupon);
      }
    } catch {
      // Ignore storage access errors in private browsing
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(BAG_KEY, JSON.stringify(bag));
    } catch {
      // Ignore quota errors
    }
  }, [bag, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore quota errors
    }
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(recentlyViewed));
    } catch {
      // Ignore quota errors
    }
  }, [recentlyViewed, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      if (appliedCouponCode) {
        localStorage.setItem(COUPON_KEY, appliedCouponCode);
      } else {
        localStorage.removeItem(COUPON_KEY);
      }
    } catch {
      // Ignore quota errors
    }
  }, [appliedCouponCode, hydrated]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (title: string, description?: string, tone: ToastMessage["tone"] = "default") => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, title, description, tone }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3400);
    },
    []
  );

  const addToBag = useCallback(
    (productId: string, size: string, color: string, quantity = 1) => {
      const product = getProductById(productId);
      if (!product) return;
      setBag((prev) => {
        const idx = prev.findIndex(
          (item) =>
            item.productId === productId &&
            item.size === size &&
            item.color === color
        );
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = {
            ...updated[idx],
            quantity: Math.min(10, updated[idx].quantity + quantity),
          };
          return updated;
        }
        return [...prev, { productId, size, color, quantity: Math.min(10, quantity) }];
      });
      pushToast(
        "Added to Shopping Bag",
        `${product.brand} — ${product.name} (${size})`,
        "success"
      );
    },
    [pushToast]
  );

  const removeFromBag = useCallback(
    (productId: string, size: string, color: string) => {
      setBag((prev) =>
        prev.filter(
          (item) =>
            !(
              item.productId === productId &&
              item.size === size &&
              item.color === color
            )
        )
      );
      pushToast("Removed from bag");
    },
    [pushToast]
  );

  const updateBagQuantity = useCallback(
    (productId: string, size: string, color: string, quantity: number) => {
      if (quantity <= 0) {
        removeFromBag(productId, size, color);
        return;
      }
      setBag((prev) =>
        prev.map((item) =>
          item.productId === productId &&
          item.size === size &&
          item.color === color
            ? { ...item, quantity: Math.min(10, quantity) }
            : item
        )
      );
    },
    [removeFromBag]
  );

  const updateBagSize = useCallback(
    (productId: string, oldSize: string, newSize: string, color: string) => {
      if (oldSize === newSize) return;
      setBag((prev) => {
        const target = prev.find(
          (i) => i.productId === productId && i.size === oldSize && i.color === color
        );
        if (!target) return prev;
        const existingNew = prev.find(
          (i) => i.productId === productId && i.size === newSize && i.color === color
        );
        if (existingNew) {
          return prev
            .filter(
              (i) =>
                !(i.productId === productId && i.size === oldSize && i.color === color)
            )
            .map((i) =>
              i.productId === productId && i.size === newSize && i.color === color
                ? { ...i, quantity: Math.min(10, i.quantity + target.quantity) }
                : i
            );
        }
        return prev.map((i) =>
          i.productId === productId && i.size === oldSize && i.color === color
            ? { ...i, size: newSize }
            : i
        );
      });
    },
    []
  );

  const clearBag = useCallback(() => {
    setBag([]);
    setAppliedCouponCode(null);
  }, []);

  const isInBag = useCallback(
    (productId: string, size?: string) => {
      return bag.some(
        (i) => i.productId === productId && (size ? i.size === size : true)
      );
    },
    [bag]
  );

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = getProductById(productId);
      const alreadySaved = wishlist.includes(productId);
      setWishlist((prev) =>
        prev.includes(productId)
          ? prev.filter((id) => id !== productId)
          : [productId, ...prev]
      );
      if (alreadySaved) {
        pushToast("Removed from Wishlist", product?.name);
      } else {
        pushToast("Saved to Wishlist", product?.name, "success");
      }
    },
    [wishlist, pushToast]
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const recordRecentlyViewed = useCallback((productId: string) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((id) => id !== productId);
      return [productId, ...filtered].slice(0, 8);
    });
  }, []);

  const totals = useMemo(() => {
    let count = 0;
    let mrpTotal = 0;
    let sellingTotal = 0;
    for (const item of bag) {
      const product = getProductById(item.productId);
      if (!product) continue;
      count += item.quantity;
      mrpTotal += product.mrp * item.quantity;
      sellingTotal += product.price * item.quantity;
    }
    const bagDiscount = Math.max(0, mrpTotal - sellingTotal);

    let couponDiscount = 0;
    if (appliedCouponCode) {
      const coupon = COUPONS.find((c) => c.code === appliedCouponCode);
      if (coupon) {
        const evaluation = evaluateCoupon(coupon, sellingTotal);
        if (evaluation.applicable) {
          couponDiscount = evaluation.discount;
        }
      }
    }

    const afterCoupon = Math.max(0, sellingTotal - couponDiscount);
    const deliveryFee = sellingTotal === 0 || afterCoupon >= 1999 ? 0 : 99;
    const finalTotal = afterCoupon + deliveryFee;

    return {
      bagCount: count,
      bagMrpTotal: mrpTotal,
      bagSellingTotal: sellingTotal,
      bagDiscount,
      couponDiscount,
      deliveryFee,
      finalTotal,
    };
  }, [bag, appliedCouponCode]);

  const applyCoupon = useCallback(
    (rawCode: string): { ok: boolean; message: string } => {
      const code = rawCode.trim().toUpperCase();
      const coupon = COUPONS.find((c) => c.code === code);
      if (!coupon) {
        pushToast("Invalid Coupon Code", `"${code}" is not a valid TARAM offer.`, "error");
        return { ok: false, message: "Invalid coupon code." };
      }
      const evaluation = evaluateCoupon(coupon, totals.bagSellingTotal);
      if (!evaluation.applicable) {
        const msg = `Add ₹${evaluation.shortfall.toLocaleString("en-IN")} more to unlock ${coupon.code}.`;
        pushToast("Minimum Spend Not Met", msg, "error");
        return { ok: false, message: msg };
      }
      setAppliedCouponCode(coupon.code);
      pushToast(
        `Coupon ${coupon.code} Applied`,
        `You save ₹${evaluation.discount.toLocaleString("en-IN")} on this order.`,
        "success"
      );
      return {
        ok: true,
        message: `Coupon ${coupon.code} applied — saving ₹${evaluation.discount.toLocaleString("en-IN")}.`,
      };
    },
    [totals.bagSellingTotal, pushToast]
  );

  const removeCoupon = useCallback(() => {
    setAppliedCouponCode(null);
    pushToast("Coupon removed");
  }, [pushToast]);

  const value: StoreContextValue = {
    hydrated,
    bag,
    wishlist,
    recentlyViewed,
    appliedCouponCode,
    miniBagOpen,
    quickViewProduct,
    toasts,
    addToBag,
    removeFromBag,
    updateBagQuantity,
    updateBagSize,
    clearBag,
    isInBag,
    toggleWishlist,
    isWishlisted,
    recordRecentlyViewed,
    applyCoupon,
    removeCoupon,
    ...totals,
    setMiniBagOpen,
    setQuickViewProduct,
    pushToast,
    dismissToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
