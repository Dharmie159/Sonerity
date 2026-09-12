import type { Metadata } from "next";
import { Onest } from "next/font/google";
import "./globals.css";

const onest = Onest({
  subsets: ["latin"],
  variable: "--font-onest",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sonerity — Process Large-Scale Audio Datasets Faster",
  description:
    "Sonerity brings automated audio quality analysis and human review into one workflow, helping teams QA thousands of recordings with less manual work.",
  alternates: {
    canonical: "https://sonerity.com/",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={onest.variable}>
      <body>{children}</body>
    </html>
  );
}
