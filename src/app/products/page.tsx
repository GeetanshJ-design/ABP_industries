import type { Metadata } from "next";
import { Suspense } from "react";
import { listProducts } from "@/lib/data-store";
import { ProductCatalogClient } from "@/components/ProductCatalogClient";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Product Catalogue — Silicone & Rubber Footwear Logos",
  description:
    "Browse AP Plastic Industries' full B2B footwear branding catalogue: silicone shoe logos, rubber shoe stickers, 3D silicone labels, sandal stickers, slipper logos, and customized moulded labels.",
};

export const revalidate = 60;

export default async function ProductsPage() {
  const products = await listProducts();

  return (
    <div className="bg-surface-subtle pb-24 pt-12 sm:pt-16">
      <div className="container-page">
        <SectionHeader
          eyebrow="Product Catalogue"
          title="Silicone & Rubber Footwear Branding Components"
          description="Filter by product category or search by material and application. Every item is manufactured to buyer artwork, dimensions, and colour specifications."
        />

        <div className="mt-10">
          <Suspense
            fallback={
              <div className="rounded-sm border border-surface-border bg-white p-8 text-sm text-charcoal-600">
                Loading product catalogue...
              </div>
            }
          >
            <ProductCatalogClient initialProducts={products} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
