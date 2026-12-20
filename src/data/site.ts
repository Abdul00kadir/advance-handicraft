export const SITE = {
  name: "Advance Handicrafts",
  shortName: "AH",
  tagline: "Precision Galvanized Iron & Steel Metalware",
  proprietor: "Raees Ahmed",
  established: "2020",
  gstin: "09BMWPA3714J1ZR",
  city: "Moradabad",
  state: "Uttar Pradesh",
  postalCode: "244001",
  address:
    "Evergreen Colony, Shahidabad, opposite RTO Office, nearby Water Tank, Moradabad, Uttar Pradesh 244001",
  addressLines: [
    "Evergreen Colony, Shahidabad",
    "Opposite RTO Office, Nearby Water Tank",
    "Moradabad, Uttar Pradesh 244001, India",
  ],
  phoneDisplay: "+91 97612 78612",
  phoneHref: "tel:+919761278612",
  whatsappNumber: "919761278612",
  defaultWhatsAppMessage:
    "Hello Advance Handicrafts, I would like to enquire about your products.",
  giftCatalogPdf: "/Gift.pdf",
  giftCatalogPptx: "/Gift.pptx",
  businessHours: "Monday – Saturday, 9:30 AM – 7:00 PM IST",
} as const;

export function buildWhatsAppUrl(message: string = SITE.defaultWhatsAppMessage): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const PRODUCT_INTEREST_OPTIONS = [
  "Galvanized Tubs",
  "Steel Planters",
  "Doorstep Planters",
  "Gift Products",
  "Custom Bulk Order",
] as const;

export const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "Bulk Order & Shipping Policy", href: "/shipping-policy" },
] as const;
