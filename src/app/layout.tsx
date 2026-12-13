import type { Metadata } from "next";
import React from "react";
import { Faculty_Glyphic, Jost } from "next/font/google";
import "./globals.css";
import { BRAND } from "@/data/studio";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const facultyGlyphic = Faculty_Glyphic({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  variable: "--font-faculty",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
  variable: "--font-jost",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vela-studio-london.vercel.app"),
  title: {
    default: `${BRAND.name} — Hair & Beauty Salon in Soho, London`,
    template: `%s | ${BRAND.name}`,
  },
  description:
    "A calm, light-filled studio in Soho, London for precision cuts, lived-in colour, restorative facials, nails and beauty care — tailored to you, never rushed.",
  openGraph: {
    type: "website",
    siteName: BRAND.name,
    title: `${BRAND.name} — Soft, Considered Beauty for Every Day`,
    description:
      "Precision cuts, lived-in colour, botanical facials, gel nails and unhurried salon care on Berwick Street, Soho, London.",
    images: [
      {
        url: "/images/hero-desktop.jpg",
        width: 1600,
        height: 900,
        alt: "Vela Studio sunlit minimalist hair and beauty salon in Soho, London",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} — Hair & Beauty Salon, Soho London`,
    description:
      "A calm, light-filled studio for precision cuts, lived-in colour and restorative hair & beauty care.",
    images: ["/images/hero-desktop.jpg"],
  },
};

const navInitScript = `
(function() {
  try {
    var root = document.documentElement;
    var isHome = window.location.pathname === '/';
    var y = window.scrollY || 0;
    root.setAttribute('data-nav', y <= 24 ? (isHome ? 'hero' : 'top') : 'solid');
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${facultyGlyphic.variable} ${jost.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: navInitScript }} />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
