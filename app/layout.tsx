import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const space = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin", "latin-ext"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
});

const siteUrl = "https://modybungalov.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Mody Bungalov | Sapanca Jakuzili Bungalov & Kamp Kabini",
  description:
    "Sapanca Çayiçi'de jakuzili, havuzlu ve geniş bahçeli bungalovlar. Sessiz ve huzurlu ortamda ailenizle keyifli bir tatil için WhatsApp'tan hemen rezervasyon yapın.",
  keywords: [
    "Sapanca bungalov",
    "Sapanca jakuzili bungalov",
    "Sapanca kamp kabini",
    "Sapanca konaklama",
    "Mody Bungalov",
    "Sapanca hafta sonu kaçamağı",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Mody Bungalov | Sapanca Jakuzili Bungalov & Kamp Kabini",
    description:
      "Sapanca Çayiçi'de jakuzili, havuzlu ve geniş bahçeli bungalovlar. Huzurlu bir tatil için WhatsApp'tan rezervasyon yapın.",
    url: siteUrl,
    siteName: "Mody Bungalov",
    locale: "tr_TR",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Mody Bungalov - doğayla iç içe bungalov",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mody Bungalov | Sapanca Jakuzili Bungalov & Kamp Kabini",
    description:
      "Sapanca Çayiçi'de jakuzili, havuzlu ve geniş bahçeli bungalovlar.",
    images: [
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200&q=80",
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="tr"
      className={`${space.variable} ${inter.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
