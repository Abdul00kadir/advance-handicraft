import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Advance Handicrafts portfolio website and WhatsApp-based B2B enquiry communications.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      subtitle="How Advance Handicrafts handles visitor information across this portfolio website and WhatsApp enquiry workflow."
      lastUpdated="December 2026"
      sections={[
        {
          heading: "1. Zero On-Site Data Storage",
          body: [
            "This website is a static B2B manufacturer portfolio for Advance Handicrafts (Moradabad, Uttar Pradesh). We do not operate user accounts, e-commerce checkouts, payment gateways, or backend databases that collect or store personal information entered into forms on this site.",
          ],
        },
        {
          heading: "2. WhatsApp Enquiry Redirection",
          body: [
            "When you complete the enquiry form on our About Us page and click 'Request via WhatsApp', your browser constructs a pre-filled WhatsApp message containing the details you typed (such as your name, company name, phone number, product interest, and requirement). You are redirected directly to WhatsApp to review and send the message yourself.",
            "Any communication conducted via WhatsApp is governed by WhatsApp's own Privacy Policy and Terms of Service in addition to our confidentiality practices for business enquiries.",
          ],
        },
        {
          heading: "3. Use of Shared Business Information",
          body: [
            "Information you voluntarily share with Advance Handicrafts over WhatsApp, telephone, or direct correspondence is used solely to respond to product enquiries, prepare wholesale quotations, coordinate custom specifications, and fulfil confirmed orders.",
            "We do not sell, rent, or trade buyer contact details with third-party marketing agencies.",
          ],
        },
        {
          heading: "4. Cookies & Hosting Logs",
          body: [
            "This portfolio website does not use advertising trackers or third-party behavioral cookies. Standard hosting infrastructure (such as Vercel) may temporarily record anonymized technical request metadata (e.g., browser type, timestamp, and page path) solely to ensure security, uptime, and fast content delivery.",
          ],
        },
        {
          heading: "5. External Links",
          body: [
            "Links to external services such as WhatsApp (wa.me) operate outside our control. We encourage visitors to review the privacy practices of any third-party platform they choose to engage with.",
          ],
        },
      ]}
    />
  );
}
