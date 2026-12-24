import type { Metadata } from "next";
import { BonatechLogo } from "@/components/BonatechLogo";
import "./globals.css";

export const metadata: Metadata = { title: "Page not found | Bonatech AI", robots: { index: false } };

export default function NotFound() {
  return (
    <html lang="en" dir="ltr">
      <body>
        <main className="on-navy grid min-h-dvh place-items-center bg-navy px-5 text-center text-ivory">
          <div>
            <div className="flex justify-center"><BonatechLogo tone="dark" height={42} /></div>
            <h1 className="mt-10 text-4xl">This page is not on the plan</h1>
            <p className="mt-3 text-mist">The link may be old or mistyped.</p>
            <p lang="ar" dir="rtl" className="mt-1 text-mist">قد يكون الرابط قديماً أو غير صحيح.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3"><a href="/" className="btn btn-gold">Go to the home page</a><a href="/ar" lang="ar" className="btn btn-line">الصفحة الرئيسية</a></div>
          </div>
        </main>
      </body>
    </html>
  );
}
