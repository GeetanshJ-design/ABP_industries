"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, Loader2, Send, AlertCircle } from "lucide-react";
import { PRODUCT_CATEGORIES, TARGET_COUNTRIES } from "@/lib/site-config";

interface FormState {
  fullName: string;
  companyName: string;
  businessEmail: string;
  country: string;
  whatsappNumber: string;
  productInterestedIn: string;
  estimatedOrderQuantity: string;
  message: string;
}

const INITIAL_STATE: FormState = {
  fullName: "",
  companyName: "",
  businessEmail: "",
  country: "",
  whatsappNumber: "",
  productInterestedIn: PRODUCT_CATEGORIES[0].name,
  estimatedOrderQuantity: "",
  message: "",
};

export function ContactForm({ productNames }: { productNames: string[] }) {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const productOptions = Array.from(
    new Set([
      ...PRODUCT_CATEGORIES.map((c) => c.name),
      ...productNames,
      "Multiple Products / Custom Project",
    ])
  );

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);
    setFieldErrors({});
    setSubmitting(true);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.fieldErrors && typeof data.fieldErrors === "object") {
          setFieldErrors(data.fieldErrors);
        }
        setServerError(
          data.error || "Please review the highlighted fields and try again."
        );
        return;
      }

      setSubmittedRef(data.referenceId || "SUBMITTED");
      setForm(INITIAL_STATE);
    } catch {
      setServerError(
        "Unable to submit your enquiry right now. Please try again shortly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <div className="rounded-sm border border-steel-200 bg-steel-50/70 p-8 text-center">
        <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-steel-600 text-white">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-4 font-display text-2xl font-semibold text-charcoal-950">
          Enquiry Received
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-charcoal-700">
          Thank you for contacting AP Plastic Industries. Your international enquiry has been logged
          successfully for review by our team.
        </p>
        <p className="mt-5 inline-block rounded-sm border border-steel-200 bg-white px-4 py-2 text-xs font-semibold tracking-[0.08em] text-steel-700">
          Reference ID: {submittedRef}
        </p>
        <div className="mt-7">
          <button
            type="button"
            onClick={() => setSubmittedRef(null)}
            className="btn-secondary px-5 py-2.5 text-xs"
          >
            Send Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-fullName" className="label-field">
            Full Name *
          </label>
          <input
            id="contact-fullName"
            type="text"
            required
            value={form.fullName}
            onChange={(e) => handleChange("fullName", e.target.value)}
            placeholder="Your full name"
            className="input-field"
          />
          {fieldErrors.fullName && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="contact-companyName" className="label-field">
            Company Name *
          </label>
          <input
            id="contact-companyName"
            type="text"
            required
            value={form.companyName}
            onChange={(e) => handleChange("companyName", e.target.value)}
            placeholder="Company or factory name"
            className="input-field"
          />
          {fieldErrors.companyName && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.companyName}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-businessEmail" className="label-field">
            Business Email *
          </label>
          <input
            id="contact-businessEmail"
            type="email"
            required
            value={form.businessEmail}
            onChange={(e) => handleChange("businessEmail", e.target.value)}
            placeholder="name@company.com"
            className="input-field"
          />
          {fieldErrors.businessEmail && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.businessEmail}</p>
          )}
        </div>

        <div>
          <label htmlFor="contact-country" className="label-field">
            Country *
          </label>
          <select
            id="contact-country"
            required
            value={form.country}
            onChange={(e) => handleChange("country", e.target.value)}
            className="input-field"
          >
            <option value="">Select country</option>
            {TARGET_COUNTRIES.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
          {fieldErrors.country && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.country}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-whatsappNumber" className="label-field">
            WhatsApp Number *
          </label>
          <input
            id="contact-whatsappNumber"
            type="tel"
            required
            value={form.whatsappNumber}
            onChange={(e) => handleChange("whatsappNumber", e.target.value)}
            placeholder="+84 / +880 / +971 / +91 ..."
            className="input-field"
          />
          {fieldErrors.whatsappNumber && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.whatsappNumber}</p>
          )}
        </div>

        <div>
          <label htmlFor="contact-estimatedOrderQuantity" className="label-field">
            Estimated Order Quantity *
          </label>
          <input
            id="contact-estimatedOrderQuantity"
            type="text"
            required
            value={form.estimatedOrderQuantity}
            onChange={(e) => handleChange("estimatedOrderQuantity", e.target.value)}
            placeholder="e.g., 5,000 pcs / 20,000 pairs"
            className="input-field"
          />
          {fieldErrors.estimatedOrderQuantity && (
            <p className="mt-1 text-xs text-red-600">
              {fieldErrors.estimatedOrderQuantity}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="contact-productInterestedIn" className="label-field">
          Product Interested In *
        </label>
        <select
          id="contact-productInterestedIn"
          required
          value={form.productInterestedIn}
          onChange={(e) => handleChange("productInterestedIn", e.target.value)}
          className="input-field"
        >
          {productOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {fieldErrors.productInterestedIn && (
          <p className="mt-1 text-xs text-red-600">
            {fieldErrors.productInterestedIn}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-message" className="label-field">
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={form.message}
          onChange={(e) => handleChange("message", e.target.value)}
          placeholder="Tell us about your footwear type, logo dimensions, colours, target delivery schedule, or any customization questions..."
          className="input-field resize-y"
        />
        {fieldErrors.message && (
          <p className="mt-1 text-xs text-red-600">{fieldErrors.message}</p>
        )}
      </div>

      <button type="submit" disabled={submitting} className="btn-primary w-full sm:w-auto">
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting Enquiry...
          </>
        ) : (
          <>
            Submit International Enquiry
            <Send className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}
