"use client";

import { useState, useEffect } from "react";
import { BonyanLogo } from "../BonyanLogo";
import { Icon } from "../Icons";

const navLinks = [
  { href: "#how", label: "آلية العمل" },
  { href: "#demo", label: "العرض التوضيحي" },
  { href: "#who", label: "لمن المنصة" },
  { href: "#faq", label: "الأسئلة الشائعة" },
];

export default function HeaderAr() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? window.scrollY / h : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled || open ? "glass border-b border-line shadow-[0_6px_30px_rgba(15,27,45,0.06)]" : "border-b border-transparent"}`}>
      <div className="absolute bottom-0 right-0 h-[2px] bg-gradient-to-l from-gold2 via-gold to-[#d9bd86]" style={{ width: `${progress * 100}%` }} aria-hidden="true" />

      <div className="mx-auto flex h-[64px] max-w-[1240px] items-center gap-3 px-4 sm:h-[72px] sm:gap-6 sm:px-5">
        <a href="#top" className="flex items-center gap-2.5 no-underline" aria-label="الصفحة الرئيسية لبنيان الذكي">
          <BonyanLogo size={32} />
          <span className="flex flex-col leading-none">
            <b className="font-ar text-[17px] font-semibold tracking-tight text-navy sm:text-[19px]">بنيان الذكي</b>
            <i className="mt-0.5 text-[11px] font-head not-italic text-gold2 sm:mt-1 sm:text-[12px]">Bonyan AI</i>
          </span>
        </a>

        <nav className="mr-auto hidden items-center gap-1 lg:flex" aria-label="الرئيسية">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="rounded-full px-4 py-2 text-[15px] font-medium text-text2 no-underline transition-colors duration-300 hover:bg-white/70 hover:text-navy">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="mr-auto flex shrink-0 items-center gap-2 lg:mr-2">
          <a href="/" className="btn btn-ghost hidden !min-h-[42px] !px-3.5 !text-[14px] sm:inline-flex" lang="en">
            <Icon name="globe" size={16} />
            <span className="font-head">English</span>
          </a>
          <a href="#waitlist" className="btn btn-navy btn-arrow hidden !min-h-[42px] !px-5 !text-[14.5px] sm:inline-flex">
            انضم لقائمة الانتظار
            <Icon name="arrow" size={16} className="rtl:rotate-180" />
          </a>
          <button
            className="flex size-11 items-center justify-center rounded-xl border border-line2 bg-white/70 text-navy transition-colors hover:border-gold lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <Icon name={open ? "x" : "menu"} size={20} />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`collapsible-panel lg:hidden ${open ? "open" : ""}`}>
        <div>
          <nav className="flex h-[calc(100dvh-64px)] flex-col px-4 pb-8 pt-4 sm:h-[calc(100dvh-72px)] sm:px-5" aria-label="القائمة">
            {navLinks.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-line py-4 font-ar text-[22px] font-medium text-navy no-underline transition-all duration-500 sm:py-5 sm:text-[26px]"
                style={{ opacity: open ? 1 : 0, transform: open ? "none" : "translateY(14px)", transitionDelay: open ? `${0.08 + i * 0.06}s` : "0s" }}
              >
                {l.label}
                <Icon name="arrow" size={20} className="text-gold rtl:rotate-180" />
              </a>
            ))}
            <div className="mt-auto flex flex-col gap-3 pt-6">
              <a href="#waitlist" onClick={() => setOpen(false)} className="btn btn-navy btn-arrow w-full !min-h-[56px]">
                انضم لقائمة الانتظار <Icon name="arrow" size={18} className="rtl:rotate-180" />
              </a>
              <a href="/" className="btn btn-ghost w-full !min-h-[52px]" lang="en">
                <Icon name="globe" size={17} /> <span className="font-head">English</span>
              </a>
              <p className="mt-2 text-center text-[13px] text-muted">وصول مبكر مجاني · المملكة العربية السعودية</p>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
