import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function calcDiscountPercent(mrp: number, price: number): number {
  if (mrp <= 0 || price >= mrp) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
}

export interface PincodeEstimate {
  valid: boolean;
  city?: string;
  standardDate?: string;
  expressDate?: string;
  codAvailable?: boolean;
  message: string;
}

const PINCODE_PREFIX_CITIES: Record<string, { city: string; days: number }> = {
  "11": { city: "New Delhi", days: 2 },
  "12": { city: "Gurugram / NCR", days: 2 },
  "20": { city: "Noida / NCR", days: 2 },
  "30": { city: "Jaipur", days: 3 },
  "38": { city: "Ahmedabad", days: 3 },
  "40": { city: "Mumbai", days: 2 },
  "41": { city: "Pune", days: 3 },
  "50": { city: "Hyderabad", days: 3 },
  "56": { city: "Bengaluru", days: 2 },
  "60": { city: "Chennai", days: 3 },
  "70": { city: "Kolkata", days: 3 },
  "80": { city: "Patna", days: 4 },
};

function addDaysFormatted(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

export function checkPincodeDelivery(raw: string): PincodeEstimate {
  const clean = raw.replace(/\D/g, "");
  if (!/^[1-8]\d{5}$/.test(clean)) {
    return {
      valid: false,
      message:
        clean.length === 6
          ? `Delivery is currently unavailable for pincode ${clean}. Try a serviceable metro pincode (e.g., 400001 or 560038).`
          : "Enter a valid 6-digit Indian pincode (e.g., 400001 or 560038).",
    };
  }
  const prefix = clean.slice(0, 2);
  const match = PINCODE_PREFIX_CITIES[prefix] ?? { city: "India", days: 4 };
  return {
    valid: true,
    city: match.city,
    standardDate: addDaysFormatted(match.days),
    expressDate: addDaysFormatted(Math.max(1, match.days - 1)),
    codAvailable: true,
    message: `Delivery available to ${match.city} (${clean})`,
  };
}
