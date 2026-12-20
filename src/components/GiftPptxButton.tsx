"use client";

import { useState } from "react";
import { Presentation, Download } from "lucide-react";
import { SITE, buildWhatsAppUrl } from "@/data/site";

interface GiftPptxButtonProps {
  label?: string;
  compact?: boolean;
}

export default function GiftPptxButton({
  label = "Download PPTX",
  compact = false,
}: GiftPptxButtonProps) {
  const [notice, setNotice] = useState(false);
  const [checking, setChecking] = useState(false);

  async function handleClick() {
    setChecking(true);
    setNotice(false);
    try {
      const response = await fetch(SITE.giftCatalogPptx, { method: "HEAD" });
      if (response.ok) {
        const link = document.createElement("a");
        link.href = SITE.giftCatalogPptx;
        link.download = "Advance-Handicrafts-Gift-Catalog.pptx";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        setNotice(true);
      }
    } catch {
      setNotice(true);
    } finally {
      setChecking(false);
    }
  }

  return (
    <div className={compact ? "inline-flex flex-col items-start gap-1.5" : "inline-flex flex-col items-start gap-2"}>
      <button
        type="button"
        onClick={handleClick}
        disabled={checking}
        className={`inline-flex items-center gap-2 rounded-sm border border-border-strong bg-cream font-semibold tracking-wide text-charcoal transition-colors hover:border-sage hover:text-sage-dark disabled:opacity-60 cursor-pointer ${
          compact ? "px-5 py-3 text-xs" : "px-5 py-3.5 text-sm"
        }`}
      >
        {compact ? (
          <Download className="h-4 w-4 text-sage" />
        ) : (
          <Presentation className="h-4 w-4 text-sage" />
        )}
        <span>{checking ? "Checking file…" : label}</span>
      </button>

      {notice && (
        <p className="max-w-xs text-[11px] leading-relaxed text-text-muted">
          The PPTX deck is not uploaded yet (place it at{" "}
          <code className="font-mono text-charcoal">public/Gift.pptx</code>). You
          can view the PDF above or{" "}
          <a
            href={buildWhatsAppUrl(
              "Hello Advance Handicrafts, please share the Gift Products Catalog PPTX file."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-sage-dark underline"
          >
            request it on WhatsApp
          </a>
          .
        </p>
      )}
    </div>
  );
}
