import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { BonatechLogo } from "@/components/BonatechLogo";
import { BRAND } from "@/lib/brand";

export const metadata: Metadata = {
  title: `Page not found · ${BRAND.name}`,
  robots: { index: false },
  icons: { icon: "/img/favicon.svg", apple: "/img/apple-touch-icon.png" },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" dir="ltr">
      <body>
        <div className="ivory-bg" aria-hidden="true" />
        <main className="relative z-10 grid min-h-dvh place-items-center px-5 py-16 text-center">
          <div className="flex flex-col items-center gap-6">
            <BonatechLogo height={46} />
            <p className="kicker mt-6 justify-center">Error 404</p>
            <h1 className="h-display text-[clamp(32px,6vw,60px)] leading-[1.05]">This page isn&apos;t on the plan</h1>
            <p className="max-w-[440px] text-[16px] leading-relaxed text-text2">
              The link may be old or mistyped. Head back to the homepage to see what {BRAND.name} does.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/" prefetch={false} className="btn btn-navy">Back to homepage</Link>
              <Link href="/ar" prefetch={false} lang="ar" className="btn btn-ghost font-ar">الصفحة العربية</Link>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
