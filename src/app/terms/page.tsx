import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing the use of the Advance Handicrafts B2B corporate portfolio website.",
};

export default function TermsPage() {
  return (
    <LegalLayout
      title="Terms & Conditions"
      subtitle="General terms applicable to browsing this portfolio showcase and initiating trade enquiries with Advance Handicrafts."
      lastUpdated="December 2026"
      sections={[
        {
          heading: "1. Portfolio & Informational Purpose",
          body: [
            "This website serves strictly as a corporate B2B portfolio for Advance Handicrafts, Moradabad, Uttar Pradesh. Displaying products, dimensions, materials, or downloadable catalogs on this site does not constitute a binding retail offer to sell.",
            "All product availability, minimum order quantities (MOQs), commercial pricing, taxes (GST), lead times, and dispatch terms are finalized strictly through direct written quotation or confirmed purchase order.",
          ],
        },
        {
          heading: "2. Specifications & Custom Orders",
          body: [
            "Because our Galvanized Iron tubs, steel planters, and metalware are manufactured through sheet-metal forming and hand-finished workshop processes, minor tolerances in dimensions, seam placement, and natural zinc spangle patterns are inherent characteristics of raw unpainted metalware.",
            "Custom dimensions, gauges, or designs must be formally approved in writing prior to production commencement.",
          ],
        },
        {
          heading: "3. Intellectual Property",
          body: [
            "All brand marks, written copy, layout designs, photographs, product presentations, and downloadable catalog files (including Gift.pdf and Gift.pptx) published on this site belong to Advance Handicrafts unless otherwise stated. They may not be reproduced, redistributed, or used commercially without prior written consent.",
          ],
        },
        {
          heading: "4. Governing Law & Jurisdiction",
          body: [
            "These terms and any commercial transactions entered into with Advance Handicrafts (GSTIN: 09BMWPA3714J1ZR) shall be governed by the laws of India. Any disputes arising in connection with these terms or supplied goods shall be subject to the exclusive jurisdiction of the competent courts in Moradabad, Uttar Pradesh.",
          ],
        },
      ]}
    />
  );
}
