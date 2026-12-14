import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Manrope } from "next/font/google";
import { MotionProvider } from "@/components/motion-provider";
import { business } from "@/data/business";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const headingFont = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const siteUrl = getSiteUrl();
const title = "Jacob's Roofing | Roofing Supplier in Orani, Bataan";
const description =
  "Jacob's Roofing supplies and customizes long span, tile span, rib-type and corrugated roofing sheets, steel decking, metal cladding and accessories in Orani, Bataan. Request a quotation today.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | Jacob's Roofing",
  },
  description,
  applicationName: business.name,
  keywords: [
    "roofing supplier Orani Bataan",
    "roofing materials Orani",
    "long span roofing Bataan",
    "tile span roofing Orani",
    "steel decking Bataan",
    "rib-type roofing Bataan",
    "Jacob's Roofing Orani",
    "corrugated roofing sheets Bataan",
    "metal cladding Bataan",
    "roofing accessories Bataan",
  ],
  authors: [{ name: business.name, url: siteUrl }],
  creator: business.name,
  publisher: business.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: "/",
    siteName: business.name,
    title,
    description,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Jacob's Roofing — Tibay. Ganda. Sigurado. Roofing supplier in Orani, Bataan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "construction",
};

export const viewport: Viewport = {
  themeColor: "#15191F",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-orange focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-charcoal"
        >
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
