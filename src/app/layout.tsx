import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const TITLE = "Growth Navigate Startup Tools — 150 Best Tools for 2026";

const DESCRIPTION =
  "Growth Navigate is the 2026 directory of 150 startup tools with pricing, free-tier caps, honest trade-offs, a live stack calculator and 50 US business methods.";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:4000"
  ),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "growth navigate startup tools",
    "startup tool directory",
    "startup stack calculator",
    "SaaS tools 2026",
    "US side hustle methods",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Growth Navigate",
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: TITLE }],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Theme stylesheet for the Growth Navigate directory (public/style.css) */}
        <link rel="stylesheet" href="/style.css" />
        <link rel="preload" as="style" href="/style.css" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <TooltipProvider>
          <Toaster />
          {children}
        </TooltipProvider>
        {/* WARNING FOR AGENT: DO NOT REMOVE THIS SCRIPT */}
        <Script src="https://cdn.jsdelivr.net/gh/IdeavoAI/ideavo-scripts@latest/scripts/ideavo.min.js" />
      </body>
    </html>
  );
}
