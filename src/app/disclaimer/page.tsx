import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "Product photography, raw metal finish variation, and general informational disclaimer for Advance Handicrafts.",
};

export default function DisclaimerPage() {
  return (
    <LegalLayout
      title="Disclaimer"
      subtitle="Important notes regarding product representation, raw metallic finish variations, and website content accuracy."
      lastUpdated="December 2026"
      sections={[
        {
          heading: "1. Raw Metal Finish & Visual Appearance",
          body: [
            "Advance Handicrafts specializes in unpainted, raw Galvanized Iron and steel metalware. Natural surface characteristics such as zinc spangle crystallization, slight sheen differences across sheet batches, light forming marks, and subtle tonal variation under different lighting conditions are normal and expected.",
            "Product images shown on this website and in downloadable catalogs are for visual reference and proportion guidance. Colors and metallic brightness may vary depending on your display screen settings.",
          ],
        },
        {
          heading: "2. Dimensional Tolerances",
          body: [
            "Listed product measurements are approximate nominal dimensions provided for catalog reference. Actual finished dimensions may vary marginally due to rolled rims, sheet gauge thickness, and handcrafted forming processes.",
          ],
        },
        {
          heading: "3. No Online Pricing or Guarantees",
          body: [
            "Raw material prices for galvanized iron and steel fluctuate periodically in the domestic market. Consequently, this website intentionally omits fixed pricing and shopping cart checkout features. Always request a current quotation before confirming project budgets.",
          ],
        },
        {
          heading: "4. Content Updates",
          body: [
            "While we strive to keep catalog entries, downloadable files, and contact details accurate and up to date, Advance Handicrafts reserves the right to revise, add, or discontinue product designs and specifications at any time without prior notice.",
          ],
        },
      ]}
    />
  );
}
