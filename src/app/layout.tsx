import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bonyan AI · Build to code. Price to market. Pay on proof.",
  description:
    "Bonyan AI checks your drawings against the Saudi Building Code, prices the BOQ against the Saudi market, and releases payments only when the work is verified on site.",
  keywords: [
    "Saudi Building Code",
    "SBC compliance",
    "AI blueprint audit",
    "BOQ pricing",
    "construction AI",
    "Saudi Arabia",
    "smart escrow",
    "engineering offices",
    "Bonyan AI",
  ],
  metadataBase: new URL("https://bonyan.ai"),
  openGraph: {
    type: "website",
    title: "Bonyan AI · Build to code. Price to market. Pay on proof.",
    description:
      "Bonyan AI checks your drawings against the Saudi Building Code, prices the BOQ against the Saudi market, and releases payments only when the work is verified on site.",
    images: [{ url: "/img/og-en.jpg", width: 1200, height: 630 }],
    locale: "en_US",
    alternateLocale: "ar_SA",
    siteName: "Bonyan AI",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bonyan AI · Build to code. Price to market. Pay on proof.",
    description:
      "AI-powered blueprint audits, live BOQ pricing, and smart escrow for Saudi construction.",
    images: ["/img/og-en.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: { icon: "/img/favicon.svg" },
  alternates: { languages: { ar: "/ar" } },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#FAF8F3" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "Bonyan AI",
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web",
              description:
                "AI-powered platform that checks drawings against the Saudi Building Code, prices BOQ against the Saudi market, and releases payments on verified delivery.",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "SAR",
                availability: "https://schema.org/PreOrder",
              },
              areaServed: {
                "@type": "Country",
                name: "Saudi Arabia",
              },
            }),
          }}
        />
      </head>
      <body className="antialiased" suppressHydrationWarning>{children}</body>
    </html>
  );
}
