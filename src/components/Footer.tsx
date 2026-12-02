"use client";

import { useState } from "react";
import { BonyanLogo } from "./BonyanLogo";
import { AnimatedSection } from "./AnimatedSection";
import { Icon } from "./Icons";

const productLinks = [
  { label: "AI Blueprint Audit", href: "#how" },
  { label: "Live Pricing", href: "#how" },
  { label: "Smart Escrow", href: "#how" },
  { label: "Design to Factory", href: "#how" },
];
const companyLinks = [
  { label: "How it works", href: "#how" },
  { label: "Who it's for", href: "#who" },
  { label: "FAQ", href: "#faq" },
  { label: "Join the waitlist", href: "#waitlist" },
];

export default function Footer() {
  const [showPrivacy, setShowPrivacy] = useState(false);

  return (
    <footer className="relative">
      {/* CTA band */}
      <div className="mx-auto max-w-[1240px] px-5 pb-16">
        <AnimatedSection variant="scaleIn">
          <div className="relative overflow-hidden rounded-[20px] bg-navy px-5 py-12 text-center sm:rounded-[32px] sm:px-12 sm:py-20">
            <div className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(201,165,108,.18)_1px,transparent_1px),linear-gradient(90deg,rgba(201,165,108,.18)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_70%)]" aria-hidden="true" />
            <div className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(201,165,108,.45),transparent)] blur-2xl" aria-hidden="true" />
            <div className="relative flex flex-col items-center gap-6">
              <p className="kicker !text-[#d9bd86]">Pre-launch · Saudi Arabia</p>
              <h2 className="font-head max-w-[640px] text-[clamp(26px,5.5vw,54px)] font-semibold leading-[1.08] tracking-tight text-[#FAF8F3]">Ready to build <span className="italic text-[#d9bd86]">smarter?</span></h2>
              <p className="max-w-[520px] text-[15px] leading-relaxed text-[#c9cfda] sm:text-[17px]">Join the waitlist for free early access. Be among the first engineering offices and contractors to use Bonyan AI.</p>
              <a href="#waitlist" className="btn btn-gold btn-arrow !min-h-[58px] !px-8 !text-[16.5px]">Join the waitlist <Icon name="arrow" size={18} /></a>
            </div>
          </div>
        </AnimatedSection>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto grid max-w-[1240px] gap-8 px-5 py-10 sm:grid-cols-2 sm:gap-10 sm:py-14 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#top" className="mb-5 flex items-center gap-2.5 no-underline">
              <BonyanLogo size={32} />
              <span className="flex flex-col leading-none">
                <b className="font-head text-[19px] font-semibold text-navy">Bonyan AI</b>
                <i className="font-ar mt-1 text-[12px] not-italic text-gold2">بنيان الذكي</i>
              </span>
            </a>
            <p className="mb-5 max-w-[300px] text-[14.5px] leading-relaxed text-text2">From the first drawing to the last payment. AI-powered construction compliance and pricing for Saudi Arabia.</p>
            <div className="flex items-center gap-3 text-[14px] text-text2">
              <span className="inline-flex items-center gap-2"><span className="live-dot" />Pre-launch</span>
              <span className="text-line2">·</span>
              <span>Saudi Arabia</span>
            </div>
          </div>

          <div>
            <h4 className="mb-5 text-[12px] font-semibold uppercase tracking-[0.16em] text-muted">Platform</h4>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              {productLinks.map((l) => <li key={l.label}><a href={l.href} className="text-[15px] text-text2 no-underline transition-colors hover:text-gold2">{l.label}</a></li>)}
            </ul>
          </div>
          <div>
            <h4 className="mb-5 text-[12px] font-semibold uppercase tracking-[0.16em] text-muted">Company</h4>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              {companyLinks.map((l) => <li key={l.label}><a href={l.href} className="text-[15px] text-text2 no-underline transition-colors hover:text-gold2">{l.label}</a></li>)}
            </ul>
          </div>
          <div>
            <h4 className="mb-5 text-[12px] font-semibold uppercase tracking-[0.16em] text-muted">Legal</h4>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              <li><button onClick={() => setShowPrivacy(!showPrivacy)} aria-expanded={showPrivacy} className="cursor-pointer border-0 bg-transparent p-0 text-[15px] text-text2 transition-colors hover:text-gold2">Privacy Policy</button></li>
              <li><span className="text-[15px] text-text2">Terms of Service</span></li>
            </ul>
            <div className={`collapsible-panel mt-4 ${showPrivacy ? "open" : ""}`}>
              <div>
                <div className="rounded-xl border border-line bg-white p-4">
                  <p className="m-0 text-[13px] leading-relaxed text-text2">Details you submit are used only by Bonyan AI to contact you about early access and to improve the product. To unsubscribe or delete your details, reply to any message from us or write to us through this page.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-line pb-24 md:pb-0">
        <div className="mx-auto flex max-w-[1240px] flex-col items-center justify-between gap-3 px-5 py-6 sm:flex-row">
          <p className="m-0 text-center text-[13px] text-muted sm:text-left">&copy; 2026 Bonyan AI · Saudi Arabia · Pre-launch: not yet commercially available.</p>
          <div className="flex items-center gap-4">
            <a href="/ar" lang="ar" className="inline-flex items-center gap-2 text-[13px] font-semibold text-muted no-underline transition-colors hover:text-gold2"><Icon name="globe" size={14} /><span className="font-ar">العربية</span></a>
            <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="grid size-10 cursor-pointer place-items-center rounded-xl border border-line2 bg-white text-muted transition-all hover:border-gold hover:text-gold2" aria-label="Back to top">
              <Icon name="up" size={16} stroke={2.4} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
