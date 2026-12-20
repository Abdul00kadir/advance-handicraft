import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Bulk Order & Shipping Policy",
  description:
    "Wholesale production timelines, packaging standards, and dispatch policy for Advance Handicrafts B2B orders.",
};

export default function ShippingPolicyPage() {
  return (
    <LegalLayout
      title="Bulk Order & Shipping Policy"
      subtitle="Standard guidelines for wholesale production runs, protective metalware packaging, and transport dispatch from Moradabad."
      lastUpdated="December 2026"
      sections={[
        {
          heading: "1. Wholesale & Bulk Order Confirmation",
          body: [
            "Advance Handicrafts operates exclusively as a B2B manufacturer serving wholesale, retail, nursery, hospitality, and corporate gifting buyers. Minimum order quantities (MOQs) depend on product category, standard vs. custom sizing, and finish requirements.",
            "Production schedules are confirmed only after written approval of specifications and receipt of the agreed advance payment terms documented on our official proforma invoice.",
          ],
        },
        {
          heading: "2. Production Lead Times",
          body: [
            "Lead times vary based on order volume, workshop queue, and whether items are standard catalog dimensions or custom-fabricated. Estimated dispatch timelines are provided clearly during quotation and communicated proactively during production.",
          ],
        },
        {
          heading: "3. Protective Packaging & Nesting",
          body: [
            "To minimize transit scratches and optimize freight volume, tapered tubs and planters are typically nested where structurally safe, separated with protective inter-layers, and packed in sturdy corrugated cartons, gunny sacks, or transport-grade bundles suited to road freight.",
          ],
        },
        {
          heading: "4. Freight & Dispatch from Moradabad",
          body: [
            "Orders are dispatched from our Moradabad, Uttar Pradesh unit via road transport carriers, buyer-nominated logistics partners, or regional parcel services on an ex-factory (EXW) or freight-to-pay basis unless explicitly agreed otherwise in the written quotation.",
            "Transit insurance, unloading, and applicable GST invoicing / e-Way bill documentation are coordinated prior to dispatch.",
          ],
        },
        {
          heading: "5. Transit Inspection",
          body: [
            "Buyers are advised to inspect shipment counts and outer packaging immediately upon delivery. Any visible freight damage or discrepancy should be noted on the carrier receipt (LR copy) and reported to our Moradabad desk via WhatsApp (+91 97612 78612) with clear photographs within 48 hours of receipt.",
          ],
        },
      ]}
    />
  );
}
