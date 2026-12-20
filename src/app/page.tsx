import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  PackageCheck,
  Ruler,
  Shield,
  Factory,
  FileText,
} from "lucide-react";
import { SITE } from "@/data/site";

const CATEGORIES = [
  {
    title: "Galvanized Iron Tubs",
    subtitle: "Oval, Round & Ribbed GI Utility Tubs",
    description:
      "Heavy-gauge spangled zinc tubs engineered for retail displays, garden nurseries, hospitality beverage cooling, and wholesale utility distribution.",
    href: "/products?category=Galvanized%20Tubs",
    image: "/products/gi-oval-beverage-tub.jpg",
    imageAlt: "Raw galvanized iron oval utility tub",
    tag: "01 · GI Sheet",
    featured: true,
  },
  {
    title: "Color & Powder-Coated Planters",
    subtitle: "Olive, Terracotta, Charcoal, Ivory & Sage",
    description:
      "Durable powder-coated GI planters in custom architectural colorways—crafted for boutiques, cafés, villas, and modern B2B interior collections.",
    href: "/products?category=Color%20Planters",
    image: "/products/color-olive-cylinder-planter.svg",
    imageAlt: "Matte olive green powder-coated cylindrical metal planter",
    tag: "02 · Powder-Coated",
    featured: true,
  },
  {
    title: "Steel & Doorstep Planters",
    subtitle: "Cylindrical, Tapered & Cube Profiles",
    description:
      "Architectural unpainted steel planters with crisp folded edges and satin metallic finishes suited for commercial lobbies, terraces, and residential foyers.",
    href: "/products?category=Steel%20Planters",
    image: "/products/steel-cylinder-planter.jpg",
    imageAlt: "Seamless cylindrical brushed steel planter",
    tag: "03 · Raw Steel",
    featured: false,
  },
  {
    title: "Garden & Wall Planters",
    subtitle: "Doorstep Troughs & Railing Pockets",
    description:
      "Space-efficient rectangular troughs, fluted columns, balcony railing boxes, and half-round wall planters built for year-round outdoor placement.",
    href: "/products?category=Doorstep%20Planters",
    image: "/images/wall-garden-planters.jpg",
    imageAlt: "Raw galvanized wall-mounted planters on a cream courtyard wall",
    tag: "04 · Outdoor",
    featured: false,
  },
  {
    title: "Gift Products Catalog",
    subtitle: "Downloadable PDF & Presentation Deck",
    description:
      "Explore our curated assortment of Moradabad metal giftware, decorative bowls, trays, and corporate gifting items in our digital catalog.",
    href: "/gift-catalog",
    image: "/images/gift-catalog-cover.jpg",
    imageAlt: "Curated handcrafted metal giftware collection",
    tag: "05 · Catalog",
    featured: false,
  },
];

const TRUST_PILLARS = [
  {
    icon: PackageCheck,
    title: "Wholesale & Bulk Supply",
    description:
      "Structured production runs designed for retailers, garden centers, decorators, and institutional buyers across India.",
  },
  {
    icon: Ruler,
    title: "Custom Sizing",
    description:
      "Flexible diameters, heights, trough lengths, and sheet gauges fabricated accurately to buyer specifications.",
  },
  {
    icon: Shield,
    title: "Durable GI & Steel Grades",
    description:
      "Consistent unpainted raw galvanized iron and brushed steel finishes built for strength, longevity, and clean aesthetics.",
  },
  {
    icon: Factory,
    title: "Moradabad Heritage",
    description: `Established in ${SITE.established}, combining skilled local metalworking traditions with disciplined workshop quality checks.`,
  },
];

export default function HomePage() {
  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-border-soft bg-cream bg-architectural-grid">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:px-10 lg:py-24">
          {/* Hero Copy */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 rounded-sm border border-brass/40 bg-brass-tint px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-brass-dark">
              <span className="h-1.5 w-1.5 rounded-full bg-brass" />
              <span>Moradabad Metalware · Est. {SITE.established}</span>
            </div>

            <h1 className="mt-6 font-serif text-[44px] font-semibold leading-[1.06] tracking-tight text-charcoal sm:text-[58px] lg:text-[64px]">
              Precision Galvanized &amp; Steel{" "}
              <span className="italic font-normal text-sage">
                Planters, Tubs
              </span>{" "}
              &amp; Metalware
            </h1>

            <p className="mt-6 max-w-xl text-base leading-[1.75] text-text-muted sm:text-[17px]">
              Handcrafted at our Moradabad workshop for B2B buyers, nurseries,
              and wholesale distributors. Alongside raw Galvanized Iron and
              Steel forms, we also manufacture{" "}
              <strong className="font-semibold text-charcoal">
                custom powder-coated color finishes
              </strong>{" "}
              tailored for bulk architectural and decor orders.
            </p>

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                href="/products"
                className="group inline-flex items-center justify-center gap-2.5 rounded-sm bg-sage-dark px-7 py-3.5 text-sm font-semibold tracking-wide text-cream transition-colors hover:bg-sage"
              >
                <span>Explore Galvanized &amp; Steel Products</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/gift-catalog"
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-border-strong bg-surface px-6 py-3.5 text-sm font-semibold tracking-wide text-charcoal transition-colors hover:border-sage hover:text-sage-dark"
              >
                <FileText className="h-4 w-4 text-sage" />
                <span>Gift Catalog</span>
              </Link>
            </div>

            {/* Subtle Manufacturer Metadata Line */}
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-border-soft pt-6 text-xs text-text-muted">
              <div>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-metallic">
                  Registered GSTIN
                </span>
                <span className="mt-0.5 block font-mono font-semibold tracking-wide text-charcoal">
                  {SITE.gstin}
                </span>
              </div>
              <div>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-metallic">
                  Supply Focus
                </span>
                <span className="mt-0.5 block font-medium text-charcoal">
                  B2B Wholesale &amp; Custom Bulk
                </span>
              </div>
              <div>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-metallic">
                  Proprietor
                </span>
                <span className="mt-0.5 block font-medium text-charcoal">
                  {SITE.proprietor}
                </span>
              </div>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-2xl">
              {/* Architectural Offset Brass Border */}
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 hidden h-full w-full rounded-sm border-2 border-brass/45 sm:block"
              />
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-border-soft bg-muted-surface shadow-[0_24px_60px_rgba(31,36,33,0.1)]">
                <Image
                  src="/images/hero-metalware.jpg"
                  alt="Raw galvanized iron tubs, fluted steel doorstep planters, and cylindrical brushed steel planters handcrafted by Advance Handicrafts"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE ADVANCE HANDICRAFTS — TRUST STRIP */}
      <section className="border-b border-border-soft bg-surface">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
          <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sage">
                Why Choose {SITE.name}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl">
                Built for dependable wholesale supply
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-text-muted">
              Every tub and planter leaves our Moradabad workshop with neat
              rolled rims, solid seams, and authentic raw metallic character.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-sm border border-border-soft bg-cream p-6 transition-colors hover:border-sage/40"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-brass-tint text-brass-dark ring-1 ring-brass/25">
                    <Icon className="h-5 w-5 stroke-[1.75]" />
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-semibold text-charcoal">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CORE CATEGORIES SHOWCASE */}
      <section className="bg-cream py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sage">
                Core Product Divisions
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-charcoal sm:text-5xl">
                Crafted ranges for B2B buyers
              </h2>
            </div>

            <Link
              href="/products"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-sage-dark transition-colors hover:text-charcoal"
            >
              <span>View full product range</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-6">
            {CATEGORIES.map((category) => (
              <Link
                key={category.title}
                href={category.href}
                className={`group flex flex-col overflow-hidden rounded-sm border border-border-soft bg-surface transition-all duration-300 hover:border-sage/50 hover:shadow-[0_16px_38px_rgba(31,36,33,0.06)] ${
                  category.featured ? "lg:col-span-3" : "lg:col-span-2"
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-muted-surface ${
                    category.featured ? "aspect-[16/10]" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={category.image}
                    alt={category.imageAlt}
                    fill
                    sizes={
                      category.featured
                        ? "(max-width: 768px) 100vw, 50vw"
                        : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    }
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-sm bg-sage-dark/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-brass-light backdrop-blur-sm">
                    {category.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-sage">
                      {category.subtitle}
                    </p>
                    <h3
                      className={`mt-2 font-serif font-semibold leading-tight tracking-tight text-charcoal group-hover:text-sage-dark ${
                        category.featured ? "text-[28px]" : "text-[24px]"
                      }`}
                    >
                      {category.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-text-muted">
                      {category.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-border-soft pt-4 text-xs font-semibold uppercase tracking-[0.16em] text-sage-dark">
                    <span>Explore Range</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WORKSHOP & MANUFACTURING STANDARD */}
      <section className="border-t border-border-soft bg-sage-deep text-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:px-10 lg:py-24">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-cream/15">
              <Image
                src="/images/workshop-craftsmanship.jpg"
                alt="Rows of newly formed galvanized iron tubs and planters inside the Moradabad workshop"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brass-light">
              Moradabad Workshop · Since {SITE.established}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-cream sm:text-5xl">
              Honest raw finishes, manufactured to specification
            </h2>
            <p className="mt-5 text-[15px] leading-[1.8] text-metallic-light/95">
              Located in Evergreen Colony, Shahidabad, Moradabad, Advance
              Handicrafts produces clean, unpainted Galvanized Iron and Steel
              metalware for buyers who value structural integrity and timeless
              industrial simplicity. Under the leadership of Proprietor{" "}
              {SITE.proprietor}, we work directly with trade partners on bulk
              production and custom sizing.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-cream/15 pt-8 sm:grid-cols-3">
              <div>
                <p className="font-serif text-3xl font-semibold text-cream">
                  2020
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-brass-light">
                  Established
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl font-semibold text-cream">
                  100%
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-brass-light">
                  B2B Focus
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-serif text-3xl font-semibold text-cream">
                  GI &amp; Steel
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-brass-light">
                  Raw Finishes
                </p>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-sm bg-brass px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brass-dark"
              >
                <span>Company Profile &amp; Enquiry</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECONDARY GIFT CATALOG BANNER */}
      <section className="bg-muted-surface py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-8 rounded-sm border border-border-strong bg-surface p-8 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sage">
                Additional Division
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-charcoal">
                Looking for corporate &amp; decorative Gift Products?
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-text-muted">
                Browse or download our dedicated Gift Products catalog directly
                in PDF format, with an optional PowerPoint presentation deck
                available for trade buyers and merchandisers.
              </p>
            </div>

            <Link
              href="/gift-catalog"
              className="inline-flex shrink-0 items-center gap-2.5 rounded-sm bg-sage-dark px-6 py-3.5 text-sm font-semibold tracking-wide text-cream transition-colors hover:bg-sage"
            >
              <FileText className="h-4 w-4" />
              <span>Open Gift Catalog</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
