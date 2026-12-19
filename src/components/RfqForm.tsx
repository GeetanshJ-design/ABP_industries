"use client";

import { FormEvent, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  FileUp,
  Loader2,
  Send,
  X,
} from "lucide-react";
import {
  CURRENCY_OPTIONS,
  MATERIAL_OPTIONS,
  PRODUCT_CATEGORIES,
  TARGET_COUNTRIES,
} from "@/lib/site-config";
import { CurrencyCode } from "@/lib/types";
import { cn } from "@/lib/utils";

export function RfqForm({ productNames }: { productNames: string[] }) {
  const searchParams = useSearchParams();
  const presetProduct = searchParams.get("product");
  const presetCurrency = searchParams.get("currency") as CurrencyCode | null;

  const productOptions = Array.from(
    new Set([...PRODUCT_CATEGORIES.map((c) => c.name), ...productNames])
  );

  const [selectedProducts, setSelectedProducts] = useState<string[]>(
    presetProduct ? [presetProduct] : [PRODUCT_CATEGORIES[0].name]
  );
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [businessEmail, setBusinessEmail] = useState("");
  const [country, setCountry] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [requiredQuantity, setRequiredQuantity] = useState("");
  const [dimensions, setDimensions] = useState("");
  const [material, setMaterial] = useState(MATERIAL_OPTIONS[0]);
  const [currencyPreference, setCurrencyPreference] = useState<CurrencyCode>(
    presetCurrency && ["USD", "EUR", "INR"].includes(presetCurrency)
      ? presetCurrency
      : "USD"
  );
  const [customizationRequirements, setCustomizationRequirements] = useState("");
  const [referenceFile, setReferenceFile] = useState<File | null>(null);

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const toggleProduct = (name: string) => {
    setSelectedProducts((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);
    setFieldErrors({});
    setSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("fullName", fullName);
      formData.append("companyName", companyName);
      formData.append("businessEmail", businessEmail);
      formData.append("country", country);
      formData.append("whatsappNumber", whatsappNumber);
      formData.append("selectedProducts", JSON.stringify(selectedProducts));
      formData.append("requiredQuantity", requiredQuantity);
      formData.append("dimensions", dimensions);
      formData.append("material", material);
      formData.append("currencyPreference", currencyPreference);
      formData.append("customizationRequirements", customizationRequirements);
      if (referenceFile) {
        formData.append("referenceFile", referenceFile);
      }

      const res = await fetch("/api/rfq", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.fieldErrors && typeof data.fieldErrors === "object") {
          setFieldErrors(data.fieldErrors);
        }
        setServerError(
          data.error || "Please check your quotation details and try again."
        );
        return;
      }

      setSubmittedRef(data.referenceId || "SUBMITTED");
    } catch {
      setServerError("Unable to submit RFQ right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <div className="rounded-sm border border-steel-200 bg-steel-50/70 p-10 text-center">
        <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-steel-600 text-white">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h2 className="mt-4 font-display text-2xl font-semibold text-charcoal-950">
          Quotation Request Submitted
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-charcoal-700">
          AP Plastic Industries has recorded your specifications and optional design reference. Our
          team will review your requirements and prepare your quotation.
        </p>
        <p className="mt-5 inline-block rounded-sm border border-steel-200 bg-white px-4 py-2 text-xs font-semibold tracking-[0.08em] text-steel-700">
          RFQ Reference: {submittedRef}
        </p>
        <div className="mt-7">
          <button
            type="button"
            onClick={() => {
              setSubmittedRef(null);
              setReferenceFile(null);
              setRequiredQuantity("");
              setDimensions("");
              setCustomizationRequirements("");
            }}
            className="btn-secondary px-5 py-2.5 text-xs"
          >
            Submit Another RFQ
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      {/* 1. Product Selection */}
      <div>
        <h3 className="font-display text-lg font-semibold text-charcoal-950">
          1. Select Products or Categories *
        </h3>
        <p className="mt-1 text-xs text-charcoal-600">
          Select one or more items you would like quoted.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {productOptions.map((name) => {
            const active = selectedProducts.includes(name);
            return (
              <button
                key={name}
                type="button"
                onClick={() => toggleProduct(name)}
                className={cn(
                  "rounded-sm border px-3 py-2 text-xs font-medium transition-colors",
                  active
                    ? "border-charcoal-950 bg-charcoal-950 text-white"
                    : "border-surface-border bg-surface-subtle text-charcoal-800 hover:border-charcoal-950/30"
                )}
              >
                {name}
              </button>
            );
          })}
        </div>
        {fieldErrors.selectedProducts && (
          <p className="mt-2 text-xs text-red-600">{fieldErrors.selectedProducts}</p>
        )}
      </div>

      {/* 2. Technical Specifications */}
      <div className="border-t border-surface-border pt-7">
        <h3 className="font-display text-lg font-semibold text-charcoal-950">
          2. Specifications &amp; Quantity
        </h3>

        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="rfq-quantity" className="label-field">
              Required Quantity *
            </label>
            <input
              id="rfq-quantity"
              type="text"
              required
              value={requiredQuantity}
              onChange={(e) => setRequiredQuantity(e.target.value)}
              placeholder="e.g., 10,000 pieces"
              className="input-field"
            />
            {fieldErrors.requiredQuantity && (
              <p className="mt-1 text-xs text-red-600">{fieldErrors.requiredQuantity}</p>
            )}
          </div>

          <div>
            <label htmlFor="rfq-dimensions" className="label-field">
              Product Dimensions *
            </label>
            <input
              id="rfq-dimensions"
              type="text"
              required
              value={dimensions}
              onChange={(e) => setDimensions(e.target.value)}
              placeholder="e.g., 45mm × 18mm × 2.5mm"
              className="input-field"
            />
            {fieldErrors.dimensions && (
              <p className="mt-1 text-xs text-red-600">{fieldErrors.dimensions}</p>
            )}
          </div>

          <div>
            <label htmlFor="rfq-material" className="label-field">
              Material *
            </label>
            <select
              id="rfq-material"
              value={material}
              onChange={(e) => setMaterial(e.target.value)}
              className="input-field"
            >
              {MATERIAL_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            {fieldErrors.material && (
              <p className="mt-1 text-xs text-red-600">{fieldErrors.material}</p>
            )}
          </div>

          <div>
            <label htmlFor="rfq-currency" className="label-field">
              Preferred Quote Currency
            </label>
            <select
              id="rfq-currency"
              value={currencyPreference}
              onChange={(e) =>
                setCurrencyPreference(e.target.value as CurrencyCode)
              }
              className="input-field"
            >
              {CURRENCY_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-5">
          <label htmlFor="rfq-requirements" className="label-field">
            Customization Requirements *
          </label>
          <textarea
            id="rfq-requirements"
            rows={4}
            required
            value={customizationRequirements}
            onChange={(e) => setCustomizationRequirements(e.target.value)}
            placeholder="Describe colours (Pantone codes if available), 2D/3D relief, texture/finish (matte/gloss), backing preference, footwear substrate, and target delivery timeline..."
            className="input-field resize-y"
          />
          {fieldErrors.customizationRequirements && (
            <p className="mt-1 text-xs text-red-600">
              {fieldErrors.customizationRequirements}
            </p>
          )}
        </div>

        {/* File Upload */}
        <div className="mt-5">
          <label htmlFor="rfq-file" className="label-field">
            Upload Reference Design or Logo (Optional)
          </label>
          <div className="flex flex-col items-start gap-3 rounded-sm border border-dashed border-surface-border bg-surface-subtle p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <FileUp className="h-5 w-5 shrink-0 text-steel-600" />
              <div className="text-xs">
                <p className="font-medium text-charcoal-900">
                  {referenceFile
                    ? referenceFile.name
                    : "Accepted: PNG, JPG, WEBP, PDF, SVG, AI, EPS (max 10 MB)"}
                </p>
                {referenceFile && (
                  <p className="text-charcoal-600">
                    {(referenceFile.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <input
                id="rfq-file"
                type="file"
                accept=".png,.jpg,.jpeg,.webp,.pdf,.svg,.ai,.eps"
                onChange={(e) => setReferenceFile(e.target.files?.[0] ?? null)}
                className="sr-only"
              />
              <label
                htmlFor="rfq-file"
                className="cursor-pointer rounded-sm border border-charcoal-950/20 bg-white px-3.5 py-2 text-xs font-medium text-charcoal-900 hover:border-charcoal-950"
              >
                {referenceFile ? "Replace File" : "Choose File"}
              </label>
              {referenceFile && (
                <button
                  type="button"
                  onClick={() => setReferenceFile(null)}
                  aria-label="Remove file"
                  className="rounded-sm border border-surface-border bg-white p-2 text-charcoal-600 hover:text-red-600"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
          {fieldErrors.referenceFile && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.referenceFile}</p>
          )}
        </div>
      </div>

      {/* 3. Buyer Information */}
      <div className="border-t border-surface-border pt-7">
        <h3 className="font-display text-lg font-semibold text-charcoal-950">
          3. Buyer Contact Information
        </h3>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="rfq-fullName" className="label-field">
              Full Name *
            </label>
            <input
              id="rfq-fullName"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="input-field"
              placeholder="Your full name"
            />
            {fieldErrors.fullName && (
              <p className="mt-1 text-xs text-red-600">{fieldErrors.fullName}</p>
            )}
          </div>
          <div>
            <label htmlFor="rfq-companyName" className="label-field">
              Company Name *
            </label>
            <input
              id="rfq-companyName"
              type="text"
              required
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="input-field"
              placeholder="Company / footwear brand"
            />
            {fieldErrors.companyName && (
              <p className="mt-1 text-xs text-red-600">{fieldErrors.companyName}</p>
            )}
          </div>
          <div>
            <label htmlFor="rfq-email" className="label-field">
              Business Email *
            </label>
            <input
              id="rfq-email"
              type="email"
              required
              value={businessEmail}
              onChange={(e) => setBusinessEmail(e.target.value)}
              className="input-field"
              placeholder="name@company.com"
            />
            {fieldErrors.businessEmail && (
              <p className="mt-1 text-xs text-red-600">{fieldErrors.businessEmail}</p>
            )}
          </div>
          <div>
            <label htmlFor="rfq-country" className="label-field">
              Country *
            </label>
            <select
              id="rfq-country"
              required
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="input-field"
            >
              <option value="">Select country</option>
              {TARGET_COUNTRIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            {fieldErrors.country && (
              <p className="mt-1 text-xs text-red-600">{fieldErrors.country}</p>
            )}
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="rfq-whatsapp" className="label-field">
              WhatsApp Number (with Country Code) *
            </label>
            <input
              id="rfq-whatsapp"
              type="tel"
              required
              value={whatsappNumber}
              onChange={(e) => setWhatsappNumber(e.target.value)}
              className="input-field"
              placeholder="+84 / +880 / +62 / +971 / +966 / +90 / +39 / +91 ..."
            />
            {fieldErrors.whatsappNumber && (
              <p className="mt-1 text-xs text-red-600">{fieldErrors.whatsappNumber}</p>
            )}
          </div>
        </div>
      </div>

      <button type="submit" disabled={submitting} className="btn-primary w-full sm:w-auto">
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting Quotation Request...
          </>
        ) : (
          <>
            Submit RFQ
            <Send className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}
