import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Unix Timestamp Converter - Epoch to Date & Back | epoch-converter",
  description:
    "Convert Unix timestamps to human-readable dates and back. Supports seconds, milliseconds, multiple formats, timezones, and quick actions. Free online epoch converter.",
  keywords: [
    "unix timestamp converter",
    "epoch converter",
    "timestamp to date",
    "date to timestamp",
    "unix time converter",
    "epoch time",
    "unix time",
  ],
  openGraph: {
    title: "Unix Timestamp Converter - Epoch to Date & Back",
    description:
      "Convert Unix timestamps to human-readable dates and back. Supports multiple formats, timezones, and quick actions.",
    type: "website",
    locale: "en_US",
    url: "https://epoch-converter.vercel.app",
    siteName: "Epoch Converter",
  },
  twitter: {
    card: "summary_large_image",
    title: "Unix Timestamp Converter - Epoch to Date & Back",
    description:
      "Convert Unix timestamps to human-readable dates and back. Free online tool with timezone support.",
  },
  alternates: {
    canonical: "https://epoch-converter.vercel.app",
  },
  verification: {
    google: "uRTAz7j8N8jDW5BzJaGn-wzrFY5C7KNStVLMKlGzo_4",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Unix Timestamp Converter",
  url: "https://epoch-converter.vercel.app",
  description:
    "Convert Unix timestamps to human-readable dates and back. Supports seconds, milliseconds, multiple formats, and timezones.",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Any",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  browserRequirements: "Requires JavaScript",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
