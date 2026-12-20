import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  FileText,
  Download,
  ExternalLink,
  ArrowLeft,
  MessageCircle,
} from "lucide-react";
import { SITE, buildWhatsAppUrl } from "@/data/site";
import GiftPptxButton from "@/components/GiftPptxButton";

export const metadata: Metadata = {
  title: "Gift Products Catalog",
  description:
    "View or download the Advance Handicrafts Gift Products Catalog in PDF or PowerPoint (PPTX) format for wholesale and corporate gifting enquiries.",
};

export default function GiftCatalogPage() {
  const giftWhatsAppUrl = buildWhatsAppUrl(
    "Hello Advance Handicrafts, I reviewed your Gift Products Catalog and would like to enquire about wholesale options."
  );

  return (
    <div className="bg-cream">
      {/* Header Banner */}
      <section className="border-b border-border-soft bg-surface bg-architectural-grid">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:px-10 lg:py-16">
          <div className="lg:col-span-7">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-sage-dark transition-colors hover:text-charcoal"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Galvanized &amp; Steel Products</span>
            </Link>

            <h1 className="mt-5 font-serif text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl">
              Gift Products Catalog
            </h1>
            <p className="mt-4 max-w-2xl text-[15px] leading-[1.75] text-text-muted">
              Review our dedicated collection of handcrafted Moradabad metal
              giftware, decorative bowls, trays, and corporate gifting sets.
              Preview the PDF directly below or download the catalog file for
              offline team review.
            </p>

            {/* Primary Download & View Actions */}
            <div className="mt-8 flex flex-wrap gap-3.5">
              <a
                href={SITE.giftCatalogPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-sage-dark px-6 py-3.5 text-sm font-semibold tracking-wide text-cream transition-colors hover:bg-sage"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Open Full PDF</span>
              </a>

              <a
                href={SITE.giftCatalogPdf}
                download="Advance-Handicrafts-Gift-Catalog.pdf"
                className="inline-flex items-center gap-2 rounded-sm border border-border-strong bg-cream px-5 py-3.5 text-sm font-semibold tracking-wide text-charcoal transition-colors hover:border-sage hover:text-sage-dark"
              >
                <Download className="h-4 w-4 text-sage" />
                <span>Download PDF</span>
              </a>

              <GiftPptxButton label="Download PPTX" />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-border-soft bg-muted-surface shadow-[0_18px_40px_rgba(31,36,33,0.08)]">
              <Image
                src="/images/gift-catalog-cover.jpg"
                alt="Advance Handicrafts Gift Products assortment"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Embedded PDF Viewer */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <div className="overflow-hidden rounded-sm border border-border-strong bg-surface shadow-sm">
          <div className="flex flex-col items-start justify-between gap-3 border-b border-border-soft bg-muted-surface/70 px-5 py-3.5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal">
              <FileText className="h-4 w-4 text-sage" />
              <span>Catalog Preview — Gift.pdf</span>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <a
                href={SITE.giftCatalogPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-sage-dark hover:underline"
              >
                Open in new tab
              </a>
              <span className="text-border-strong">|</span>
              <a
                href={SITE.giftCatalogPdf}
                download="Advance-Handicrafts-Gift-Catalog.pdf"
                className="font-semibold text-charcoal/80 hover:text-sage-dark hover:underline"
              >
                Download PDF
              </a>
            </div>
          </div>

          <div className="relative h-[68vh] min-h-[480px] w-full bg-[#eae8e1]">
            <iframe
              src={`${SITE.giftCatalogPdf}#view=FitH`}
              title="Advance Handicrafts Gift Products Catalog PDF"
              className="h-full w-full border-0"
            />
          </div>

          <div className="flex flex-col items-start justify-between gap-4 border-t border-border-soft bg-cream px-6 py-5 sm:flex-row sm:items-center">
            <p className="text-xs leading-relaxed text-text-muted">
              On mobile browsers where inline PDF preview is restricted, use{" "}
              <strong className="font-semibold text-charcoal">
                Open Full PDF
              </strong>{" "}
              or download{" "}
              <strong className="font-semibold text-charcoal">
                Gift.pptx
              </strong>{" "}
              for presentation viewing.
            </p>
            <a
              href={giftWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-whatsapp px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-whatsapp-dark"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Enquire About Gift Range</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
