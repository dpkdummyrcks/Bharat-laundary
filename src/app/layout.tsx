import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-heading",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
});

const siteDescription =
  "Free doorstep pickup, expert wash & fold, wash & iron, dry cleaning and steam ironing, delivered back fresh in 48 hours. Transparent per-kg and per-piece pricing. Schedule a free pickup in 30 seconds.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.bharatlaundary.com"),
  title: {
    default: "BharatLaundry — Laundry & Dry Cleaning Delivered in 48 Hours",
    template: "%s | BharatLaundry",
  },
  description: siteDescription,
  keywords: [
    "laundry service",
    "dry cleaning",
    "wash and fold",
    "wash and iron",
    "steam ironing",
    "saree polish",
    "doorstep laundry pickup",
    "laundry near me",
    "Bharat Laundary",
  ],
  applicationName: "BharatLaundry",
  authors: [{ name: "Bharat Laundary", url: "https://www.bharatlaundary.com" }],
  creator: "Bharat Laundary",
  category: "Laundry & Dry Cleaning",
  openGraph: {
    type: "website",
    url: "https://www.bharatlaundary.com",
    siteName: "BharatLaundry",
    title: "BharatLaundry — Laundry & Dry Cleaning Delivered in 48 Hours",
    description: siteDescription,
    locale: "en_IN",
    images: [
      {
        url: "/images/hero-laundry.jpg",
        width: 1408,
        height: 1104,
        alt: "Freshly folded laundry and pressed shirts at a BharatLaundry studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BharatLaundry — Laundry & Dry Cleaning Delivered in 48 Hours",
    description: siteDescription,
    images: ["/images/hero-laundry.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
