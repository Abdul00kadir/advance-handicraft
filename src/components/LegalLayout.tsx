import Link from "next/link";
import { ArrowLeft, MapPin, Phone } from "lucide-react";
import { SITE } from "@/data/site";

interface LegalSection {
  heading: string;
  body: string[];
}

interface LegalLayoutProps {
  title: string;
  subtitle: string;
  lastUpdated: string;
  sections: LegalSection[];
}

export default function LegalLayout({
  title,
  subtitle,
  lastUpdated,
  sections,
}: LegalLayoutProps) {
  return (
    <div className="bg-cream py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-sage-dark transition-colors hover:text-charcoal"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </Link>

        <header className="mt-8 border-b border-border-soft pb-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sage">
            {SITE.name} · Legal &amp; Policy
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl">
            {title}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-text-muted">
            {subtitle}
          </p>
          <p className="mt-4 text-xs font-medium text-metallic">
            Last updated: {lastUpdated}
          </p>
        </header>

        <div className="mt-10 space-y-10">
          {sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="font-serif text-2xl font-semibold tracking-tight text-charcoal">
                {section.heading}
              </h2>
              {section.body.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-[15px] leading-[1.8] text-charcoal/85"
                >
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>

        <aside className="mt-14 rounded-sm border border-border-soft bg-surface p-6 sm:p-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sage">
            Business Contact for Policy Clarifications
          </p>
          <p className="mt-2 font-serif text-2xl font-semibold text-charcoal">
            {SITE.name}
          </p>
          <p className="mt-1 text-xs font-medium text-text-muted">
            Proprietor: {SITE.proprietor} · GSTIN: {SITE.gstin}
          </p>
          <div className="mt-4 flex flex-col gap-3 text-sm text-charcoal/85 sm:flex-row sm:items-start sm:gap-8">
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
              <span>{SITE.address}</span>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <Phone className="h-4 w-4 shrink-0 text-sage" />
              <a
                href={SITE.phoneHref}
                className="font-semibold text-sage-dark hover:underline"
              >
                {SITE.phoneDisplay}
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
