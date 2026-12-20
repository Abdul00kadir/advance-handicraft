import Link from "next/link";
import { MapPin, Phone, MessageCircle, ShieldCheck } from "lucide-react";
import { BrandMark } from "./Navbar";
import { SITE, LEGAL_LINKS, buildWhatsAppUrl } from "@/data/site";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-cream">
      {/* Rich Emerald & Burnished Brass Accent Hairline */}
      <div className="h-[3px] w-full bg-gradient-to-r from-sage via-brass to-sage" />

      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <BrandMark light />
              <div className="flex flex-col leading-none">
                <span className="font-serif text-2xl font-semibold tracking-tight text-cream">
                  {SITE.name}
                </span>
                <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.22em] text-brass-light">
                  Moradabad · Est. {SITE.established}
                </span>
              </div>
            </Link>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-metallic-light/90">
              Dedicated B2B manufacturer of unpainted raw Galvanized Iron tubs,
              architectural steel planters, doorstep metalware, and curated gift
              products crafted in Moradabad, Uttar Pradesh.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-sm border border-brass/40 bg-sage-deep px-3.5 py-2 text-xs text-cream/95">
              <ShieldCheck className="h-4 w-4 text-brass-light" />
              <span>
                GSTIN:{" "}
                <strong className="font-mono font-semibold tracking-wider text-cream">
                  {SITE.gstin}
                </strong>
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brass-light">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-metallic-light/90">
              <li>
                <Link
                  href="/"
                  className="transition-colors hover:text-cream"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="transition-colors hover:text-cream"
                >
                  Galvanized &amp; Steel Products
                </Link>
              </li>
              <li>
                <Link
                  href="/gift-catalog"
                  className="transition-colors hover:text-cream"
                >
                  Gift Products Catalog
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-cream"
                >
                  About Us &amp; Enquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brass-light">
              Policies
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-metallic-light/90">
              {LEGAL_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-cream"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brass-light">
              Manufacturing Unit
            </h3>
            <div className="mt-5 space-y-4 text-sm text-metallic-light/90">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass-light" />
                <address className="not-italic leading-relaxed">
                  {SITE.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-brass-light" />
                <a
                  href={SITE.phoneHref}
                  className="font-medium text-cream transition-colors hover:text-brass-light"
                >
                  {SITE.phoneDisplay}
                </a>
              </div>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-whatsapp px-4 py-2.5 text-xs font-bold tracking-wide text-white shadow-sm transition-colors hover:bg-whatsapp-dark"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Business Desk</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-cream/10 pt-8 text-xs text-metallic-light/70 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {SITE.name}. Proprietor: {SITE.proprietor}. All
            rights reserved.
          </p>
          <p className="tracking-wide">
            B2B Wholesale Manufacturer · Moradabad, Uttar Pradesh
          </p>
        </div>
      </div>
    </footer>
  );
}
