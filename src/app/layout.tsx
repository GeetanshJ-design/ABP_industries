import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingContactActions } from "@/components/FloatingContactActions";
import { getCompanySettings } from "@/lib/data-store";
import { SEO_KEYWORDS, SITE_URL } from "@/lib/site-config";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "AP Plastic Industries | Silicone & Rubber Footwear Branding Components Manufacturer India",
    template: "%s | AP Plastic Industries",
  },
  description:
    "AP Plastic Industries manufactures precision customized silicone shoe logos, rubber shoe stickers, 3D silicone labels, and footwear branding components in India for global footwear manufacturers.",
  keywords: SEO_KEYWORDS,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "AP Plastic Industries",
    title: "AP Plastic Industries — Precision Silicone & Rubber Branding Solutions for Footwear",
    description:
      "Manufacturing customized silicone and rubber logos, labels, and branding components for footwear manufacturers worldwide.",
    images: [
      {
        url: "/images/hero-footwear.jpg",
        width: 1600,
        height: 900,
        alt: "AP Plastic Industries 3D Silicone Footwear Branding Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AP Plastic Industries — Silicone & Rubber Footwear Branding Components",
    description:
      "Custom B2B silicone and rubber logo manufacturer based in India supplying international footwear brands and factories.",
    images: ["/images/hero-footwear.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/images/ap-logo.svg",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getCompanySettings();

  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="flex min-h-screen flex-col">
        <Navbar brandName={settings.brandName} />
        <main className="flex-1">{children}</main>
        <Footer settings={settings} />
        <FloatingContactActions
          whatsappNumber={settings.whatsappNumber}
          businessEmail={settings.businessEmail}
        />
      </body>
    </html>
  );
}
