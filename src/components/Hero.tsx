"use client";

import { useState, type FormEvent } from "react";
import HeroVisual from "./HeroVisual";
import { Icon } from "./Icons";

function Words({ text, start, className = "" }: { text: string; start: number; className?: string }) {
  return (
    <span className={`block ${className}`}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="rise">
          <span style={{ animationDelay: `${start + i * 0.07}s` }}>{w}&nbsp;</span>
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");

  function quickJoin(e: FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setErr("Please enter a valid work email.");
      return;
    }
    setErr("");
    window.dispatchEvent(new CustomEvent("bonatech:prefill", { detail: { email: email.trim() } }));
    document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section id="top" className="relative overflow-hidden pt-[88px] pb-14 sm:pt-[124px] sm:pb-20 lg:pb-28">
      <div className="blueprint-grid pointer-events-none absolute inset-x-0 top-0 h-[760px] opacity-70" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-[1240px] 2xl:max-w-[1360px] items-center gap-14 px-5 md:px-8 lg:grid-cols-[1fr_1.08fr] lg:gap-12">
        <div className="flex flex-col items-start gap-7">
          <a href="#waitlist" className="pill enter flex-wrap no-underline" style={{ animationDelay: ".05s" }}>
            <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-navy px-2.5 py-1 text-[11.5px] font-semibold text-[#FAF8F3]"><span className="live-dot !size-1.5" />Coming soon</span>
            <span className="text-[12px] sm:text-[13.5px]">Free early access in Saudi Arabia</span>
            <Icon name="arrow" size={14} className="hidden text-gold sm:block" />
          </a>

          <h1 className="h-display text-[clamp(34px,6.5vw,74px)] leading-[1.03]">
            <Words text="Build to code." start={0.15} />
            <Words text="Price to market." start={0.4} />
            <span className="block">
              {"Pay on proof.".split(" ").map((w, i) => (
                <span key={i} className="rise"><span className="gold-text italic" style={{ animationDelay: `${0.65 + i * 0.07}s` }}>{w}&nbsp;</span></span>
              ))}
            </span>
          </h1>

          <p className="enter max-w-[560px] text-[15.5px] leading-relaxed text-text2 sm:text-[18px] lg:text-[19px]" style={{ animationDelay: ".85s" }}>
            Bonatech AI checks your drawings against the Saudi Building Code, prices the BOQ against the Saudi market, and releases payments only when the work is verified on site.
          </p>

          {/* quick email capture */}
          <form onSubmit={quickJoin} noValidate className="enter w-full max-w-[540px]" style={{ animationDelay: "1s" }}>
            <div className="flex flex-col gap-2.5 rounded-[20px] border border-line2 bg-white/85 p-2 shadow-[0_10px_40px_rgba(20,33,61,.08)] backdrop-blur sm:flex-row sm:items-center">
              <label htmlFor="hero-email" className="sr-only">Work email</label>
              <div className="flex flex-1 items-center gap-2.5 px-3">
                <Icon name="mail" size={18} className="shrink-0 text-gold" />
                <input
                  id="hero-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="Your work email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setErr(""); }}
                  aria-invalid={!!err}
                  aria-describedby={err ? "hero-email-err" : undefined}
                  className="h-12 w-full bg-transparent text-[16px] text-navy outline-none placeholder:text-[#9aa1ae]"
                />
              </div>
              <button type="submit" className="btn btn-navy btn-arrow !min-h-[48px] w-full !text-[14px] sm:w-auto sm:!min-h-[52px] sm:!text-[15.5px]">
                Join the waitlist <Icon name="arrow" size={17} />
              </button>
            </div>
            {err && <p id="hero-email-err" className="mt-2 pl-3 text-[14px] font-medium text-bad">{err}</p>}
          </form>

          <div className="enter flex flex-wrap items-center gap-x-6 gap-y-3 text-[14px] text-text2" style={{ animationDelay: "1.15s" }}>
            {[["shield", "Secure & private"], ["check", "Free to join"], ["mail", "No spam ever"]].map(([i, l]) => (
              <span key={l} className="flex items-center gap-2"><span className="grid size-6 place-items-center rounded-full bg-gsoft text-gold2"><Icon name={i} size={13} stroke={2.4} /></span>{l}</span>
            ))}
            <a href="#demo" className="flex items-center gap-2 font-semibold text-navy no-underline hover:text-gold2">
              <span className="grid size-8 place-items-center rounded-full border border-line2 bg-white"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" /></svg></span>
              Watch the demo
            </a>
          </div>
        </div>

        <div className="relative lg:pl-6">
          <HeroVisual />
          <p className="mt-8 text-center font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted/70 sm:mt-16 lg:mt-24">Prototype screens · sample data</p>
        </div>
      </div>
    </section>
  );
}
