import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Product } from "@/lib/types";
import { PRODUCT_CATEGORIES } from "@/lib/site-config";

export function ProductCard({
  product,
  currencyPreference = "USD",
}: {
  product: Product;
  currencyPreference?: string;
}) {
  const category = PRODUCT_CATEGORIES.find((c) => c.slug === product.category);

  return (
    <article className="card-industrial group flex h-full flex-col overflow-hidden">
      <Link
        href={`/products/${product.slug}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-surface-subtle"
      >
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {category && (
          <span className="absolute left-3 top-3 rounded-sm bg-white/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-charcoal-900 backdrop-blur-sm">
            {category.shortName}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <Link href={`/products/${product.slug}`}>
          <h3 className="font-display text-lg font-semibold leading-snug text-charcoal-950 transition-colors group-hover:text-steel-600">
            {product.name}
          </h3>
        </Link>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-charcoal-600">
          {product.shortDescription}
        </p>

        <dl className="mt-4 space-y-2 border-t border-surface-border pt-4 text-xs">
          <div className="flex justify-between gap-2">
            <dt className="font-medium text-charcoal-600">Material</dt>
            <dd className="text-right font-medium text-charcoal-900">
              {product.material}
            </dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="font-medium text-charcoal-600">Customization</dt>
            <dd className="text-right text-charcoal-800">
              {product.customizationOptions.slice(0, 2).join(" · ")}
            </dd>
          </div>
        </dl>

        <div className="mt-5 flex items-center gap-2.5 pt-2">
          <Link
            href={`/request-quote?product=${encodeURIComponent(
              product.name
            )}&currency=${encodeURIComponent(currencyPreference)}`}
            className="btn-primary flex-1 px-4 py-2.5 text-xs"
          >
            Request Quote
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href={`/products/${product.slug}`}
            className="btn-secondary px-3.5 py-2.5 text-xs"
          >
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}
