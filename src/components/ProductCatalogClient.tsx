"use client";

import { useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, FileDown, X } from "lucide-react";
import { CurrencyCode, Product } from "@/lib/types";
import { CURRENCY_OPTIONS, PRODUCT_CATEGORIES } from "@/lib/site-config";
import { ProductCard } from "./ProductCard";
import { cn, getCurrencyHint } from "@/lib/utils";

export function ProductCatalogClient({
  initialProducts,
}: {
  initialProducts: Product[];
}) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialCategory = searchParams.get("category") || "all";

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [query, setQuery] = useState<string>("");
  const [currency, setCurrency] = useState<CurrencyCode>("USD");

  const filteredProducts = useMemo(() => {
    return initialProducts.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" || product.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q) ||
        product.material.toLowerCase().includes(q) ||
        product.customizationOptions.some((opt) =>
          opt.toLowerCase().includes(q)
        );
      return matchesCategory && matchesQuery;
    });
  }, [initialProducts, selectedCategory, query]);

  const handleCategoryChange = (slug: string) => {
    setSelectedCategory(slug);
    const params = new URLSearchParams(searchParams.toString());
    if (slug === "all") {
      params.delete("category");
    } else {
      params.set("category", slug);
    }
    const qs = params.toString();
    router.replace(qs ? `/products?${qs}` : "/products", { scroll: false });
  };

  return (
    <div>
      {/* Controls Bar */}
      <div className="rounded-sm border border-surface-border bg-white p-4 shadow-card sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Search */}
          <div className="relative flex-1 lg:max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-600/70" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products, materials, finishes..."
              aria-label="Search product catalogue"
              className="input-field pl-10 pr-9"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-charcoal-600 hover:text-charcoal-950"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Currency Preference for RFQ */}
            <div className="flex items-center gap-2">
              <label
                htmlFor="currency-select"
                className="text-xs font-medium text-charcoal-600"
              >
                Quote Currency
              </label>
              <select
                id="currency-select"
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="rounded-sm border border-surface-border bg-white px-3 py-2 text-xs font-medium text-charcoal-900 focus:border-steel-600 focus:outline-none"
              >
                {CURRENCY_OPTIONS.map((opt) => (
                  <option key={opt.code} value={opt.code}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <a
              href="/api/catalogue"
              className="btn-secondary px-4 py-2 text-xs"
            >
              <FileDown className="h-3.5 w-3.5" />
              Download PDF Catalogue
            </a>
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-4 flex flex-wrap gap-2 border-t border-surface-border pt-4">
          <button
            type="button"
            onClick={() => handleCategoryChange("all")}
            className={cn(
              "rounded-sm px-3 py-1.5 text-xs font-medium transition-colors",
              selectedCategory === "all"
                ? "bg-charcoal-950 text-white"
                : "border border-surface-border bg-surface-subtle text-charcoal-700 hover:border-charcoal-950/30 hover:text-charcoal-950"
            )}
          >
            All Categories ({initialProducts.length})
          </button>
          {PRODUCT_CATEGORIES.map((category) => {
            const count = initialProducts.filter(
              (p) => p.category === category.slug
            ).length;
            const active = selectedCategory === category.slug;
            return (
              <button
                key={category.slug}
                type="button"
                onClick={() => handleCategoryChange(category.slug)}
                className={cn(
                  "rounded-sm px-3 py-1.5 text-xs font-medium transition-colors",
                  active
                    ? "bg-charcoal-950 text-white"
                    : "border border-surface-border bg-surface-subtle text-charcoal-700 hover:border-charcoal-950/30 hover:text-charcoal-950"
                )}
              >
                {category.name} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Info */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-xs text-charcoal-600">
        <p>
          Showing <strong className="text-charcoal-950">{filteredProducts.length}</strong>{" "}
          {filteredProducts.length === 1 ? "component" : "components"}
        </p>
        <p>{getCurrencyHint(currency)} · Pricing provided per custom quotation.</p>
      </div>

      {/* Grid */}
      {filteredProducts.length > 0 ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              currencyPreference={currency}
            />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-sm border border-dashed border-surface-border bg-surface-subtle px-6 py-16 text-center">
          <p className="font-display text-lg font-semibold text-charcoal-950">
            No matching products found
          </p>
          <p className="mt-2 text-sm text-charcoal-600">
            Try clearing your search term or selecting a different category.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              handleCategoryChange("all");
            }}
            className="btn-secondary mt-5 px-5 py-2.5 text-xs"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
