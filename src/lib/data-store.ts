import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import {
  CompanySettings,
  ContactEnquiry,
  Product,
  ProductCategorySlug,
  RfqSubmission,
} from "./types";
import {
  DEFAULT_COMPANY_SETTINGS,
  INITIAL_PRODUCTS,
} from "./site-config";
import { isSupabaseAdminConfigured, isSupabaseConfigured } from "./env";
import { createSupabaseAdminClient } from "./supabase/admin";
import { slugify } from "./utils";

const DATA_DIR = path.join(process.cwd(), ".data");
const PRODUCTS_FILE = path.join(DATA_DIR, "products.json");
const ENQUIRIES_FILE = path.join(DATA_DIR, "enquiries.json");
const RFQS_FILE = path.join(DATA_DIR, "rfqs.json");
const SETTINGS_FILE = path.join(DATA_DIR, "settings.json");

async function ensureDataDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readJsonFile<T>(filePath: string, fallback: T): Promise<T> {
  try {
    const raw = await fs.readFile(filePath, "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function writeJsonFile<T>(filePath: string, data: T): Promise<void> {
  await ensureDataDir();
  const tempPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  await fs.writeFile(tempPath, JSON.stringify(data, null, 2), "utf8");
  await fs.rename(tempPath, filePath);
}

// ---------- Mappers for Supabase rows ----------
function mapProductRow(row: Record<string, unknown>): Product {
  return {
    id: String(row.id),
    slug: String(row.slug),
    name: String(row.name),
    category: row.category as ProductCategorySlug,
    shortDescription: String(row.short_description ?? ""),
    fullDescription: String(row.full_description ?? ""),
    material: String(row.material ?? ""),
    finishOptions: Array.isArray(row.finish_options)
      ? row.finish_options.map(String)
      : [],
    customizationOptions: Array.isArray(row.customization_options)
      ? row.customization_options.map(String)
      : [],
    typicalApplications: Array.isArray(row.typical_applications)
      ? row.typical_applications.map(String)
      : [],
    imageUrl: String(row.image_url ?? "/images/silicone-shoe-logo.jpg"),
    gallery: Array.isArray(row.gallery) ? row.gallery.map(String) : [],
    moqNote: String(row.moq_note ?? ""),
    dimensionsNote: String(row.dimensions_note ?? "Custom dimensions to drawing"),
    featured: Boolean(row.featured),
    sortOrder: Number(row.sort_order ?? 100),
    createdAt: String(row.created_at ?? new Date().toISOString()),
    updatedAt: String(row.updated_at ?? new Date().toISOString()),
  };
}

function mapEnquiryRow(row: Record<string, unknown>): ContactEnquiry {
  return {
    id: String(row.id),
    referenceId: String(row.reference_id),
    fullName: String(row.full_name),
    companyName: String(row.company_name),
    businessEmail: String(row.business_email),
    country: String(row.country),
    whatsappNumber: String(row.whatsapp_number),
    productInterestedIn: String(row.product_interested_in),
    estimatedOrderQuantity: String(row.estimated_order_quantity),
    message: String(row.message),
    status: (row.status as ContactEnquiry["status"]) ?? "new",
    createdAt: String(row.created_at ?? new Date().toISOString()),
  };
}

function mapRfqRow(row: Record<string, unknown>): RfqSubmission {
  return {
    id: String(row.id),
    referenceId: String(row.reference_id),
    fullName: String(row.full_name),
    companyName: String(row.company_name),
    businessEmail: String(row.business_email),
    country: String(row.country),
    whatsappNumber: String(row.whatsapp_number),
    selectedProducts: Array.isArray(row.selected_products)
      ? row.selected_products.map(String)
      : [],
    requiredQuantity: String(row.required_quantity),
    dimensions: String(row.dimensions),
    material: String(row.material),
    currencyPreference:
      (row.currency_preference as RfqSubmission["currencyPreference"]) ?? "USD",
    customizationRequirements: String(row.customization_requirements),
    referenceFileName: row.reference_file_name
      ? String(row.reference_file_name)
      : null,
    referenceFilePath: row.reference_file_path
      ? String(row.reference_file_path)
      : null,
    referenceFileMime: row.reference_file_mime
      ? String(row.reference_file_mime)
      : null,
    status: (row.status as RfqSubmission["status"]) ?? "new",
    createdAt: String(row.created_at ?? new Date().toISOString()),
  };
}

// ---------- Products ----------
export async function listProducts(options?: {
  category?: string;
  query?: string;
  featuredOnly?: boolean;
}): Promise<Product[]> {
  let products: Product[] = [];

  if (isSupabaseConfigured() && isSupabaseAdminConfigured()) {
    const supabase = createSupabaseAdminClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });

      if (!error && Array.isArray(data) && data.length > 0) {
        products = data.map((row) => mapProductRow(row as Record<string, unknown>));
      } else if (error) {
        console.error("Supabase listProducts error:", error.message);
      }
    }
  }

  if (products.length === 0) {
    const stored = await readJsonFile<Product[]>(PRODUCTS_FILE, []);
    products = stored.length > 0 ? stored : INITIAL_PRODUCTS;
  }

  let filtered = [...products];
  if (options?.featuredOnly) {
    filtered = filtered.filter((p) => p.featured);
  }
  if (options?.category && options.category !== "all") {
    filtered = filtered.filter((p) => p.category === options.category);
  }
  if (options?.query?.trim()) {
    const q = options.query.trim().toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }

  return filtered.sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const products = await listProducts();
  return products.find((p) => p.slug === slug) ?? null;
}

export async function createProduct(
  input: Omit<Product, "id" | "createdAt" | "updatedAt">
): Promise<Product> {
  const now = new Date().toISOString();
  const slug = input.slug ? slugify(input.slug) : slugify(input.name);
  const newProduct: Product = {
    ...input,
    slug: slug || `product-${Date.now()}`,
    id: crypto.randomUUID(),
    gallery: input.gallery.length > 0 ? input.gallery : [input.imageUrl],
    createdAt: now,
    updatedAt: now,
  };

  if (isSupabaseConfigured() && isSupabaseAdminConfigured()) {
    const supabase = createSupabaseAdminClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("products")
        .insert({
          id: newProduct.id,
          slug: newProduct.slug,
          name: newProduct.name,
          category: newProduct.category,
          short_description: newProduct.shortDescription,
          full_description: newProduct.fullDescription,
          material: newProduct.material,
          finish_options: newProduct.finishOptions,
          customization_options: newProduct.customizationOptions,
          typical_applications: newProduct.typicalApplications,
          image_url: newProduct.imageUrl,
          gallery: newProduct.gallery,
          moq_note: newProduct.moqNote,
          dimensions_note: newProduct.dimensionsNote,
          featured: newProduct.featured,
          sort_order: newProduct.sortOrder,
        })
        .select("*")
        .single();

      if (error) {
        throw new Error(error.message);
      }
      return mapProductRow(data as Record<string, unknown>);
    }
  }

  const existing = await readJsonFile<Product[]>(PRODUCTS_FILE, INITIAL_PRODUCTS);
  const updated = [...existing, newProduct];
  await writeJsonFile(PRODUCTS_FILE, updated);
  return newProduct;
}

export async function updateProduct(
  id: string,
  patch: Partial<Omit<Product, "id" | "createdAt" | "updatedAt">>
): Promise<Product | null> {
  const now = new Date().toISOString();

  if (isSupabaseConfigured() && isSupabaseAdminConfigured()) {
    const supabase = createSupabaseAdminClient();
    if (supabase) {
      const dbPatch: Record<string, unknown> = { updated_at: now };
      if (patch.name !== undefined) dbPatch.name = patch.name;
      if (patch.slug !== undefined) dbPatch.slug = slugify(patch.slug);
      if (patch.category !== undefined) dbPatch.category = patch.category;
      if (patch.shortDescription !== undefined)
        dbPatch.short_description = patch.shortDescription;
      if (patch.fullDescription !== undefined)
        dbPatch.full_description = patch.fullDescription;
      if (patch.material !== undefined) dbPatch.material = patch.material;
      if (patch.finishOptions !== undefined)
        dbPatch.finish_options = patch.finishOptions;
      if (patch.customizationOptions !== undefined)
        dbPatch.customization_options = patch.customizationOptions;
      if (patch.typicalApplications !== undefined)
        dbPatch.typical_applications = patch.typicalApplications;
      if (patch.imageUrl !== undefined) dbPatch.image_url = patch.imageUrl;
      if (patch.gallery !== undefined) dbPatch.gallery = patch.gallery;
      if (patch.moqNote !== undefined) dbPatch.moq_note = patch.moqNote;
      if (patch.dimensionsNote !== undefined)
        dbPatch.dimensions_note = patch.dimensionsNote;
      if (patch.featured !== undefined) dbPatch.featured = patch.featured;
      if (patch.sortOrder !== undefined) dbPatch.sort_order = patch.sortOrder;

      const { data, error } = await supabase
        .from("products")
        .update(dbPatch)
        .eq("id", id)
        .select("*")
        .single();

      if (error) {
        throw new Error(error.message);
      }
      return mapProductRow(data as Record<string, unknown>);
    }
  }

  const existing = await readJsonFile<Product[]>(PRODUCTS_FILE, INITIAL_PRODUCTS);
  const idx = existing.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  const updatedProduct: Product = {
    ...existing[idx],
    ...patch,
    slug: patch.slug ? slugify(patch.slug) : existing[idx].slug,
    updatedAt: now,
  };
  existing[idx] = updatedProduct;
  await writeJsonFile(PRODUCTS_FILE, existing);
  return updatedProduct;
}

export async function deleteProduct(id: string): Promise<boolean> {
  if (isSupabaseConfigured() && isSupabaseAdminConfigured()) {
    const supabase = createSupabaseAdminClient();
    if (supabase) {
      const { error } = await supabase.from("products").delete().eq("id", id);
      if (error) throw new Error(error.message);
      return true;
    }
  }

  const existing = await readJsonFile<Product[]>(PRODUCTS_FILE, INITIAL_PRODUCTS);
  const filtered = existing.filter((p) => p.id !== id);
  if (filtered.length === existing.length) return false;
  await writeJsonFile(PRODUCTS_FILE, filtered);
  return true;
}

// ---------- Enquiries ----------
export async function createContactEnquiry(
  input: Omit<ContactEnquiry, "id" | "status" | "createdAt">
): Promise<ContactEnquiry> {
  const enquiry: ContactEnquiry = {
    ...input,
    id: crypto.randomUUID(),
    status: "new",
    createdAt: new Date().toISOString(),
  };

  if (isSupabaseConfigured() && isSupabaseAdminConfigured()) {
    const supabase = createSupabaseAdminClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("contact_enquiries")
        .insert({
          id: enquiry.id,
          reference_id: enquiry.referenceId,
          full_name: enquiry.fullName,
          company_name: enquiry.companyName,
          business_email: enquiry.businessEmail,
          country: enquiry.country,
          whatsapp_number: enquiry.whatsappNumber,
          product_interested_in: enquiry.productInterestedIn,
          estimated_order_quantity: enquiry.estimatedOrderQuantity,
          message: enquiry.message,
          status: enquiry.status,
        })
        .select("*")
        .single();

      if (error) throw new Error(error.message);
      return mapEnquiryRow(data as Record<string, unknown>);
    }
  }

  const existing = await readJsonFile<ContactEnquiry[]>(ENQUIRIES_FILE, []);
  await writeJsonFile(ENQUIRIES_FILE, [enquiry, ...existing]);
  return enquiry;
}

export async function listContactEnquiries(): Promise<ContactEnquiry[]> {
  if (isSupabaseConfigured() && isSupabaseAdminConfigured()) {
    const supabase = createSupabaseAdminClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("contact_enquiries")
        .select("*")
        .order("created_at", { ascending: false });
      if (!error && Array.isArray(data)) {
        return data.map((row) => mapEnquiryRow(row as Record<string, unknown>));
      }
    }
  }
  return readJsonFile<ContactEnquiry[]>(ENQUIRIES_FILE, []);
}

export async function updateEnquiryStatus(
  id: string,
  status: ContactEnquiry["status"]
): Promise<boolean> {
  if (isSupabaseConfigured() && isSupabaseAdminConfigured()) {
    const supabase = createSupabaseAdminClient();
    if (supabase) {
      const { error } = await supabase
        .from("contact_enquiries")
        .update({ status })
        .eq("id", id);
      if (error) throw new Error(error.message);
      return true;
    }
  }
  const existing = await readJsonFile<ContactEnquiry[]>(ENQUIRIES_FILE, []);
  const item = existing.find((e) => e.id === id);
  if (!item) return false;
  item.status = status;
  await writeJsonFile(ENQUIRIES_FILE, existing);
  return true;
}

// ---------- RFQ Submissions ----------
export async function createRfqSubmission(
  input: Omit<RfqSubmission, "id" | "status" | "createdAt">
): Promise<RfqSubmission> {
  const rfq: RfqSubmission = {
    ...input,
    id: crypto.randomUUID(),
    status: "new",
    createdAt: new Date().toISOString(),
  };

  if (isSupabaseConfigured() && isSupabaseAdminConfigured()) {
    const supabase = createSupabaseAdminClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("rfq_submissions")
        .insert({
          id: rfq.id,
          reference_id: rfq.referenceId,
          full_name: rfq.fullName,
          company_name: rfq.companyName,
          business_email: rfq.businessEmail,
          country: rfq.country,
          whatsapp_number: rfq.whatsappNumber,
          selected_products: rfq.selectedProducts,
          required_quantity: rfq.requiredQuantity,
          dimensions: rfq.dimensions,
          material: rfq.material,
          currency_preference: rfq.currencyPreference,
          customization_requirements: rfq.customizationRequirements,
          reference_file_name: rfq.referenceFileName,
          reference_file_path: rfq.referenceFilePath,
          reference_file_mime: rfq.referenceFileMime,
          status: rfq.status,
        })
        .select("*")
        .single();

      if (error) throw new Error(error.message);
      return mapRfqRow(data as Record<string, unknown>);
    }
  }

  const existing = await readJsonFile<RfqSubmission[]>(RFQS_FILE, []);
  await writeJsonFile(RFQS_FILE, [rfq, ...existing]);
  return rfq;
}

export async function listRfqSubmissions(): Promise<RfqSubmission[]> {
  if (isSupabaseConfigured() && isSupabaseAdminConfigured()) {
    const supabase = createSupabaseAdminClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("rfq_submissions")
        .select("*")
        .order("created_at", { ascending: false });
      if (!error && Array.isArray(data)) {
        return data.map((row) => mapRfqRow(row as Record<string, unknown>));
      }
    }
  }
  return readJsonFile<RfqSubmission[]>(RFQS_FILE, []);
}

export async function updateRfqStatus(
  id: string,
  status: RfqSubmission["status"]
): Promise<boolean> {
  if (isSupabaseConfigured() && isSupabaseAdminConfigured()) {
    const supabase = createSupabaseAdminClient();
    if (supabase) {
      const { error } = await supabase
        .from("rfq_submissions")
        .update({ status })
        .eq("id", id);
      if (error) throw new Error(error.message);
      return true;
    }
  }
  const existing = await readJsonFile<RfqSubmission[]>(RFQS_FILE, []);
  const item = existing.find((r) => r.id === id);
  if (!item) return false;
  item.status = status;
  await writeJsonFile(RFQS_FILE, existing);
  return true;
}

// ---------- Company Settings ----------
export async function getCompanySettings(): Promise<CompanySettings> {
  if (isSupabaseConfigured() && isSupabaseAdminConfigured()) {
    const supabase = createSupabaseAdminClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("company_settings")
        .select("*")
        .eq("id", 1)
        .maybeSingle();

      if (!error && data) {
        return {
          brandName: String(data.brand_name ?? DEFAULT_COMPANY_SETTINGS.brandName),
          legalName: String(data.legal_name ?? DEFAULT_COMPANY_SETTINGS.legalName),
          tagline: String(data.tagline ?? DEFAULT_COMPANY_SETTINGS.tagline),
          country: String(data.country ?? DEFAULT_COMPANY_SETTINGS.country),
          businessEmail: String(
            data.business_email ?? DEFAULT_COMPANY_SETTINGS.businessEmail
          ),
          whatsappNumber: String(
            data.whatsapp_number ?? DEFAULT_COMPANY_SETTINGS.whatsappNumber
          ),
          phoneNumber: String(
            data.phone_number ?? DEFAULT_COMPANY_SETTINGS.phoneNumber
          ),
          address: String(data.address ?? DEFAULT_COMPANY_SETTINGS.address),
          googleMapsUrl: String(
            data.google_maps_url ?? DEFAULT_COMPANY_SETTINGS.googleMapsUrl
          ),
          workingHours: String(
            data.working_hours ?? DEFAULT_COMPANY_SETTINGS.workingHours
          ),
          exportMarkets: Array.isArray(data.export_markets)
            ? data.export_markets.map(String)
            : DEFAULT_COMPANY_SETTINGS.exportMarkets,
          updatedAt: String(data.updated_at ?? new Date(0).toISOString()),
        };
      }
    }
  }

  return readJsonFile<CompanySettings>(SETTINGS_FILE, DEFAULT_COMPANY_SETTINGS);
}

export async function saveCompanySettings(
  settings: Omit<CompanySettings, "updatedAt">
): Promise<CompanySettings> {
  const updated: CompanySettings = {
    ...settings,
    updatedAt: new Date().toISOString(),
  };

  if (isSupabaseConfigured() && isSupabaseAdminConfigured()) {
    const supabase = createSupabaseAdminClient();
    if (supabase) {
      const { error } = await supabase.from("company_settings").upsert({
        id: 1,
        brand_name: updated.brandName,
        legal_name: updated.legalName,
        tagline: updated.tagline,
        country: updated.country,
        business_email: updated.businessEmail,
        whatsapp_number: updated.whatsappNumber,
        phone_number: updated.phoneNumber,
        address: updated.address,
        google_maps_url: updated.googleMapsUrl,
        working_hours: updated.workingHours,
        export_markets: updated.exportMarkets,
        updated_at: updated.updatedAt,
      });
      if (error) throw new Error(error.message);
      return updated;
    }
  }

  await writeJsonFile(SETTINGS_FILE, updated);
  return updated;
}

// ---------- File Persistence Helper ----------
export async function saveLocalUpload(
  folder: "product-images" | "rfq-references",
  filename: string,
  buffer: Buffer
): Promise<string> {
  if (folder === "product-images") {
    const publicDir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(publicDir, { recursive: true });
    await fs.writeFile(path.join(publicDir, filename), buffer);
    return `/uploads/${filename}`;
  }
  const privateDir = path.join(DATA_DIR, "uploads", "rfq-references");
  await fs.mkdir(privateDir, { recursive: true });
  await fs.writeFile(path.join(privateDir, filename), buffer);
  return `local://rfq-references/${filename}`;
}
