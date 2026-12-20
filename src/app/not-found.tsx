import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[65vh] items-center justify-center bg-cream px-5 py-20">
      <div className="max-w-md text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sage">
          Error 404
        </p>
        <h1 className="mt-3 font-serif text-5xl font-semibold tracking-tight text-charcoal">
          Page not found
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-text-muted">
          The page you are looking for may have moved or is no longer available.
          Return to our homepage or browse the Galvanized &amp; Steel Products
          catalog.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-sm bg-sage-dark px-5 py-2.5 text-xs font-semibold tracking-wide text-cream transition-colors hover:bg-sage"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center rounded-sm border border-border-strong bg-surface px-5 py-2.5 text-xs font-semibold tracking-wide text-charcoal transition-colors hover:border-sage hover:text-sage-dark"
          >
            View Products
          </Link>
        </div>
      </div>
    </div>
  );
}
