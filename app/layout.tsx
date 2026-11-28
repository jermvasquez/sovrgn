import type { Metadata, Viewport } from "next";
import { Archivo, Cinzel, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { pageDescription, pageTitle } from "@/lib/copy";
import { siteUrl, wordmarkFont } from "@/lib/config";
import "./globals.css";

const cinzel = Cinzel({
  weight: "700",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-cinzel",
  fallback: ["Times New Roman", "serif"],
});

const archivo = Archivo({
  weight: "variable",
  style: "normal",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-archivo",
  axes: ["wdth"],
  fallback: ["Arial", "sans-serif"],
});

const instrument = Instrument_Serif({
  weight: "400",
  style: "italic",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-serif",
  fallback: ["Times New Roman", "serif"],
});

const mono = JetBrains_Mono({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
  fallback: ["ui-monospace", "monospace"],
});

const preview = process.env.VERCEL_ENV === "preview";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: pageTitle,
  description: pageDescription,
  applicationName: "SOVRGN",
  alternates: { canonical: siteUrl },
  robots: preview
    ? { index: false, follow: false }
    : { index: true, follow: true },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: siteUrl,
    siteName: "SOVRGN",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-wordmark={wordmarkFont}
      className={`${cinzel.variable} ${archivo.variable} ${instrument.variable} ${mono.variable}`}
    >
      <body>
        <a className="skip" href="#hero-email">
          Skip to email
        </a>
        {children}
      </body>
    </html>
  );
}
