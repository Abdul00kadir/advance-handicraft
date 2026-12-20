import type { Metadata } from "next";
import Image from "next/image";
import {
  MapPin,
  Phone,
  ShieldCheck,
  User,
  Calendar,
  Clock,
  MessageCircle,
  Factory,
  Ruler,
  Layers,
} from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import { SITE, buildWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us & Enquiry",
  description:
    "Learn about Advance Handicrafts (Moradabad, Est. 2020), Proprietor Raees Ahmed, GSTIN 09BMWPA3714J1ZR, and submit wholesale enquiries directly via WhatsApp.",
};

const CAPABILITIES = [
  {
    icon: Factory,
    title: "Sheet Metal Forming",
    detail:
      "Consistent rolling, seaming, and rim-reinforcement for oval, round, square, and rectangular GI & steel formats.",
  },
  {
    icon: Ruler,
    title: "Custom Sizing & Gauge",
    detail:
      "Dimensions, planter depths, handles, and sheet thickness tailored for wholesale buyers and project orders.",
  },
  {
    icon: Layers,
    title: "Raw Unpainted Finishes",
    detail:
      "Authentic spangled Galvanized Iron and clean brushed steel surfaces ready for direct use or secondary finishing.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-cream">
      {/* Header Section */}
      <section className="border-b border-border-soft bg-surface bg-architectural-grid">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:px-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sage">
            Company Profile · Moradabad
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl">
            About {SITE.name}
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-[1.75] text-text-muted">
            Established in {SITE.established} in India’s historic metalcraft hub
            of Moradabad, Uttar Pradesh, {SITE.name} is a B2B manufacturer of
            unpainted Galvanized Iron tubs, architectural steel planters,
            doorstep metalware, and curated gift products.
          </p>
        </div>
      </section>

      {/* Company Profile + Workshop Image */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-border-soft bg-muted-surface shadow-[0_20px_50px_rgba(31,36,33,0.08)]">
              <Image
                src="/images/workshop-craftsmanship.jpg"
                alt="Advance Handicrafts Moradabad metalware workshop"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl">
              Dependable metalware built with workshop discipline
            </h2>
            <p className="mt-4 text-[15px] leading-[1.8] text-charcoal/85">
              Led by Proprietor <strong>{SITE.proprietor}</strong>, our
              manufacturing unit focuses on practical, well-proportioned sheet
              metal forms engineered for repeat wholesale orders. Rather than
              running a retail storefront, we partner directly with distributors,
              nurseries, interior specifiers, corporate gifters, and regional
              traders.
            </p>
            <p className="mt-3 text-[15px] leading-[1.8] text-charcoal/85">
              Every batch emphasizes structural soundness—tightly rolled rims,
              cleanly riveted handles, accurate profiles, and durable unpainted
              GI and steel grades that perform reliably across indoor and
              outdoor applications.
            </p>

            {/* Key Credentials Strip */}
            <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-border-soft pt-8 sm:grid-cols-3">
              <div className="rounded-sm border border-border-soft bg-surface p-4">
                <dt className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-text-muted">
                  <User className="h-3.5 w-3.5 text-sage" />
                  Proprietor
                </dt>
                <dd className="mt-1.5 text-sm font-semibold text-charcoal">
                  {SITE.proprietor}
                </dd>
              </div>
              <div className="rounded-sm border border-border-soft bg-surface p-4">
                <dt className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-text-muted">
                  <Calendar className="h-3.5 w-3.5 text-sage" />
                  Established
                </dt>
                <dd className="mt-1.5 text-sm font-semibold text-charcoal">
                  {SITE.established}
                </dd>
              </div>
              <div className="rounded-sm border border-border-soft bg-surface p-4">
                <dt className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-text-muted">
                  <ShieldCheck className="h-3.5 w-3.5 text-sage" />
                  GSTIN
                </dt>
                <dd className="mt-1.5 font-mono text-[13px] font-semibold tracking-tight text-charcoal">
                  {SITE.gstin}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Workshop Capabilities */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.title}
                className="rounded-sm border border-border-soft bg-surface p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-sage-tint text-sage-dark">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-serif text-2xl font-semibold text-charcoal">
                  {cap.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {cap.detail}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Contact Card + WhatsApp Enquiry Form */}
      <section
        id="enquiry"
        className="border-t border-border-soft bg-muted-surface/70 py-16 sm:py-20"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          {/* Contact Information Card */}
          <div className="lg:col-span-5">
            <div className="h-full rounded-sm bg-sage-deep p-8 text-cream sm:p-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brass-light">
                Contact Information
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-cream">
                Direct Manufacturer Desk
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-metallic-light/90">
                Reach out directly for wholesale bulk availability, custom
                dimensions, sample coordination, or catalog requests.
              </p>

              <div className="mt-8 space-y-6 border-t border-cream/15 pt-8 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brass-light" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass-light">
                      Workshop Address
                    </p>
                    <address className="mt-1 not-italic leading-relaxed text-cream/95">
                      {SITE.address}
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brass-light" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass-light">
                      Phone / WhatsApp
                    </p>
                    <a
                      href={SITE.phoneHref}
                      className="mt-1 block text-base font-semibold text-cream transition-colors hover:text-brass-light"
                    >
                      {SITE.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brass-light" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass-light">
                      Registered Business GSTIN
                    </p>
                    <p className="mt-1 font-mono text-sm font-semibold tracking-wider text-cream">
                      {SITE.gstin}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brass-light" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass-light">
                      Business Hours
                    </p>
                    <p className="mt-1 text-cream/90">{SITE.businessHours}</p>
                  </div>
                </div>
              </div>

              <div className="mt-9 border-t border-cream/15 pt-7">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-sm bg-whatsapp px-5 py-3 text-xs font-bold tracking-wide text-white shadow-sm transition-colors hover:bg-whatsapp-dark"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Open Instant WhatsApp Chat</span>
                </a>
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-sm border border-border-soft bg-surface p-7 sm:p-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sage">
                B2B Enquiry
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-charcoal">
                Send your requirement via WhatsApp
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">
                No account or waiting required. Fill in your details below and
                launch a pre-formatted message directly to our WhatsApp business
                line.
              </p>

              <div className="mt-8">
                <EnquiryForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
