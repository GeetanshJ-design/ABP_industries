import type { Metadata } from "next";
import { Suspense } from "react";
import { listProducts } from "@/lib/data-store";
import { SectionHeader } from "@/components/SectionHeader";
import { RfqForm } from "@/components/RfqForm";

export const metadata: Metadata = {
  title: "Request a Quote (RFQ) — Custom Silicone & Rubber Footwear Logos",
  description:
    "Submit a detailed B2B Request for Quotation for customized silicone shoe logos, rubber stickers, and moulded footwear branding components.",
};

export const revalidate = 60;

export default async function RequestQuotePage() {
  const products = await listProducts();

  return (
    <div className="bg-surface-subtle pb-24 pt-12 sm:pt-16">
      <div className="container-page max-w-4xl">
        <SectionHeader
          eyebrow="Request for Quotation"
          title="Get a Custom Bulk Quotation From AP Plastic Industries"
          description="Select your target product categories, share dimensions and material preferences, and optionally attach your artwork or reference logo."
        />

        <div className="mt-10 rounded-sm border border-surface-border bg-white p-6 shadow-card sm:p-10">
          <Suspense
            fallback={
              <p className="text-sm text-charcoal-600">Loading RFQ form...</p>
            }
          >
            <RfqForm productNames={products.map((p) => p.name)} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
