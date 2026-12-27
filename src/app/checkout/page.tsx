"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  MapPin,
  Truck,
  CreditCard,
  Smartphone,
  Building2,
  Banknote,
  Info,
  ArrowRight,
  ShoppingBag,
  ShieldCheck,
} from "lucide-react";
import { useStore } from "@/context/store-context";
import { getProductById } from "@/data/products";
import { Button } from "@/components/ui/button";
import { cn, formatINR } from "@/lib/utils";
import type { DeliveryAddress, OrderConfirmation } from "@/types/store";

const PRESET_ADDRESSES: DeliveryAddress[] = [
  {
    fullName: "Aarav Kulkarni",
    phone: "9820411290",
    pincode: "400001",
    addressLine1: "402, Heritage Chambers, Kala Ghoda",
    addressLine2: "Near Jehangir Art Gallery, Fort",
    city: "Mumbai",
    state: "Maharashtra",
    label: "Home",
  },
  {
    fullName: "Aarav Kulkarni",
    phone: "9820411290",
    pincode: "560038",
    addressLine1: "18, 12th Main Road, HAL 2nd Stage",
    addressLine2: "Indiranagar",
    city: "Bengaluru",
    state: "Karnataka",
    label: "Work",
  },
];

type PaymentMode = "upi" | "card" | "netbanking" | "cod";

export default function CheckoutPage() {
  const {
    hydrated,
    bag,
    bagMrpTotal,
    bagSellingTotal,
    bagDiscount,
    appliedCouponCode,
    couponDiscount,
    deliveryFee: baseDeliveryFee,
    clearBag,
  } = useStore();

  const [addressMode, setAddressMode] = useState<"preset-0" | "preset-1" | "custom">(
    "preset-0"
  );
  const [customAddress, setCustomAddress] = useState<DeliveryAddress>({
    fullName: "",
    phone: "",
    pincode: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    label: "Home",
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const [deliveryMethod, setDeliveryMethod] = useState<"standard" | "express">(
    "standard"
  );
  const [paymentMode, setPaymentMode] = useState<PaymentMode>("upi");
  const [upiId, setUpiId] = useState("aarav@okhdfcbank");
  const [cardLast4, setCardLast4] = useState("4242");
  const [bankName, setBankName] = useState("HDFC Bank");

  const [confirmedOrder, setConfirmedOrder] = useState<OrderConfirmation | null>(null);

  const activeAddress =
    addressMode === "preset-0"
      ? PRESET_ADDRESSES[0]
      : addressMode === "preset-1"
        ? PRESET_ADDRESSES[1]
        : customAddress;

  const shippingCost = deliveryMethod === "express" ? 149 : baseDeliveryFee;
  const grandTotal =
    Math.max(0, bagSellingTotal - couponDiscount) + shippingCost;

  const validateAndPlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};

    if (addressMode === "custom") {
      if (!customAddress.fullName.trim()) errs.fullName = "Full name is required.";
      if (!/^\d{10}$/.test(customAddress.phone.replace(/\D/g, "")))
        errs.phone = "Enter a valid 10-digit mobile number.";
      if (!/^\d{6}$/.test(customAddress.pincode.replace(/\D/g, "")))
        errs.pincode = "Enter a valid 6-digit Indian pincode.";
      if (!customAddress.addressLine1.trim())
        errs.addressLine1 = "Street address is required.";
      if (!customAddress.city.trim()) errs.city = "City is required.";
      if (!customAddress.state.trim()) errs.state = "State is required.";
    }

    if (paymentMode === "upi" && !upiId.includes("@")) {
      errs.upi = "Enter a valid demo UPI handle (e.g., name@okhdfcbank).";
    }

    if (Object.keys(errs).length > 0) {
      setFormErrors(errs);
      return;
    }

    setFormErrors({});

    const orderItems = bag
      .map((item) => {
        const product = getProductById(item.productId);
        return product ? { ...item, product } : null;
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));

    const deliveryDate = new Date();
    deliveryDate.setDate(
      deliveryDate.getDate() + (deliveryMethod === "express" ? 2 : 4)
    );

    const paymentLabels: Record<PaymentMode, string> = {
      upi: `UPI (${upiId}) — Demo`,
      card: `Card ending in ${cardLast4 || "4242"} — Demo`,
      netbanking: `NetBanking (${bankName}) — Demo`,
      cod: "Cash on Delivery — Demo",
    };

    const confirmation: OrderConfirmation = {
      orderId: `TRM-2026-${Math.floor(100000 + Math.random() * 900000)}`,
      placedAt: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
      estimatedDelivery: deliveryDate.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "short",
      }),
      deliveryMethod,
      paymentMethod: paymentLabels[paymentMode],
      address: activeAddress,
      items: orderItems,
      bagTotal: bagMrpTotal,
      bagDiscount,
      couponCode: couponDiscount > 0 ? appliedCouponCode : null,
      couponDiscount,
      deliveryFee: shippingCost,
      finalTotal: grandTotal,
    };

    setConfirmedOrder(confirmation);
    clearBag();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ================= ORDER CONFIRMATION SCREEN =================
  if (confirmedOrder) {
    return (
      <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-10 py-10 lg:py-14">
        {/* Stepper Complete */}
        <div className="pb-6 mb-8 border-b border-border flex items-center gap-3 sm:gap-5 text-xs uppercase tracking-[0.14em]">
          <span className="text-sage font-semibold">01. Shopping Bag</span>
          <span className="text-border-strong">/</span>
          <span className="text-sage font-semibold">02. Delivery &amp; Payment</span>
          <span className="text-border-strong">/</span>
          <span className="font-bold text-ink border-b-2 border-sage pb-1">
            03. Confirmation
          </span>
        </div>

        <div className="rounded-2xl bg-surface border border-border p-7 sm:p-10 space-y-8">
          <div className="text-center max-w-lg mx-auto">
            <div className="size-14 bg-sage-soft text-sage mx-auto flex items-center justify-center mb-4">
              <CheckCircle2 className="size-7" />
            </div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-sage">
              Demo Order Confirmed
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-medium text-ink mt-2">
              Thank You for Your Order
            </h1>
            <p className="text-sm text-ink-secondary mt-3 leading-relaxed">
              Reference{" "}
              <strong className="text-ink tracking-[0.06em]">
                {confirmedOrder.orderId}
              </strong>{" "}
              placed on {confirmedOrder.placedAt}. This is a frontend demonstration
              confirmation—no real payment was processed or shipment scheduled.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-4 p-5 bg-canvas border border-border text-xs">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-muted">
                Estimated Delivery
              </p>
              <p className="font-semibold text-ink mt-1.5">
                {confirmedOrder.estimatedDelivery}
              </p>
              <p className="text-ink-muted mt-0.5">
                {confirmedOrder.deliveryMethod === "express"
                  ? "Priority Air Express Courier"
                  : "Standard Insured Courier"}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-muted">
                Shipping Address
              </p>
              <p className="font-semibold text-ink mt-1.5">
                {confirmedOrder.address.fullName}
              </p>
              <p className="text-ink-muted mt-0.5">
                {confirmedOrder.address.addressLine1}, {confirmedOrder.address.city}{" "}
                {confirmedOrder.address.pincode}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-muted">
                Payment Selection
              </p>
              <p className="font-semibold text-ink mt-1.5">
                {confirmedOrder.paymentMethod}
              </p>
              <p className="text-sage font-semibold mt-0.5 tabular-price">
                Total: {formatINR(confirmedOrder.finalTotal)}
              </p>
            </div>
          </div>

          {/* Receipt Items */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-ink-muted mb-3">
              Order Summary ({confirmedOrder.items.length}{" "}
              {confirmedOrder.items.length === 1 ? "line" : "lines"})
            </h2>
            <ul className="divide-y divide-border border-y border-border">
              {confirmedOrder.items.map((item) => (
                <li
                  key={`${item.product.id}-${item.size}-${item.color}`}
                  className="py-4 flex items-center gap-4"
                >
                  <div className="w-14 h-[70px] bg-studio shrink-0 overflow-hidden">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="size-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-terracotta">
                      {item.product.brand}
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-ink truncate">
                      {item.product.name}
                    </p>
                    <p className="text-xs text-ink-muted mt-0.5">
                      Size: {item.size} &bull; {item.color} &bull; Qty: {item.quantity}
                    </p>
                  </div>
                  <p className="text-sm font-bold text-ink tabular-price">
                    {formatINR(item.product.price * item.quantity)}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link href="/shop">
              <Button variant="primary" size="lg">
                Continue Exploring TARAM <ArrowRight className="size-4" />
              </Button>
            </Link>
            <Link href="/">
              <Button variant="outline" size="lg">
                Return To Storefront
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 py-8 lg:py-12">
      {/* Stepper */}
      <div className="pb-6 mb-6 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3 sm:gap-5 text-xs uppercase tracking-[0.14em]">
          <Link href="/bag" className="text-sage font-semibold hover:underline">
            01. Shopping Bag
          </Link>
          <span className="text-border-strong">/</span>
          <span className="font-bold text-ink border-b-2 border-terracotta pb-1">
            02. Delivery &amp; Payment
          </span>
          <span className="text-border-strong">/</span>
          <span className="text-ink-muted">03. Confirmation</span>
        </div>
        <Link
          href="/bag"
          className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary hover:text-ink"
        >
          Back to Bag
        </Link>
      </div>

      {/* Clear Demo Disclosure */}
      <div className="mb-8 rounded-2xl p-4 bg-slate-light border border-slate/20 flex items-start gap-3 text-xs text-slate">
        <Info className="size-4 shrink-0 mt-0.5" />
        <p>
          <strong>Frontend E-commerce Demonstration:</strong> This checkout flow
          simulates address, courier, and payment selection for preview purposes. No
          real payment is charged and no personal data leaves your browser.
        </p>
      </div>

      {!hydrated ? (
        <div className="py-16 text-center text-sm text-ink-muted">
          Preparing checkout...
        </div>
      ) : bag.length === 0 ? (
        <div className="my-10 bg-surface border border-border p-12 text-center max-w-lg mx-auto">
          <ShoppingBag className="size-8 text-ink-muted mx-auto mb-4" />
          <h1 className="font-editorial text-3xl text-ink">
            No items ready for checkout
          </h1>
          <p className="text-xs text-ink-muted mt-2">
            Add at least one piece to your shopping bag before proceeding to checkout.
          </p>
          <Link href="/shop" className="inline-block mt-6">
            <Button variant="primary" size="md">
              Browse Catalogue
            </Button>
          </Link>
        </div>
      ) : (
        <form
          onSubmit={validateAndPlaceOrder}
          noValidate
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
        >
          {/* LEFT: Address + Delivery + Payment */}
          <div className="lg:col-span-8 space-y-8">
            {/* 1. Delivery Address */}
            <section className="rounded-2xl bg-surface border border-border p-6 space-y-5">
              <div className="flex items-center gap-2.5 pb-3 border-b border-border">
                <MapPin className="size-4 text-terracotta" />
                <h1 className="font-editorial text-2xl sm:text-3xl font-medium text-ink">
                  1. Delivery Address
                </h1>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                {PRESET_ADDRESSES.map((addr, idx) => {
                  const id = idx === 0 ? "preset-0" : "preset-1";
                  const active = addressMode === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setAddressMode(id)}
                      className={cn(
                        "p-4 border text-left transition-colors",
                        active
                          ? "border-ink bg-canvas"
                          : "border-border hover:border-ink/50"
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-ink">
                          {addr.fullName}
                        </span>
                        <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] bg-studio text-ink-secondary">
                          {addr.label}
                        </span>
                      </div>
                      <p className="text-xs text-ink-secondary mt-2 leading-relaxed">
                        {addr.addressLine1}, {addr.addressLine2}
                        <br />
                        {addr.city}, {addr.state} — {addr.pincode}
                      </p>
                      <p className="text-[11px] text-ink-muted mt-1.5 tabular-price">
                        Mobile: +91 {addr.phone}
                      </p>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setAddressMode("custom")}
                className={cn(
                  "w-full p-3.5 border border-dashed text-xs font-semibold uppercase tracking-[0.14em] transition-colors",
                  addressMode === "custom"
                    ? "border-ink bg-canvas text-ink"
                    : "border-border-strong text-ink-secondary hover:border-ink hover:text-ink"
                )}
              >
                + Enter a New Delivery Address
              </button>

              {addressMode === "custom" && (
                <div className="grid sm:grid-cols-2 gap-4 pt-2">
                  <Field
                    label="Full Name *"
                    value={customAddress.fullName}
                    onChange={(v) => setCustomAddress((p) => ({ ...p, fullName: v }))}
                    error={formErrors.fullName}
                    placeholder="e.g. Priya Sharma"
                  />
                  <Field
                    label="10-Digit Mobile *"
                    value={customAddress.phone}
                    onChange={(v) => setCustomAddress((p) => ({ ...p, phone: v }))}
                    error={formErrors.phone}
                    placeholder="9876543210"
                  />
                  <Field
                    label="Pincode *"
                    value={customAddress.pincode}
                    onChange={(v) => setCustomAddress((p) => ({ ...p, pincode: v }))}
                    error={formErrors.pincode}
                    placeholder="400001"
                  />
                  <Field
                    label="City *"
                    value={customAddress.city}
                    onChange={(v) => setCustomAddress((p) => ({ ...p, city: v }))}
                    error={formErrors.city}
                    placeholder="Mumbai"
                  />
                  <div className="sm:col-span-2">
                    <Field
                      label="Flat / House No., Building, Street *"
                      value={customAddress.addressLine1}
                      onChange={(v) =>
                        setCustomAddress((p) => ({ ...p, addressLine1: v }))
                      }
                      error={formErrors.addressLine1}
                      placeholder="14B, Pali Hill Road, Bandra West"
                    />
                  </div>
                  <Field
                    label="Landmark (Optional)"
                    value={customAddress.addressLine2}
                    onChange={(v) =>
                      setCustomAddress((p) => ({ ...p, addressLine2: v }))
                    }
                    placeholder="Near Carter Road"
                  />
                  <Field
                    label="State *"
                    value={customAddress.state}
                    onChange={(v) => setCustomAddress((p) => ({ ...p, state: v }))}
                    error={formErrors.state}
                    placeholder="Maharashtra"
                  />
                </div>
              )}
            </section>

            {/* 2. Delivery Speed */}
            <section className="rounded-2xl bg-surface border border-border p-6 space-y-4">
              <div className="flex items-center gap-2.5 pb-3 border-b border-border">
                <Truck className="size-4 text-terracotta" />
                <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-ink">
                  2. Delivery Options
                </h2>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                <label
                  className={cn(
                    "p-4 border cursor-pointer transition-colors flex items-start gap-3",
                    deliveryMethod === "standard"
                      ? "border-ink bg-canvas"
                      : "border-border hover:border-ink/50"
                  )}
                >
                  <input
                    type="radio"
                    name="delivery"
                    checked={deliveryMethod === "standard"}
                    onChange={() => setDeliveryMethod("standard")}
                    className="mt-1 accent-ink"
                  />
                  <div className="flex-1 text-xs">
                    <div className="flex justify-between font-bold text-ink">
                      <span>Standard Insured Delivery</span>
                      <span className="text-sage tabular-price">
                        {baseDeliveryFee === 0 ? "Free" : formatINR(baseDeliveryFee)}
                      </span>
                    </div>
                    <p className="text-ink-muted mt-1">
                      Estimated arrival in 3–4 business days via BlueDart / Delhivery.
                    </p>
                  </div>
                </label>

                <label
                  className={cn(
                    "p-4 border cursor-pointer transition-colors flex items-start gap-3",
                    deliveryMethod === "express"
                      ? "border-ink bg-canvas"
                      : "border-border hover:border-ink/50"
                  )}
                >
                  <input
                    type="radio"
                    name="delivery"
                    checked={deliveryMethod === "express"}
                    onChange={() => setDeliveryMethod("express")}
                    className="mt-1 accent-ink"
                  />
                  <div className="flex-1 text-xs">
                    <div className="flex justify-between font-bold text-ink">
                      <span>Priority Air Express</span>
                      <span className="tabular-price">₹149</span>
                    </div>
                    <p className="text-ink-muted mt-1">
                      Dispatched same day; arrives within 1–2 business days across metros.
                    </p>
                  </div>
                </label>
              </div>
            </section>

            {/* 3. Payment Method Selection */}
            <section className="rounded-2xl bg-surface border border-border p-6 space-y-5">
              <div className="flex items-center gap-2.5 pb-3 border-b border-border">
                <CreditCard className="size-4 text-terracotta" />
                <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-ink">
                  3. Payment Method (Demo)
                </h2>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { id: "upi", label: "UPI", icon: Smartphone },
                  { id: "card", label: "Card", icon: CreditCard },
                  { id: "netbanking", label: "NetBanking", icon: Building2 },
                  { id: "cod", label: "Cash on Delivery", icon: Banknote },
                ].map((pm) => {
                  const Icon = pm.icon;
                  const active = paymentMode === pm.id;
                  return (
                    <button
                      key={pm.id}
                      type="button"
                      onClick={() => setPaymentMode(pm.id as PaymentMode)}
                      className={cn(
                        "p-3.5 border text-xs font-semibold flex flex-col items-center gap-2 transition-colors",
                        active
                          ? "border-ink bg-slate text-surface"
                          : "border-border bg-canvas text-ink hover:border-ink"
                      )}
                    >
                      <Icon className="size-4" />
                      <span>{pm.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="p-4 bg-canvas border border-border text-xs">
                {paymentMode === "upi" && (
                  <div className="space-y-2.5">
                    <label
                      htmlFor="demo-upi"
                      className="block font-semibold text-ink"
                    >
                      UPI Handle (Google Pay / PhonePe / BHIM)
                    </label>
                    <input
                      id="demo-upi"
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      className="w-full max-w-sm h-10 px-3 bg-surface border border-border text-xs text-ink focus:outline-none focus:border-ink"
                    />
                    {formErrors.upi && (
                      <p className="text-crimson">{formErrors.upi}</p>
                    )}
                    <p className="text-ink-muted">
                      Simulated UPI verification — no real collect request is sent.
                    </p>
                  </div>
                )}

                {paymentMode === "card" && (
                  <div className="grid sm:grid-cols-2 gap-3 max-w-lg">
                    <div className="sm:col-span-2">
                      <label className="block font-semibold text-ink mb-1">
                        Demo Card Ending Digits (Do not enter real card details)
                      </label>
                      <input
                        type="text"
                        maxLength={4}
                        value={cardLast4}
                        onChange={(e) =>
                          setCardLast4(e.target.value.replace(/\D/g, ""))
                        }
                        className="w-full h-10 px-3 bg-surface border border-border text-xs text-ink tabular-price focus:outline-none focus:border-ink"
                      />
                    </div>
                    <p className="sm:col-span-2 text-ink-muted">
                      Demo simulation only — real card numbers are never collected or
                      transmitted.
                    </p>
                  </div>
                )}

                {paymentMode === "netbanking" && (
                  <div className="space-y-2">
                    <label
                      htmlFor="demo-bank"
                      className="block font-semibold text-ink"
                    >
                      Select Indian Bank (Demo)
                    </label>
                    <select
                      id="demo-bank"
                      value={bankName}
                      onChange={(e) => setBankName(e.target.value)}
                      className="w-full max-w-sm h-10 px-3 bg-surface border border-border text-xs font-medium text-ink focus:outline-none focus:border-ink"
                    >
                      <option>HDFC Bank</option>
                      <option>ICICI Bank</option>
                      <option>State Bank of India</option>
                      <option>Axis Bank</option>
                      <option>Kotak Mahindra Bank</option>
                    </select>
                  </div>
                )}

                {paymentMode === "cod" && (
                  <p className="text-ink-secondary leading-relaxed">
                    Pay via cash or UPI QR upon doorstep delivery. Available for orders
                    under ₹50,000 across serviceable Indian pincodes.
                  </p>
                )}
              </div>
            </section>
          </div>

          {/* RIGHT: Sticky Order Summary */}
          <aside className="lg:col-span-4 rounded-2xl bg-surface border border-border p-6 space-y-5 lg:sticky lg:top-24">
            <h2 className="font-editorial text-2xl font-medium text-ink pb-3 border-b border-border">
              Order Summary
            </h2>

            <ul className="space-y-3 max-h-[260px] overflow-y-auto pr-1">
              {bag.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                return (
                  <li
                    key={`${item.productId}-${item.size}-${item.color}`}
                    className="flex items-center gap-3 text-xs"
                  >
                    <div className="w-12 h-15 bg-studio shrink-0 overflow-hidden">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="size-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-ink truncate">
                        {product.name}
                      </p>
                      <p className="text-[11px] text-ink-muted">
                        {item.size} &bull; Qty {item.quantity}
                      </p>
                    </div>
                    <p className="font-bold text-ink tabular-price">
                      {formatINR(product.price * item.quantity)}
                    </p>
                  </li>
                );
              })}
            </ul>

            <dl className="pt-4 border-t border-border space-y-2 text-xs tabular-price">
              <div className="flex justify-between text-ink-secondary">
                <dt>Bag Total (MRP)</dt>
                <dd>{formatINR(bagMrpTotal)}</dd>
              </div>
              <div className="flex justify-between text-sage font-medium">
                <dt>Bag Discount</dt>
                <dd>- {formatINR(bagDiscount)}</dd>
              </div>
              {couponDiscount > 0 && (
                <div className="flex justify-between text-sage font-medium">
                  <dt>Coupon ({appliedCouponCode})</dt>
                  <dd>- {formatINR(couponDiscount)}</dd>
                </div>
              )}
              <div className="flex justify-between text-ink-secondary">
                <dt>Delivery ({deliveryMethod})</dt>
                <dd>{shippingCost === 0 ? "Free" : formatINR(shippingCost)}</dd>
              </div>
              <div className="pt-3 border-t border-border flex justify-between text-base font-bold text-ink">
                <dt>Payable Amount</dt>
                <dd>{formatINR(grandTotal)}</dd>
              </div>
            </dl>

            <Button type="submit" variant="primary" size="lg" className="w-full h-12">
              Place Demo Order ({formatINR(grandTotal)})
            </Button>

            <div className="flex items-center justify-center gap-2 text-[11px] text-ink-muted">
              <ShieldCheck className="size-4 text-sage" />
              <span>Demo storefront — no real charge occurs</span>
            </div>
          </aside>
        </form>
      )}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  error,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  error?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-secondary mb-1.5">
        {label}
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        className={cn(
          "w-full h-10 px-3 bg-canvas border text-xs text-ink focus:outline-none focus:border-ink",
          error ? "border-crimson" : "border-border"
        )}
      />
      {error && (
        <p role="alert" className="mt-1 text-[11px] text-crimson">
          {error}
        </p>
      )}
    </div>
  );
}
