"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  type CategoryFilter,
} from "@/data/products";

function isValidCategory(value: string | null): value is CategoryFilter {
  if (!value) return false;
  return PRODUCT_CATEGORIES.includes(value as CategoryFilter);
}

export default function ProductCatalog() {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("category");
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>(
    isValidCategory(initialParam) ? initialParam : "All"
  );

  useEffect(() => {
    const param = searchParams.get("category");
    if (isValidCategory(param)) {
      setActiveCategory(param);
    } else if (!param) {
      setActiveCategory("All");
    }
  }, [searchParams]);

  const filteredProducts =
    activeCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === activeCategory);

  return (
    <div>
      {/* Subtle Category Filter Bar */}
      <div className="mb-10 flex flex-col gap-4 border-b border-border-soft pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Filter products by category"
          className="flex flex-wrap gap-2"
        >
          {PRODUCT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const count =
              category === "All"
                ? PRODUCTS.length
                : PRODUCTS.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`inline-flex items-center gap-2 rounded-sm px-4 py-2 text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                  isActive
                    ? "bg-sage text-cream shadow-sm"
                    : "border border-border-soft bg-surface text-charcoal/80 hover:border-sage/50 hover:text-charcoal"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-medium ${
                    isActive
                      ? "bg-cream/20 text-cream"
                      : "bg-muted-surface text-text-muted"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <p className="text-xs font-medium tracking-wide text-text-muted">
          Showing{" "}
          <span className="font-semibold text-charcoal">
            {filteredProducts.length}
          </span>{" "}
          {filteredProducts.length === 1 ? "item" : "items"}
        </p>
      </div>

      {/* Strict Clean Product Grid: Image + Title + Structured Details ONLY */}
      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((product) => (
          <article
            key={product.id}
            className="group overflow-hidden rounded-sm border border-border-soft bg-surface transition-colors duration-300 hover:border-border-strong"
          >
            {/* Clean 4:3 Image Frame with subtle hover zoom */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted-surface">
              <Image
                src={product.image}
                alt={product.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>

            {/* Product Title & Structured Specifications Only */}
            <div className="p-6">
              <h2 className="font-serif text-[23px] font-semibold leading-snug tracking-tight text-charcoal">
                {product.title}
              </h2>

              <dl className="mt-4 divide-y divide-border-soft border-t border-border-soft text-[13px]">
                <div className="grid grid-cols-[96px_1fr] gap-3 py-2.5">
                  <dt className="font-medium text-text-muted">Material</dt>
                  <dd className="font-medium text-charcoal">
                    {product.material}
                  </dd>
                </div>
                <div className="grid grid-cols-[96px_1fr] gap-3 py-2.5">
                  <dt className="font-medium text-text-muted">Finish</dt>
                  <dd className="text-charcoal/90">{product.finish}</dd>
                </div>
                <div className="grid grid-cols-[96px_1fr] gap-3 py-2.5">
                  <dt className="font-medium text-text-muted">Dimensions</dt>
                  <dd className="text-charcoal/90">{product.dimensions}</dd>
                </div>
                <div className="grid grid-cols-[96px_1fr] gap-3 pt-2.5">
                  <dt className="font-medium text-text-muted">Shape / Use</dt>
                  <dd className="text-charcoal/90">{product.shapeUsage}</dd>
                </div>
              </dl>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
