import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { CurrencyCode } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function sanitizeFilename(name: string): string {
  const cleaned = name
    .replace(/[^a-zA-Z0-9._-]/g, "_")
    .replace(/_{2,}/g, "_")
    .slice(0, 100);
  return cleaned || "upload.bin";
}

export function generateReferenceId(prefix: "ENQ" | "RFQ"): string {
  const year = new Date().getUTCFullYear();
  const rand = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `AP-${prefix}-${year}-${rand}`;
}

export function splitPhoneNumbers(raw: string): string[] {
  return raw
    .split(/[,;|/]+/)
    .map((part) => part.trim())
    .filter(Boolean);
}

export function buildTelUrl(phone: string): string | null {
  const cleaned = phone.replace(/[^\d+]/g, "");
  return cleaned.replace(/\D/g, "").length >= 8 ? `tel:${cleaned}` : null;
}

export function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime()) || date.getTime() === 0) {
    return "Not yet updated";
  }
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function getCurrencyHint(currency: CurrencyCode): string {
  switch (currency) {
    case "EUR":
      return "Quotation requested in EUR (€)";
    case "INR":
      return "Quotation requested in INR (₹)";
    default:
      return "Quotation requested in USD ($)";
  }
}
