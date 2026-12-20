import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { FileText, ArrowRight } from "lucide-react";
import ProductCatalog from "@/components/ProductCatalog";
import GiftPptxButton from "@/components/GiftPptxButton";

export const metadata: Metadata = {
  title: "Galvanized & Steel Products",
  description:
    "Browse wholesale unpainted Galvanized Iron tubs, steel planters, and doorstep planters manufactured by Advance Handicrafts in Moradabad.",
};

export default function ProductsPage() {
  return (
    <div className="bg-cream">
      {/* Page Header */}
      <section className="border-b border-border-soft bg-surface bg-architectural-grid">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:px-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sage">
                B2B Manufacturer Showcase
              </p>
              <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl">
                Galvanized &amp; Steel Products
              </h1>
              <p className="mt-4 text-[15px] leading-relaxed text-text-muted">
                Unpainted raw Galvanized Iron tubs, architectural steel
                planters, doorstep metalware, and custom powder-coated color
                planters produced in bulk from our Moradabad workshop. Custom
                sizes and sheet gauges are available for trade orders.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <Link
                href="/gift-catalog"
                className="inline-flex items-center gap-2 rounded-sm border border-border-strong bg-cream px-4 py-2.5 text-xs font-semibold tracking-wide text-charcoal transition-colors hover:border-sage hover:text-sage-dark"
              >
                <FileText className="h-3.5 w-3.5 text-sage" />
                <span>View Gift Products Catalog</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <Suspense
          fallback={
            <div className="py-12 text-center text-sm text-text-muted">
              Loading product specifications…
            </div>
          }
        >
          <ProductCatalog />
        </Suspense>

        {/* Clean Gift Catalog Banner at Bottom */}
        <div className="mt-16 rounded-sm border border-border-strong bg-surface p-7 sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sage">
                Giftware Division
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-charcoal sm:text-3xl">
                Explore our Gift Products Catalog
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">
                In addition to our core GI &amp; Steel range, download our full
                Gift Products catalog PDF or presentation deck for trade
                selection.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/gift-catalog"
                className="inline-flex items-center gap-2 rounded-sm bg-sage-dark px-5 py-3 text-xs font-semibold tracking-wide text-cream transition-colors hover:bg-sage"
              >
                <FileText className="h-4 w-4" />
                <span>Open Gift Catalog</span>
              </Link>
              <GiftPptxButton label="Download PPTX" compact />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
