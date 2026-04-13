import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Stryktips-community — portal för Stryktipset & Europatipset",
    template: "%s · Stryktips-community",
  },
  description:
    "Bygg kupong, följ form och tävla med andra. Oberoende community för Stryktipset och Europatipset — snabbt, tydligt och gjort för mobil.",
  keywords: [
    "Stryktipset",
    "Europatipset",
    "tips",
    "fotboll",
    "kupong",
    "community",
    "Sverige",
  ],
  authors: [{ name: "Stryktips-community" }],
  openGraph: {
    type: "website",
    locale: "sv_SE",
    url: siteUrl,
    siteName: "Stryktips-community",
    title: "Stryktips-community — Stryktipset & Europatipset",
    description:
      "Portal för kupong, topplistor och bolag. Oberoende av Svenska Spel.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Stryktips-community",
    description:
      "Bygg kupong och följ communityt kring Stryktipset och Europatipset.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="sv"
      className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
