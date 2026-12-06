"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Icon } from "./Icons";

/** Animated "AI audit" composition: vector floor plan, scanning beam, pins,
 *  floating KPI cards and a phone, with soft mouse parallax on desktop. */
export default function HeroVisual() {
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
    <div ref={wrap} className="relative mx-auto w-full max-w-[620px] lg:max-w-none" aria-label="Bonatech checking a floor plan against Saudi codes" role="img">
      {/* glow + orbit */}
      <div className="pointer-events-none absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(176,141,87,.22),transparent)] blur-2xl" />
      <svg className="orbit pointer-events-none absolute -right-16 -top-16 hidden size-[220px] opacity-60 lg:block" viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r="96" fill="none" stroke="#B08D57" strokeOpacity=".35" strokeDasharray="2 7" />
        <circle cx="100" cy="4" r="4" fill="#B08D57" />
      </svg>

      {/* main audit window */}
      <div data-depth="0.35" className="will-change-transform">
        <div className="device enter" style={{ animationDelay: ".35s" }}>
          <div className="device-bar"><i className="hidden sm:block" /><i className="hidden sm:block" /><i className="hidden sm:block" /><span>app.bonatechai.com / compliance</span></div>
          <div className="flex items-center justify-between gap-2 px-3 pt-3 sm:gap-3 sm:px-5 sm:pt-4">
            <div className="min-w-0">
              <b className="block truncate text-[13px] text-navy sm:text-[15px]">Al Nakheel Residential Tower</b>
              <span className="font-mono text-[10px] text-muted sm:text-[11px]">Level 3 · SBC 201 · SBC 801</span>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-goldl bg-gsoft px-2 py-1 text-[10px] font-semibold text-gold2 sm:gap-2 sm:px-3 sm:py-1.5 sm:text-[12px]">
              <span className="live-dot !bg-gold after:!border-gold" /> AI scanning
            </span>
          </div>

          <div className="relative m-2 overflow-hidden rounded-lg border border-line bg-[#fdfcf9] sm:m-4 sm:rounded-xl">
            <div className="blueprint-grid absolute inset-0" />
            <svg viewBox="0 0 560 330" className="relative block w-full" aria-hidden="true">
              <g fill="none" stroke="#0F1B2D" strokeWidth="2.2" strokeLinejoin="round">
                <rect x="20" y="18" width="520" height="294" />
                <path d="M200 18v118M200 176v136M20 136h180M330 18v150h210M330 220v92M200 220h130M420 168v52" />
              </g>
              <g fill="none" stroke="#0F1B2D" strokeOpacity=".35" strokeWidth="1.2">
                <path d="M200 136a40 40 0 0 1 40 40M330 168a30 30 0 0 0 30 -30M420 220a26 26 0 0 1 26 26" />
              </g>
              <rect x="200" y="136" width="130" height="84" fill="#C0392B" fillOpacity=".06" stroke="#C0392B" strokeOpacity=".5" strokeDasharray="5 4" />
              <g fontFamily="Inter, sans-serif" fontSize="11" fill="#646D7E">
                <text x="36" y="40">Majlis · 46 m²</text>
                <text x="216" y="40">Living</text>
                <text x="346" y="40">Bedroom 1</text>
                <text x="36" y="158">Kitchen</text>
                <text x="216" y="242">Corridor C3</text>
                <text x="346" y="242">Bath</text>
                <text x="436" y="190">Stair</text>
              </g>
              <g fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#8A6A3B">
                <path d="M20 326h520" stroke="#B08D57" strokeWidth="1" />
                <text x="262" y="324" textAnchor="middle" fill="#8A6A3B">24.00 m</text>
              </g>
            </svg>
            <div className="scan-beam" />
            <span className="pin fail" style={{ left: "40%", top: "52%", animationDelay: "1.6s" }}><b>1</b></span>
            <span className="pin warn" style={{ left: "70%", top: "24%", animationDelay: "2.3s" }}><b>2</b></span>
            <span className="pin warn" style={{ left: "84%", top: "78%", animationDelay: "3s" }}><b>3</b></span>
            {/* callout */}
            <div className="float-card !absolute !rounded-xl !p-2.5 !shadow-[0_14px_40px_rgba(15,27,45,.16)] max-w-[55%] sm:!p-3 sm:max-w-none" style={{ left: "44%", top: "56%", animationDelay: "2s, 2s" }}>
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-bad sm:gap-2 sm:text-[11px]"><span className="size-1.5 rounded-full bg-bad" />SBC 801 · §1005.3</div>
              <b className="mt-1 block text-[12px] text-navy sm:text-[13px]">Exit door too narrow</b>
              <span className="font-mono text-[10px] text-muted sm:text-[11.5px]">0.90 m → needs 1.12 m</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1.5 px-2 pb-2 sm:gap-3 sm:px-4 sm:pb-4">
            {[["Critical", "3", "text-bad"], ["Warnings", "7", "text-warn"], ["Passed", "1,274", "text-good"]].map(([l, v, c]) => (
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
              <defs><linearGradient id="ringGold" x1="0" x2="1"><stop offset="0" stopColor="#8A6A3B" /><stop offset="1" stopColor="#D9BD86" /></linearGradient></defs>
              <circle cx="31" cy="31" r="26" fill="none" strokeWidth="6" className="ring-track" />
              <circle cx="31" cy="31" r="26" fill="none" strokeWidth="6" className="ring-val" strokeDasharray={C} strokeDashoffset={C - (C * score) / 100} />
            </svg>
            <div>
              <span className="text-[11.5px] font-medium text-muted">Compliance</span>
              <b className="block font-head text-[28px] leading-none text-navy">{score}<span className="text-[14px] text-muted">/100</span></b>
            </div>
          </div>
        </div>
      </div>

      {/* floating: live price */}
      <div data-depth="1.2" className="absolute -right-3 top-[6%] z-[3] hidden sm:block lg:-right-10">
        <div className="float-card !static w-[226px]" style={{ animationDelay: "1.5s, 1.5s" }}>
          <div className="flex items-center gap-2 text-[12px] font-semibold text-text2"><Icon name="tag" size={15} className="text-gold" />Live price match</div>
          <div className="mt-1.5 flex items-end justify-between">
            <div><b className="block font-head text-[20px] leading-none text-good">SAR 2,740<span className="text-[12px] text-muted">/t</span></b><span className="text-[11px] text-muted">Rebar 16 mm · 6 suppliers</span></div>
            <svg width="58" height="28" viewBox="0 0 58 28" aria-hidden="true"><path className="spark-path" d="M2 22 L10 18 L18 20 L26 12 L34 15 L42 8 L50 10 L56 4" fill="none" stroke="#0E8A5F" strokeWidth="2" strokeLinecap="round" /></svg>
          </div>
        </div>
      </div>

      {/* floating: escrow */}
      <div data-depth="1" className="absolute -left-4 top-[57%] z-[3] hidden sm:block lg:-left-8">
        <div className="float-card !static w-[230px]" style={{ animationDelay: "1.9s, 1.9s" }}>
          <div className="flex items-center gap-2 text-[12px] font-semibold text-text2"><Icon name="unlock" size={15} className="text-gold" />Milestone 3 · Facade</div>
          <div className="mt-2 flex items-center justify-between text-[12px]"><span className="text-muted">QR + site check</span><b className="text-good">Verified</b></div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#efe8da]"><div className="bar-fill h-full rounded-full bg-gradient-to-r from-gold2 to-gold" /></div>
          <span className="mt-1.5 block text-[11px] text-muted">SAR 535,000 released to factory</span>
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
