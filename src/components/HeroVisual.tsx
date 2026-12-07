"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Icon } from "./Icons";

const COPY = {
  en: {
    aria: "Bonatech AI checking a floor plan against Saudi codes",
    url: "app.bonatechai.com / compliance", project: "Al Nakheel Residential Tower", meta: "Level 3 · SBC 201 · SBC 801", scanning: "AI scanning",
    rooms: ["Majlis · 46 m²", "Living", "Bedroom 1", "Kitchen", "Corridor C3", "Bath", "Stair"], width: "24.00 m",
    issue: "Exit door too narrow", measure: "0.90 m → needs 1.12 m",
    kpis: [["Critical", "3"], ["Warnings", "7"], ["Passed", "1,274"]], compliance: "Compliance",
    price: "Live price match", priceVal: "SAR 2,740", priceUnit: "/t", priceMeta: "Rebar 16 mm · 6 suppliers",
    milestone: "Milestone 3 · Facade", check: "QR + site check", verified: "Verified", released: "SAR 535,000 released to factory",
  },
  ar: {
    aria: "Bonatech AI يفحص مخططًا وفق الأكواد السعودية",
    url: "app.bonatechai.com / المطابقة", project: "برج النخيل السكني", meta: "الطابق 3 · SBC 201 · SBC 801", scanning: "جارٍ الفحص",
    rooms: ["مجلس · 46 م²", "معيشة", "غرفة نوم 1", "مطبخ", "ممر C3", "حمام", "درج"], width: "24.00 م",
    issue: "باب الخروج أضيق من المطلوب", measure: "0.90 م ← المطلوب 1.12 م",
    kpis: [["حرجة", "3"], ["تحذيرات", "7"], ["مطابقة", "1,274"]], compliance: "نسبة المطابقة",
    price: "مطابقة الأسعار لحظيًا", priceVal: "2,740 ر.س", priceUnit: "/طن", priceMeta: "حديد 16 مم · 6 موردين",
    milestone: "الدفعة 3 · الواجهة", check: "QR + فحص ميداني", verified: "تم التحقق", released: "تحرير 535,000 ر.س للمصنع",
  },
} as const;

/** Animated "AI audit" composition: vector floor plan, scanning beam, pins,
 *  floating KPI cards and a phone, with soft mouse parallax on desktop. */
export default function HeroVisual({ locale = "en" }: { locale?: "en" | "ar" }) {
  const t = COPY[locale];
  const ar = locale === "ar";
  const wrap = useRef<HTMLDivElement>(null);
  const [score, setScore] = useState(0);

  // count the compliance score up
  useEffect(() => {
    let raf = 0;
    let t0 = 0;
    const tick = (t: number) => {
      if (!t0) t0 = t;
      const p = Math.min((t - t0 - 900) / 1800, 1);
      if (p > 0) setScore(Math.round((1 - Math.pow(1 - p, 3)) * 92));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // mouse parallax (desktop, motion allowed)
  useEffect(() => {
    const el = wrap.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.matchMedia("(hover: none)").matches) return;
    let raf = 0, x = 0, y = 0, cx = 0, cy = 0;
    const onMove = (e: MouseEvent) => {
      x = e.clientX / window.innerWidth - 0.5;
      y = e.clientY / window.innerHeight - 0.5;
    };
    const loop = () => {
      cx += (x - cx) * 0.06;
      cy += (y - cy) * 0.06;
      el.querySelectorAll<HTMLElement>("[data-depth]").forEach((n) => {
        const d = Number(n.dataset.depth);
        n.style.transform = `translate3d(${cx * d * 40}px, ${cy * d * 40}px, 0)`;
      });
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => { window.removeEventListener("mousemove", onMove); cancelAnimationFrame(raf); };
  }, []);

  const C = 2 * Math.PI * 26;

  return (
    <div ref={wrap} dir="ltr" className="relative mx-auto w-full max-w-[620px] lg:max-w-none" aria-label={t.aria} role="img">
      {/* glow + orbit */}
      <div className="pointer-events-none absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(197,154,62,.22),transparent)] blur-2xl" />
      <svg className="orbit pointer-events-none absolute -right-16 -top-16 hidden size-[220px] opacity-60 lg:block" viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r="96" fill="none" stroke="#c59a3e" strokeOpacity=".35" strokeDasharray="2 7" />
        <circle cx="100" cy="4" r="4" fill="#c59a3e" />
      </svg>

      {/* main audit window */}
      <div data-depth="0.35" className="will-change-transform">
        <div className="device enter" style={{ animationDelay: ".35s" }}>
          <div className="device-bar"><i className="hidden sm:block" /><i className="hidden sm:block" /><i className="hidden sm:block" /><span dir={ar ? "rtl" : undefined}>{t.url}</span></div>
          <div dir={ar ? "rtl" : undefined} className="flex items-center justify-between gap-2 px-3 pt-3 sm:gap-3 sm:px-5 sm:pt-4">
            <div className="min-w-0">
              <b className="block truncate text-[13px] text-navy sm:text-[15px]">{t.project}</b>
              <span className="font-mono text-[10px] text-muted sm:text-[11px]">{t.meta}</span>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-goldl bg-gsoft px-2 py-1 text-[10px] font-semibold text-gold2 sm:gap-2 sm:px-3 sm:py-1.5 sm:text-[12px]">
              <span className="live-dot !bg-gold after:!border-gold" /> {t.scanning}
            </span>
          </div>

          <div className="relative m-2 overflow-hidden rounded-lg border border-line bg-[#fdfcf9] sm:m-4 sm:rounded-xl">
            <div className="blueprint-grid absolute inset-0" />
            <svg viewBox="0 0 560 330" className="relative block w-full" aria-hidden="true">
              <g fill="none" stroke="#14213d" strokeWidth="2.2" strokeLinejoin="round">
                <rect x="20" y="18" width="520" height="294" />
                <path d="M200 18v118M200 176v136M20 136h180M330 18v150h210M330 220v92M200 220h130M420 168v52" />
              </g>
              <g fill="none" stroke="#14213d" strokeOpacity=".35" strokeWidth="1.2">
                <path d="M200 136a40 40 0 0 1 40 40M330 168a30 30 0 0 0 30 -30M420 220a26 26 0 0 1 26 26" />
              </g>
              <rect x="200" y="136" width="130" height="84" fill="#C0392B" fillOpacity=".06" stroke="#C0392B" strokeOpacity=".5" strokeDasharray="5 4" />
              <g fontFamily={ar ? "Readex Pro, Inter, sans-serif" : "Inter, sans-serif"} fontSize="11" fill="#646D7E">
                <text x="36" y="40">{t.rooms[0]}</text>
                <text x="216" y="40">{t.rooms[1]}</text>
                <text x="346" y="40">{t.rooms[2]}</text>
                <text x="36" y="158">{t.rooms[3]}</text>
                <text x="216" y="242">{t.rooms[4]}</text>
                <text x="346" y="242">{t.rooms[5]}</text>
                <text x="436" y="190">{t.rooms[6]}</text>
              </g>
              <g fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#87651c">
                <path d="M20 326h520" stroke="#c59a3e" strokeWidth="1" />
                <text x="262" y="324" textAnchor="middle" fill="#87651c" fontFamily={ar ? "Readex Pro, sans-serif" : undefined}>{t.width}</text>
              </g>
            </svg>
            <div className="scan-beam" />
            <span className="pin fail" style={{ left: "40%", top: "52%", animationDelay: "1.6s" }}><b>1</b></span>
            <span className="pin warn" style={{ left: "70%", top: "24%", animationDelay: "2.3s" }}><b>2</b></span>
            <span className="pin warn" style={{ left: "84%", top: "78%", animationDelay: "3s" }}><b>3</b></span>
            {/* callout */}
            <div dir={ar ? "rtl" : undefined} className="float-card !absolute !rounded-xl !p-2.5 !shadow-[0_14px_40px_rgba(20,33,61,.16)] max-w-[55%] sm:!p-3 sm:max-w-none" style={{ left: "44%", top: "56%", animationDelay: "2s, 2s" }}>
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-bad sm:gap-2 sm:text-[11px]"><span className="size-1.5 rounded-full bg-bad" />SBC 801 · §1005.3</div>
              <b className="mt-1 block text-[12px] text-navy sm:text-[13px]">{t.issue}</b>
              <span className="font-mono text-[10px] text-muted sm:text-[11.5px]">{t.measure}</span>
            </div>
          </div>

          <div dir={ar ? "rtl" : undefined} className="grid grid-cols-3 gap-1.5 px-2 pb-2 sm:gap-3 sm:px-4 sm:pb-4">
            {t.kpis.map(([l, v], i) => [l, v, ["text-bad", "text-warn", "text-good"][i]]).map(([l, v, c]) => (
              <div key={l} className="rounded-lg border border-line bg-raised px-2 py-1.5 sm:rounded-xl sm:px-3 sm:py-2">
                <span className="text-[9px] text-muted sm:text-[11px]">{l}</span>
                <b className={`block font-head text-[16px] leading-tight sm:text-[20px] ${c}`}>{v}</b>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* floating: compliance score */}
      <div data-depth="0.9" className="absolute -left-4 top-[27%] z-[3] hidden sm:block lg:-left-10">
        <div className="float-card !static w-[190px]" style={{ animationDelay: "1.1s, 1.1s" }}>
          <div className="flex items-center gap-3">
            <svg width="62" height="62" viewBox="0 0 62 62" className="-rotate-90">
              <defs><linearGradient id="ringGold" x1="0" x2="1"><stop offset="0" stopColor="#87651c" /><stop offset="1" stopColor="#e2c27e" /></linearGradient></defs>
              <circle cx="31" cy="31" r="26" fill="none" strokeWidth="6" className="ring-track" />
              <circle cx="31" cy="31" r="26" fill="none" strokeWidth="6" className="ring-val" strokeDasharray={C} strokeDashoffset={C - (C * score) / 100} />
            </svg>
            <div dir={ar ? "rtl" : undefined}>
              <span className="text-[11.5px] font-medium text-muted">{t.compliance}</span>
              <b className="block font-head text-[28px] leading-none text-navy">{score}<span className="text-[14px] text-muted">/100</span></b>
            </div>
          </div>
        </div>
      </div>

      {/* floating: live price */}
      <div data-depth="1.2" className="absolute -right-3 top-[6%] z-[3] hidden sm:block lg:-right-10">
        <div dir={ar ? "rtl" : undefined} className="float-card !static w-[226px]" style={{ animationDelay: "1.5s, 1.5s" }}>
          <div className="flex items-center gap-2 text-[12px] font-semibold text-text2"><Icon name="tag" size={15} className="text-gold" />{t.price}</div>
          <div className="mt-1.5 flex items-end justify-between">
            <div><b className="block font-head text-[20px] leading-none text-good">{t.priceVal}<span className="text-[12px] text-muted">{t.priceUnit}</span></b><span className="text-[11px] text-muted">{t.priceMeta}</span></div>
            <svg width="58" height="28" viewBox="0 0 58 28" aria-hidden="true"><path className="spark-path" d="M2 22 L10 18 L18 20 L26 12 L34 15 L42 8 L50 10 L56 4" fill="none" stroke="#0E8A5F" strokeWidth="2" strokeLinecap="round" /></svg>
          </div>
        </div>
      </div>

      {/* floating: escrow */}
      <div data-depth="1" className="absolute -left-4 top-[57%] z-[3] hidden sm:block lg:-left-8">
        <div dir={ar ? "rtl" : undefined} className="float-card !static w-[230px]" style={{ animationDelay: "1.9s, 1.9s" }}>
          <div className="flex items-center gap-2 text-[12px] font-semibold text-text2"><Icon name="unlock" size={15} className="text-gold" />{t.milestone}</div>
          <div className="mt-2 flex items-center justify-between text-[12px]"><span className="text-muted">{t.check}</span><b className="text-good">{t.verified}</b></div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#efe8da]"><div className="bar-fill h-full rounded-full bg-gradient-to-r from-gold2 to-gold" /></div>
          <span className="mt-1.5 block text-[11px] text-muted">{t.released}</span>
        </div>
      </div>

      {/* phone */}
      <div data-depth="1.5" className="absolute -bottom-24 -right-4 z-[4] hidden w-[150px] md:block lg:-right-16 lg:w-[160px]">
        <div className="phone enter" style={{ animationDelay: "1.2s" }}>
          <div><Image src="/img/ivory-phone-scan.webp" alt="" width={600} height={1298} className="block h-auto w-full" priority /></div>
        </div>
      </div>
    </div>
  );
}
