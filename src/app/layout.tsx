import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { SITE } from "@/data/site";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} | Galvanized Iron & Steel Manufacturer, Moradabad`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "Advance Handicrafts (Moradabad, Uttar Pradesh) manufactures wholesale unpainted Galvanized Iron tubs, steel planters, doorstep metalware, and corporate gift products since 2020. GSTIN: 09BMWPA3714J1ZR.",
  keywords: [
    "Advance Handicrafts",
    "Moradabad metalware manufacturer",
    "galvanized iron tubs wholesale",
    "steel planters India",
    "doorstep planters manufacturer",
    "GI planters Moradabad",
    "bulk gift products manufacturer",
  ],
  openGraph: {
    title: `${SITE.name} — Galvanized Iron & Steel Manufacturer`,
    description:
      "Precision unpainted Galvanized Iron tubs, steel & doorstep planters handcrafted in Moradabad for B2B wholesale supply.",
    type: "website",
    locale: "en_IN",
    siteName: SITE.name,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable}`}
    >
      <body
        suppressHydrationWarning
        className="flex min-h-screen flex-col bg-cream text-charcoal antialiased"
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
