import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "بنيان الذكي · ابنِ حسب الكود. سعّر حسب السوق. ادفع بعد الإثبات.",
  description:
    "بنيان الذكي يفحص مخططاتك وفق كود البناء السعودي، يسعّر جدول الكميات حسب السوق السعودي، ولا يحرّر المدفوعات إلا بعد التحقق الميداني.",
  keywords: [
    "كود البناء السعودي",
    "مطابقة SBC",
    "فحص مخططات بالذكاء الاصطناعي",
    "تسعير جدول كميات",
    "ذكاء اصطناعي للبناء",
    "المملكة العربية السعودية",
    "ضمان ذكي",
    "مكاتب هندسية",
    "بنيان الذكي",
  ],
  openGraph: {
    type: "website",
    title: "بنيان الذكي · ابنِ حسب الكود. سعّر حسب السوق. ادفع بعد الإثبات.",
    description:
      "بنيان الذكي يفحص مخططاتك وفق كود البناء السعودي، يسعّر جدول الكميات حسب السوق السعودي، ولا يحرّر المدفوعات إلا بعد التحقق الميداني.",
    images: [{ url: "/img/og-ar.jpg", width: 1200, height: 630 }],
    locale: "ar_SA",
    alternateLocale: "en_US",
    siteName: "بنيان الذكي",
  },
  twitter: {
    card: "summary_large_image",
    title: "بنيان الذكي · ابنِ حسب الكود. سعّر حسب السوق. ادفع بعد الإثبات.",
    description:
      "فحص مخططات بالذكاء الاصطناعي، تسعير جداول كميات لحظي، وضمان ذكي للمدفوعات في قطاع البناء السعودي.",
    images: ["/img/og-ar.jpg"],
  },
  alternates: { languages: { en: "/" } },
};

export default function ArLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#FAF8F3" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "بنيان الذكي",
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web",
              description:
                "منصة ذكاء اصطناعي تفحص المخططات وفق كود البناء السعودي، تسعّر جداول الكميات حسب السوق السعودي، وتحرّر المدفوعات بعد التحقق من التسليم.",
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
