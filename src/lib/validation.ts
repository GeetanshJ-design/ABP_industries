import { z } from "zod";
import { ProductCategorySlug } from "./types";

export const PRODUCT_CATEGORY_SLUGS = [
  "silicone-shoe-logos",
  "rubber-shoe-stickers",
  "3d-silicone-labels",
  "custom-footwear-branding-logos",
  "sandal-branding-stickers",
  "slipper-rubber-logos",
  "sports-footwear-logos",
  "customized-moulded-labels",
] as const satisfies readonly ProductCategorySlug[];

export const contactEnquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  companyName: z
    .string()
    .trim()
    .min(2, "Please enter your company name.")
    .max(160),
  businessEmail: z
    .string()
    .trim()
    .email("Please enter a valid business email address.")
    .max(160),
  country: z.string().trim().min(2, "Please select or enter your country.").max(100),
  whatsappNumber: z
    .string()
    .trim()
    .min(6, "Please enter a valid WhatsApp number with country code.")
    .max(40),
  productInterestedIn: z
    .string()
    .trim()
    .min(2, "Please select the product you are interested in.")
    .max(160),
  estimatedOrderQuantity: z
    .string()
    .trim()
    .min(1, "Please provide an estimated order quantity.")
    .max(80),
  message: z
    .string()
    .trim()
    .min(10, "Please include a brief message about your requirements.")
    .max(3000),
});

export const rfqSubmissionSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required.").max(120),
  companyName: z.string().trim().min(2, "Company name is required.").max(160),
  businessEmail: z
    .string()
    .trim()
    .email("Please enter a valid business email address.")
    .max(160),
  country: z.string().trim().min(2, "Country is required.").max(100),
  whatsappNumber: z
    .string()
    .trim()
    .min(6, "WhatsApp number is required.")
    .max(40),
  selectedProducts: z
    .array(z.string().trim().min(1).max(160))
    .min(1, "Please select at least one product or category."),
  requiredQuantity: z
    .string()
    .trim()
    .min(1, "Required quantity is required.")
    .max(80),
  dimensions: z
    .string()
    .trim()
    .min(1, "Please specify target dimensions (e.g., 45mm x 18mm x 2mm).")
    .max(160),
  material: z.string().trim().min(2, "Please select a material.").max(120),
  currencyPreference: z.enum(["USD", "EUR", "INR"]).default("USD"),
  customizationRequirements: z
    .string()
    .trim()
    .min(10, "Please describe your colours, finish, and customization needs.")
    .max(4000),
});

export const productInputSchema = z.object({
  name: z.string().trim().min(3, "Product name is required.").max(160),
  slug: z.string().trim().max(160).optional(),
  category: z.enum(PRODUCT_CATEGORY_SLUGS),
  shortDescription: z
    .string()
    .trim()
    .min(10, "Short description is required.")
    .max(400),
  fullDescription: z
    .string()
    .trim()
    .min(10, "Full description is required.")
    .max(3000),
  material: z.string().trim().min(2, "Material is required.").max(160),
  finishOptions: z.array(z.string().trim().min(1)).default([]),
  customizationOptions: z.array(z.string().trim().min(1)).default([]),
  typicalApplications: z.array(z.string().trim().min(1)).default([]),
  imageUrl: z
    .string()
    .trim()
    .min(1, "Product image URL is required.")
    .refine(
      (val) => val.startsWith("/") || val.startsWith("https://") || val.startsWith("http://"),
      "Image URL must be a valid relative or HTTP(S) path."
    ),
  gallery: z.array(z.string().trim()).default([]),
  moqNote: z.string().trim().max(120).default("[EDITABLE: Insert MOQ per design/color]"),
  dimensionsNote: z.string().trim().max(120).default("Custom dimensions to drawing"),
  featured: z.boolean().default(false),
  sortOrder: z.number().int().min(0).max(9999).default(100),
});

export const companySettingsSchema = z.object({
  brandName: z.string().trim().min(1).max(80),
  legalName: z.string().trim().min(1).max(200),
  tagline: z.string().trim().min(1).max(240),
  country: z.string().trim().min(2).max(100),
  businessEmail: z.string().trim().min(1).max(160),
  whatsappNumber: z.string().trim().min(1).max(60),
  phoneNumber: z.string().trim().min(1).max(60),
  address: z.string().trim().min(1).max(400),
  googleMapsUrl: z.string().trim().max(500),
  workingHours: z.string().trim().max(200),
  exportMarkets: z.array(z.string().trim().min(1)).default([]),
});

export const ALLOWED_REFERENCE_FILE_TYPES = [
  "image/png",
  "image/jpeg",
  "image/webp",
  "application/pdf",
  "image/svg+xml",
  "application/postscript",
];

export const ALLOWED_REFERENCE_EXTENSIONS = [
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".pdf",
  ".svg",
  ".ai",
  ".eps",
];

export const MAX_REFERENCE_FILE_BYTES = 10 * 1024 * 1024; // 10 MB

export const ALLOWED_PRODUCT_IMAGE_TYPES = [
  "image/png",
  "image/jpeg",
  "image/webp",
];

export const MAX_PRODUCT_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB
