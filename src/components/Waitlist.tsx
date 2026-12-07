"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatedSection } from "./AnimatedSection";
import { WAITLIST_URL } from "@/lib/brand";
import { Icon } from "./Icons";

const SHEET_URL = WAITLIST_URL;

type Phase = "form" | "survey" | "thanks";

const ROLES = ["Engineering office", "Contractor or fit-out", "Factory or manufacturer", "Developer or owner", "Other"];
const CITIES = ["Riyadh", "Jeddah", "Dammam and Khobar", "Makkah", "Madinah", "Other"];
const Q1 = ["Rework from code (SBC) comments", "BOQ and pricing accuracy", "Late or disputed payments", "Coordination with factories and suppliers"];
const Q3 = ["Yes, on all projects", "Yes, on some projects", "Not sure yet", "No"];

function uid() {
  return typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
}

function getUtm() {
  const params = new URLSearchParams(typeof window !== "undefined" ? window.location.search : "");
  const keys = ["utm_source", "utm_medium", "utm_campaign"] as const;
  const result: Record<string, string> = {};
  keys.forEach((k) => {
    let v = params.get(k) || "";
    try {
      if (v) sessionStorage.setItem(k, v);
      else v = sessionStorage.getItem(k) || "";
    } catch {}
    result[k] = v;
  });
  return result;
}

async function send(payload: Record<string, unknown>) {
  if (!SHEET_URL || SHEET_URL.startsWith("PASTE_")) throw new Error("setup");
  await fetch(SHEET_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload),
  });
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function Tick() {
  return <span className="tick"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg></span>;
}

export default function Waitlist() {
  const [phase, setPhase] = useState<Phase>("form");
  const [step, setStep] = useState<1 | 2>(1);
  const [msg, setMsg] = useState("");
  const [sending, setSending] = useState(false);
  const [bad, setBad] = useState<Record<string, boolean>>({});
  const [v, setV] = useState({ name: "", email: "", role: "", company: "", city: "", whatsapp: "", consent: false, website: "" });
  const [q1, setQ1] = useState<string[]>([]);
  const meRef = useRef({ id: "", email: "" });
  const nameRef = useRef<HTMLInputElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const val = e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value;
    setV((p) => ({ ...p, [k]: val }));
    setBad((b) => ({ ...b, [k]: false }));
    setMsg("");
  };

  // email typed in the hero arrives here
  useEffect(() => {
    const onPrefill = (e: Event) => {
      const email = (e as CustomEvent<{ email: string }>).detail?.email || "";
      setV((p) => ({ ...p, email }));
      setPhase("form");
      setStep(1);
      setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 700);
    };
    window.addEventListener("bonatech:prefill", onPrefill);
    return () => window.removeEventListener("bonatech:prefill", onPrefill);
  }, []);

  function goStep2(e: FormEvent) {
    e.preventDefault();
    const b: Record<string, boolean> = {};
    if (!v.name.trim()) b.name = true;
    if (!EMAIL_RE.test(v.email.trim())) b.email = true;
    if (!v.role) b.role = true;
    setBad(b);
    if (Object.keys(b).length) {
      setMsg(b.email && v.email ? "Please enter a valid email." : "Please fill in the required fields.");
      return;
    }
    setMsg("");
    setStep(2);
  }

  async function handleSignup(e: FormEvent) {
    e.preventDefault();
    const b: Record<string, boolean> = {};
    if (!v.company.trim()) b.company = true;
    if (!v.city) b.city = true;
    setBad(b);
    if (Object.keys(b).length) { setMsg("Please fill in the required fields."); return; }
    if (!v.consent) { setMsg("Please tick the consent box so we can contact you."); return; }
    if (v.website) return; // spam trap

    const id = uid();
    meRef.current = { id, email: v.email.trim() };
    setSending(true);
    try {
      await send({
        type: "signup",
        id,
        name: v.name.trim(),
        email: v.email.trim(),
        company: v.company.trim(),
        role: v.role,
        city: v.city,
        whatsapp: v.whatsapp.trim(),
        consent: true,
        lang: "en",
        ...getUtm(),
        referrer: document.referrer || "",
        page: location.pathname,
      });
      setPhase("survey");
      cardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (err) {
      setMsg(err instanceof Error && err.message === "setup" ? "The form is not connected to the Google Sheet yet (see SETUP.md)." : "Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  }

  async function handleSurvey(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const q2 = form.querySelector<HTMLInputElement>('input[name="q2"]:checked')?.value || "";
    const q3 = form.querySelector<HTMLInputElement>('input[name="q3"]:checked')?.value || "";
    const call = (form.elements.namedItem("call") as HTMLInputElement)?.checked;
    setSending(true);
    try {
      await send({ type: "survey", id: meRef.current.id, email: meRef.current.email, q1, q2, q3, call, lang: "en" });
      setPhase("thanks");
    } catch {
      setMsg("Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  }

  const perks = [
    ["spark", "First access before public launch"],
    ["check", "Free to join, no payment needed"],
    ["users", "Shape the product with a short survey"],
    ["shield", "Your details stay private, unsubscribe anytime"],
  ];

  return (
    <section className="relative overflow-hidden py-14 sm:py-20 lg:py-28" id="waitlist">
      <div className="pointer-events-none absolute inset-0 -z-0" aria-hidden="true">
        <div className="absolute inset-x-0 top-0 h-full bg-[linear-gradient(180deg,transparent,rgba(233,220,195,.35)_30%,rgba(233,220,195,.35)_70%,transparent)]" />
        <div className="blueprint-grid absolute inset-0 opacity-60" />
      </div>

      <div className="relative mx-auto grid max-w-[1240px] 2xl:max-w-[1360px] items-start gap-12 px-5 md:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        {/* left: value */}
        <AnimatedSection variant="slideRight" className="lg:sticky lg:top-28">
          <span className="pill mb-6"><span className="live-dot" />Limited early access</span>
          <h2 className="h-display text-[clamp(28px,5.5vw,58px)] leading-[1.06]">Get early access to <span className="gold-text italic">Bonatech AI</span></h2>
          <p className="mt-4 max-w-[460px] text-[15.5px] leading-relaxed text-text2 sm:mt-5 sm:text-[17.5px]">Join the waitlist for free. No payment required. We&apos;ll contact you before launch with exclusive access.</p>
          <ul className="mt-6 grid gap-3 sm:mt-8 sm:gap-3.5">
            {perks.map(([i, t]) => (
              <li key={t} className="flex items-center gap-3 text-[14.5px] text-navy sm:gap-3.5 sm:text-[16px]">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-goldl bg-white text-gold2 shadow-[0_4px_12px_rgba(197,154,62,.12)]"><Icon name={i} size={17} /></span>
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-10 hidden items-center gap-4 rounded-2xl border border-line bg-white/70 p-4 backdrop-blur lg:flex">
            <span className="font-head text-[34px] font-semibold leading-none text-navy">2<span className="text-gold">min</span></span>
            <p className="text-[14px] leading-snug text-text2">to join. Two short steps, then an optional 60-second survey.</p>
          </div>
        </AnimatedSection>

        {/* right: form card */}
        <AnimatedSection variant="scaleIn">
          <div ref={cardRef} className="card scroll-mt-28 overflow-hidden !rounded-[28px] shadow-[0_2px_6px_rgba(20,33,61,.05),0_40px_100px_rgba(20,33,61,.12)]">
            <div className="h-1 bg-gradient-to-r from-gold2 via-gold to-[#e2c27e]" />

            {phase === "form" && (
              <div className="p-5 sm:p-8 lg:p-10">
                {/* stepper */}
                <div className="mb-6 flex items-center gap-2 sm:mb-8 sm:gap-3" aria-label={`Step ${step} of 2`}>
                  {[1, 2].map((n) => (
                    <div key={n} className="flex flex-1 items-center gap-2 sm:gap-3">
                      <span className={`grid size-7 shrink-0 place-items-center rounded-full text-[12px] font-bold transition-all duration-500 sm:size-8 sm:text-[13px] ${step >= n ? "bg-navy text-white" : "border border-line2 bg-white text-muted"}`}>
                        {step > n ? <Icon name="check" size={13} stroke={3} /> : n}
                      </span>
                      <span className={`text-[13px] font-semibold sm:text-[14px] ${step >= n ? "text-navy" : "text-muted"}`}>{n === 1 ? "About you" : "Your company"}</span>
                      {n === 1 && <span className="h-px flex-1 bg-line2"><span className="block h-px bg-gold transition-all duration-700" style={{ width: step > 1 ? "100%" : "0%" }} /></span>}
                    </div>
                  ))}
                </div>

                {step === 1 && (
                  <form key="s1" className="phase-enter grid gap-5" onSubmit={goStep2} noValidate>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <label className="field">
                        <span>Full name <span className="text-gold">*</span></span>
                        <input ref={nameRef} name="name" autoComplete="name" value={v.name} onChange={set("name")} aria-invalid={!!bad.name} className="input" placeholder="Your full name" />
                      </label>
                      <label className="field">
                        <span>Work email <span className="text-gold">*</span></span>
                        <input name="email" type="email" inputMode="email" autoComplete="email" dir="ltr" value={v.email} onChange={set("email")} aria-invalid={!!bad.email} className="input" placeholder="name@company.sa" />
                      </label>
                    </div>
                    <fieldset className="m-0 border-0 p-0">
                      <legend className="mb-2.5 text-[14px] font-semibold text-navy">Your role <span className="text-gold">*</span></legend>
                      <div className={`flex flex-wrap gap-2.5 rounded-2xl ${bad.role ? "outline outline-2 outline-offset-4 outline-bad/40" : ""}`}>
                        {ROLES.map((r) => (
                          <label key={r} className="chip">
                            <input type="radio" name="role" value={r} checked={v.role === r} onChange={set("role")} />
                            <Tick />{r}
                          </label>
                        ))}
                      </div>
                    </fieldset>
                    {msg && <p className="text-[14px] font-medium text-bad" role="alert">{msg}</p>}
                    <button type="submit" className="btn btn-navy btn-arrow mt-1 w-full !min-h-[58px] !text-[16.5px]">
                      Continue <Icon name="arrow" size={18} />
                    </button>
                  </form>
                )}

                {step === 2 && (
                  <form key="s2" className="phase-enter grid gap-5" onSubmit={handleSignup} noValidate>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <label className="field">
                        <span>Company <span className="text-gold">*</span></span>
                        <input name="company" autoComplete="organization" value={v.company} onChange={set("company")} aria-invalid={!!bad.company} className="input" placeholder="Company name" />
                      </label>
                      <label className="field">
                        <span>City <span className="text-gold">*</span></span>
                        <select name="city" value={v.city} onChange={set("city")} aria-invalid={!!bad.city} className="input">
                          <option value="">Choose…</option>
                          {CITIES.map((c) => <option key={c}>{c}</option>)}
                        </select>
                      </label>
                    </div>
                    <label className="field">
                      <span>WhatsApp <span className="font-normal text-muted">(optional)</span></span>
                      <input name="whatsapp" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" value={v.whatsapp} onChange={set("whatsapp")} placeholder="+966 5X XXX XXXX" className="input" />
                    </label>
                    <label className="absolute -left-[9999px] size-px overflow-hidden" aria-hidden="true">
                      Website
                      <input name="website" tabIndex={-1} autoComplete="off" value={v.website} onChange={set("website")} />
                    </label>
                    <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-line bg-raised p-4 text-[14px] leading-relaxed text-text2">
                      <input type="checkbox" name="consent" checked={v.consent} onChange={set("consent")} className="mt-0.5 size-5 shrink-0 accent-[#c59a3e]" />
                      I agree that Bonatech AI may contact me about early access by email or WhatsApp. I can unsubscribe at any time.
                    </label>
                    {msg && <p className="text-[14px] font-medium text-bad" role="alert">{msg}</p>}
                    <div className="mt-1 flex gap-3">
                      <button type="button" onClick={() => { setStep(1); setMsg(""); }} className="btn btn-ghost !min-h-[58px] !px-5" aria-label="Back to step 1">
                        <Icon name="arrow" size={18} className="rotate-180" />
                      </button>
                      <button type="submit" disabled={sending} className="btn btn-gold btn-arrow flex-1 !min-h-[58px] !text-[16.5px] disabled:cursor-wait disabled:opacity-70">
                        {sending ? (<><span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />Sending…</>) : (<>Join the waitlist <Icon name="arrow" size={18} /></>)}
                      </button>
                    </div>
                  </form>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12.5px] text-muted">
                  {[["lock", "Secure"], ["check", "Free forever"], ["mail", "No spam"]].map(([i, t]) => (
                    <span key={t} className="flex items-center gap-1.5"><Icon name={i} size={14} className="text-gold" />{t}</span>
                  ))}
                </div>
              </div>
            )}

            {phase === "survey" && (
              <div className="phase-enter p-5 sm:p-8 lg:p-10">
                <div className="mb-6 flex items-center gap-3 rounded-2xl border border-[#cfe9dc] bg-[#eef8f3] p-4 text-good">
                  <span className="grid size-9 place-items-center rounded-full bg-good text-white"><Icon name="check" size={16} stroke={3} /></span>
                  <b className="text-[16px]">You&apos;re on the list!</b>
                </div>
                <h3 className="h-display text-[26px]">Help us build it right</h3>
                <p className="mb-7 mt-1 text-[14px] text-muted">3 quick questions · about 60 seconds</p>

                <form onSubmit={handleSurvey} className="grid gap-7">
                  <fieldset className="m-0 border-0 p-0">
                    <legend className="mb-3 text-[14px] font-semibold leading-relaxed text-navy sm:text-[15.5px]">1. What slows your projects down the most? <span className="text-[12px] font-normal text-muted sm:text-[13px]">(up to 2)</span></legend>
                    <div className="grid gap-2.5">
                      {Q1.map((o) => (
                        <label key={o} className={`chip !justify-start ${q1.length >= 2 && !q1.includes(o) ? "pointer-events-none opacity-45" : ""}`}>
                          <input type="checkbox" name="q1" value={o} checked={q1.includes(o)} onChange={(e) => setQ1((p) => (e.target.checked ? [...p, o].slice(0, 2) : p.filter((x) => x !== o)))} />
                          <Tick />{o}
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <fieldset className="m-0 border-0 p-0">
                    <legend className="mb-3 text-[14px] font-semibold leading-relaxed text-navy sm:text-[15.5px]">2. How likely would you use an AI that checks drawings against SBC and prepares a market-priced BOQ?</legend>
                    <div className="grid grid-cols-5 gap-1.5 sm:gap-2.5">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <label key={n} className="cursor-pointer">
                          <input type="radio" name="q2" value={n} className="peer sr-only" />
                          <span className="flex h-11 items-center justify-center rounded-lg border-[1.5px] border-line2 bg-white font-head text-[16px] font-semibold text-text2 transition-all duration-300 hover:border-gold peer-checked:border-navy peer-checked:bg-navy peer-checked:text-white peer-checked:shadow-[0_6px_18px_rgba(20,33,61,.25)] peer-focus-visible:outline-2 peer-focus-visible:outline-blue sm:h-12 sm:rounded-xl sm:text-[18px]">{n}</span>
                        </label>
                      ))}
                    </div>
                    <div className="mt-2 flex justify-between text-[12px] text-muted"><span>Not likely</span><span>Very likely</span></div>
                  </fieldset>

                  <fieldset className="m-0 border-0 p-0">
                    <legend className="mb-3 text-[14px] font-semibold leading-relaxed text-navy sm:text-[15.5px]">3. Would you work with payments held in escrow and released after QR and site quality checks?</legend>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {Q3.map((o) => (
                        <label key={o} className="chip !justify-start">
                          <input type="radio" name="q3" value={o} />
                          <Tick />{o}
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <label className="flex cursor-pointer items-start gap-3 text-[14.5px] text-text2">
                    <input type="checkbox" name="call" className="mt-0.5 size-5 shrink-0 accent-[#c59a3e]" />
                    I&apos;m open to a 15-minute call to share feedback.
                  </label>

                  {msg && <p className="text-[14px] font-medium text-bad" role="alert">{msg}</p>}

                  <div className="flex gap-3">
                    <button type="submit" disabled={sending} className="btn btn-navy flex-1 !min-h-[56px] disabled:cursor-wait disabled:opacity-70">{sending ? "Sending…" : "Send answers"}</button>
                    <button type="button" onClick={() => setPhase("thanks")} className="btn btn-ghost !min-h-[56px] !px-6">Skip</button>
                  </div>
                </form>
              </div>
            )}

            {phase === "thanks" && (
              <div className="phase-enter flex flex-col items-center px-7 py-20 text-center">
                <div className="success-burst relative mb-7 grid size-24 place-items-center">
                  {Array.from({ length: 14 }).map((_, i) => {
                    const a = (i / 14) * Math.PI * 2;
                    return <span key={i} style={{ background: i % 3 ? "#c59a3e" : "#14213d", ["--x" as string]: `${Math.cos(a) * 90}px`, ["--y" as string]: `${Math.sin(a) * 90}px`, ["--r" as string]: `${i * 40}deg`, animationDelay: `${0.1 + (i % 4) * 0.03}s` }} />;
                  })}
                  <span className="grid size-24 place-items-center rounded-full bg-gradient-to-b from-[#d4aa4f] to-[#87651c] shadow-[0_16px_40px_rgba(135,101,28,.4)]">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path className="draw-check" d="M5 12l5 5 9-10" /></svg>
                  </span>
                </div>
                <h3 className="h-display text-[32px]">You&apos;re in!</h3>
                <p className="mt-3 max-w-sm text-[17px] leading-relaxed text-text2">Thank you for joining. Your answers go straight to the Bonatech AI team. We&apos;ll be in touch before launch.</p>
              </div>
            )}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
