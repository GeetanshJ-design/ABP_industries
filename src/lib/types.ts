export type ProductCategorySlug =
  | "silicone-shoe-logos"
  | "rubber-shoe-stickers"
  | "3d-silicone-labels"
  | "custom-footwear-branding-logos"
  | "sandal-branding-stickers"
  | "slipper-rubber-logos"
  | "sports-footwear-logos"
  | "customized-moulded-labels";

export type CurrencyCode = "USD" | "EUR" | "INR";

export interface ProductCategory {
  slug: ProductCategorySlug;
  name: string;
  shortName: string;
  description: string;
  image: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategorySlug;
  shortDescription: string;
  fullDescription: string;
  material: string;
  finishOptions: string[];
  customizationOptions: string[];
  typicalApplications: string[];
  imageUrl: string;
  gallery: string[];
  moqNote: string;
  dimensionsNote: string;
  featured: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface ContactEnquiry {
  id: string;
  referenceId: string;
  fullName: string;
  companyName: string;
  businessEmail: string;
  country: string;
  whatsappNumber: string;
  productInterestedIn: string;
  estimatedOrderQuantity: string;
  message: string;
  status: "new" | "reviewed" | "quoted" | "closed";
  createdAt: string;
}

export interface RfqSubmission {
  id: string;
  referenceId: string;
  fullName: string;
  companyName: string;
  businessEmail: string;
  country: string;
  whatsappNumber: string;
  selectedProducts: string[];
  requiredQuantity: string;
  dimensions: string;
  material: string;
  currencyPreference: CurrencyCode;
  customizationRequirements: string;
  referenceFileName: string | null;
  referenceFilePath: string | null;
  referenceFileMime: string | null;
  status: "new" | "sampling" | "quoted" | "closed";
  createdAt: string;
}

export interface CompanySettings {
  brandName: string;
  legalName: string;
  tagline: string;
  country: string;
  businessEmail: string;
  whatsappNumber: string;
  phoneNumber: string;
  address: string;
  googleMapsUrl: string;
  workingHours: string;
  exportMarkets: string[];
  updatedAt: string;
}
