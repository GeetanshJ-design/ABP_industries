import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, FileDown } from "lucide-react";
import { getProductBySlug, listProducts } from "@/lib/data-store";
import { PRODUCT_CATEGORIES, SITE_URL } from "@/lib/site-config";
import { ProductGallery } from "@/components/ProductGallery";
import { ProductCard } from "@/components/ProductCard";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found" };
  }
  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: {
      title: `${product.name} | AP Plastic Industries`,
      description: product.shortDescription,
      images: [product.imageUrl],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const allProducts = await listProducts();
  const related = allProducts
    .filter((p) => p.id !== product.id)
    .slice(0, 3);
  const category = PRODUCT_CATEGORIES.find((c) => c.slug === product.category);

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.fullDescription,
    image: `${SITE_URL}${product.imageUrl}`,
    brand: {
      "@type": "Brand",
      name: "AP Plastic Industries",
    },
    category: category?.name || "Footwear Branding Components",
    material: product.material,
  };

  return (
    <div className="bg-white pb-24 pt-10 sm:pt-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />

      <div className="container-page">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-charcoal-600 transition-colors hover:text-charcoal-950"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Catalogue
        </Link>

        <div className="mt-8 grid gap-12 lg:grid-cols-12">
          {/* Gallery */}
          <div className="lg:col-span-6">
            <ProductGallery
              images={
                product.gallery.length > 0 ? product.gallery : [product.imageUrl]
              }
              alt={product.name}
            />
          </div>

          {/* Info */}
          <div className="lg:col-span-6">
            {category && (
              <Link
                href={`/products?category=${category.slug}`}
                className="inline-flex items-center rounded-sm bg-steel-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-steel-700"
              >
                {category.name}
              </Link>
            )}

            <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-charcoal-950 sm:text-4xl">
              {product.name}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-charcoal-600">
              {product.fullDescription}
            </p>

            {/* Technical Specs */}
            <dl className="mt-8 divide-y divide-surface-border border-y border-surface-border text-sm">
              <div className="grid grid-cols-3 gap-4 py-3.5">
                <dt className="font-medium text-charcoal-600">Material</dt>
                <dd className="col-span-2 font-medium text-charcoal-950">
                  {product.material}
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-4 py-3.5">
                <dt className="font-medium text-charcoal-600">Dimensions</dt>
                <dd className="col-span-2 text-charcoal-900">
                  {product.dimensionsNote}
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-4 py-3.5">
                <dt className="font-medium text-charcoal-600">Finishes</dt>
                <dd className="col-span-2 text-charcoal-900">
                  {product.finishOptions.join(", ") || "Custom finish options"}
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-4 py-3.5">
                <dt className="font-medium text-charcoal-600">MOQ Note</dt>
                <dd className="col-span-2 text-charcoal-700">{product.moqNote}</dd>
              </div>
            </dl>

            {/* Customization Options */}
            <div className="mt-7">
              <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-charcoal-900">
                Customization Options
              </h2>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {product.customizationOptions.map((option) => (
                  <li
                    key={option}
                    className="flex items-center gap-2 text-sm text-charcoal-700"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-steel-600" />
                    {option}
                  </li>
                ))}
              </ul>
            </div>

            {product.typicalApplications.length > 0 && (
              <div className="mt-7">
                <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-charcoal-900">
                  Typical Applications
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.typicalApplications.map((app) => (
                    <span
                      key={app}
                      className="rounded-sm border border-surface-border bg-surface-subtle px-3 py-1 text-xs font-medium text-charcoal-800"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href={`/request-quote?product=${encodeURIComponent(product.name)}`}
                className="btn-primary"
              >
                Request Quote for This Product
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a href="/api/catalogue" className="btn-secondary">
                <FileDown className="h-4 w-4" />
                PDF Catalogue
              </a>
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-20 border-t border-surface-border pt-14">
            <h2 className="font-display text-2xl font-semibold text-charcoal-950">
              Related Components
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
