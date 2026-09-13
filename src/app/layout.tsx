import type { Metadata } from "next";
import { Onest } from "next/font/google";
import "./globals.css";

const onest = Onest({
  subsets: ["latin"],
  variable: "--font-onest",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sonerity — The Automated Audio QA Tool for Speech & Voice Datasets",
  description:
    "Sonerity is the modern audio QA tool for speech and voice AI teams. Automate audio quality analysis, SNR checks, clipping detection, and human review at scale.",
  keywords: [
    "audio QA tool",
    "audio quality assurance",
    "speech dataset QA",
    "voice AI QA",
    "audio QA software",
    "audio dataset review",
    "automated SNR analysis",
    "audio clipping detection",
    "Sonerity",
  ],
  alternates: {
    canonical: "https://sonerity.com/",
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "9e3wqQ7D_0Wpm5vdz0masdzHVxKLWbbLm-DOm8Y0MjE",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sonerity.com/",
    siteName: "Sonerity",
    title: "Sonerity — The Automated Audio QA Tool for Speech & Voice Datasets",
    description:
      "Sonerity is the modern audio QA tool for speech and voice AI teams. Automate audio quality analysis, SNR checks, clipping detection, and human review at scale.",
    images: [
      {
        url: "https://sonerity.com/hero-screenshot.png",
        width: 1148,
        height: 646,
        alt: "Sonerity automated audio QA tool dashboard",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sonerity — The Automated Audio QA Tool for Speech & Voice Datasets",
    description:
      "Sonerity is the modern audio QA tool for speech and voice AI teams. Automate audio quality analysis, SNR checks, clipping detection, and human review at scale.",
    images: ["https://sonerity.com/hero-screenshot.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": "https://sonerity.com/#software",
      "name": "Sonerity",
      "url": "https://sonerity.com/",
      "applicationCategory": "MultimediaApplication",
      "operatingSystem": "Web",
      "description":
        "Sonerity is an automated audio QA tool that streamlines audio dataset validation and human quality review for speech and voice AI teams.",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD",
      },
    },
    {
      "@type": "Organization",
      "@id": "https://sonerity.com/#organization",
      "name": "Sonerity",
      "url": "https://sonerity.com/",
      "logo": "https://sonerity.com/logo.svg",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={onest.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
