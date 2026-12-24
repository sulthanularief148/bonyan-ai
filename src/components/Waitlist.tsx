"use client";
import { CircleCheckBig } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { href, SITE, type Locale } from "@/content";
import { PlanDrawing } from "./PlanDrawing";
import { campaign, isEmail, newId, PREFILL, save } from "@/lib/waitlist";

const EMPTY = { name: "", email: "", role: "", company: "", city: "", whatsapp: "", consent: false, website: "" };
type Key = keyof typeof EMPTY;

export function Waitlist({ locale }: { locale: Locale }) {
  const { form: t } = SITE[locale];
  const [phase, setPhase] = useState<1 | 2 | "survey" | "thanks">(1);
  const [v, setV] = useState(EMPTY);
  const [bad, setBad] = useState<Key[]>([]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [slow, setSlow] = useState<string[]>([]);
  const id = useRef("");
  const card = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  // After each step, focus moves to the new heading so keyboard and screen reader users follow along.
  useEffect(() => { if (moved.current) card.current?.querySelector<HTMLElement>("h3")?.focus({ preventScroll: true }); }, [phase]);
  // The email typed in the first screen arrives here, and the visitor carries on with the name.
  useEffect(() => {
    const fill = (e: Event) => { const email = String((e as CustomEvent).detail ?? ""); if (email) setV((old) => ({ ...old, email })); card.current?.querySelector<HTMLElement>('[name="name"]')?.focus({ preventScroll: true }); };
    window.addEventListener(PREFILL, fill);
    return () => window.removeEventListener(PREFILL, fill);
  }, []);
  const go = (next: typeof phase) => { moved.current = true; setMessage(""); setBad([]); setPhase(next); card.current?.scrollIntoView({ block: "nearest" }); };
  const set = (key: Key, value: string | boolean) => { setV((old) => ({ ...old, [key]: value })); setBad((old) => old.filter((k) => k !== key)); };
  const stop = (keys: Key[], text: string) => { setBad(keys); setMessage(text); card.current?.querySelector<HTMLElement>(`[name="${keys[0]}"]`)?.focus(); };

  const first = (e: FormEvent) => {
    e.preventDefault();
    const missing = (["name", "email", "role"] as const).filter((k) => !v[k].trim());
    if (missing.length) return stop(missing, t.required);
    if (!isEmail(v.email)) return stop(["email"], t.badEmail);
    go(2);
  };
  const send = async (payload: Record<string, unknown>, next: typeof phase) => {
    setBusy(true); setMessage("");
    try { await save(payload); go(next); } catch { setMessage(t.failed); } finally { setBusy(false); }
  };
  const second = (e: FormEvent) => {
    e.preventDefault();
    const missing = (["company", "city"] as const).filter((k) => !v[k].trim());
    if (missing.length) return stop(missing, t.required);
    if (!v.consent) return stop(["consent"], t.needConsent);
    if (v.website) return; // Only a robot fills the hidden field.
    id.current ||= newId(); // Kept on retry, so one person is one row.
    void send({ type: "signup", id: id.current, name: v.name.trim(), email: v.email.trim(), role: v.role, company: v.company.trim(), city: v.city, whatsapp: v.whatsapp.trim(), consent: true, lang: locale, ...campaign(), referrer: document.referrer, page: location.pathname }, "survey");
  };
  const survey = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    void send({ type: "survey", id: id.current, email: v.email.trim(), q1: slow, q2: data.get("q2") ?? "", q3: data.get("q3") ?? "", call: data.has("call"), lang: locale }, "thanks");
  };

  const text = (key: "name" | "email" | "company" | "whatsapp", label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}, note?: string) => (
    <label className="block"><span className="mb-1.5 block font-semibold">{label}{note && <span className="ms-2 font-normal text-slate">({note})</span>}</span>
      <input name={key} className="field" value={v[key]} onChange={(e) => set(key, e.target.value)} aria-invalid={bad.includes(key)} aria-describedby={bad.includes(key) ? "form-message" : undefined} {...props} /></label>
  );
  const choice = "flex min-h-12 cursor-pointer items-center gap-3 rounded-control border border-line-strong bg-paper px-3.5 py-2 leading-snug has-checked:border-navy has-checked:bg-gold-pale/60";
  const alert = <p id="form-message" role="alert" className="font-semibold text-flag empty:hidden">{message}</p>;
  const heading = (n: number, title: string): ReactNode => <><p className="text-sm text-slate">{t.step.replace("{n}", String(n))}</p><h3 tabIndex={-1} className="mb-6 text-2xl outline-none">{title}</h3></>;

  return (
    <section id="waitlist" className="overflow-hidden bg-navy py-14 lg:py-32">
      <div className="wrap wrap-wide text-ivory"><h2 className="text-[2.375rem] sm:text-7xl lg:text-[clamp(5rem,8.6vw,8.5rem)] lg:leading-[1.02] rtl:!leading-[1.3]">{t.title}</h2><p className="mt-3 max-w-md text-lg text-mist lg:mt-5 lg:text-xl">{t.text}</p></div>
      <div className="wrap wrap-wide mt-7 grid items-center gap-10 lg:mt-16 lg:grid-cols-[1.15fr_minmax(0,34rem)] lg:gap-16">
        <div className="hidden lg:block"><PlanDrawing /></div>
        <div ref={card} className="scroll-mt-24 rounded-sheet bg-paper p-5 sm:p-9">
          {phase === 1 && (
            <form noValidate onSubmit={first} className="space-y-5">
              <div>{heading(1, t.about)}</div>
              {text("name", t.name, { autoComplete: "name" })}
              {text("email", t.email, { type: "email", autoComplete: "email", dir: "ltr", placeholder: "name@company.sa" })}
              <fieldset><legend className="mb-1.5 font-semibold">{t.role}</legend>
                <div className="grid gap-2 sm:grid-cols-2">{t.roles.map((o) => <label key={o.value} className={`${choice} ${bad.includes("role") ? "!border-flag" : ""}`}><input type="radio" name="role" value={o.value} checked={v.role === o.value} onChange={() => set("role", o.value)} className="size-5 shrink-0 accent-navy" />{o.label}</label>)}</div>
              </fieldset>
              {alert}
              <button type="submit" className="btn btn-navy w-full">{t.next}</button>
            </form>
          )}
          {phase === 2 && (
            <form noValidate onSubmit={second} className="space-y-5">
              <div>{heading(2, t.company)}</div>
              {text("company", t.companyName, { autoComplete: "organization" })}
              <label className="block"><span className="mb-1.5 block font-semibold">{t.city}</span>
                <select name="city" className="field" value={v.city} onChange={(e) => set("city", e.target.value)} aria-invalid={bad.includes("city")}><option value="">{t.choose}</option>{t.cities.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select></label>
              {text("whatsapp", t.whatsapp, { type: "tel", autoComplete: "tel", dir: "ltr", placeholder: "+966 5X XXX XXXX" }, t.optional)}
              <div aria-hidden className="absolute -start-[9999px] size-px overflow-hidden"><input name="website" tabIndex={-1} autoComplete="off" value={v.website} onChange={(e) => set("website", e.target.value)} /></div>
              <label className="flex cursor-pointer items-start gap-3"><input type="checkbox" name="consent" checked={v.consent} onChange={(e) => set("consent", e.target.checked)} aria-invalid={bad.includes("consent")} className="mt-1 size-5 shrink-0 accent-navy" /><span>{t.consent}</span></label>
              <a href={href(locale, "privacy")} target="_blank" className="link inline-block py-1">{t.consentLink}</a>
              {alert}
              <div className="flex gap-3"><button type="button" onClick={() => go(1)} className="btn btn-line">{t.back}</button><button type="submit" disabled={busy} className="btn btn-gold flex-1 disabled:opacity-60">{busy ? t.sending : t.send}</button></div>
            </form>
          )}
          {phase === "survey" && (
            <form onSubmit={survey} className="space-y-8">
              <div role="status" className="flex gap-3 bg-pass-pale p-4 text-pass"><CircleCheckBig className="mt-0.5 shrink-0" aria-hidden /><p><strong className="block">{t.done}</strong>{t.doneText}</p></div>
              <div><h3 tabIndex={-1} className="text-2xl outline-none">{t.survey}</h3><p className="mt-1 text-slate">{t.surveyText}</p></div>
              <fieldset><legend className="mb-2 font-semibold">{t.q1}</legend><div className="grid gap-2">{t.slow.map((o) => <label key={o.value} className={choice}><input type="checkbox" checked={slow.includes(o.value)} disabled={slow.length === 2 && !slow.includes(o.value)} onChange={(e) => setSlow(e.target.checked ? [...slow, o.value] : slow.filter((x) => x !== o.value))} className="size-5 shrink-0 accent-navy" />{o.label}</label>)}</div></fieldset>
              <fieldset><legend className="mb-2 font-semibold">{t.q2}</legend><div className="grid grid-cols-5 gap-2">{[1, 2, 3, 4, 5].map((n) => <label key={n} className="grid h-12 cursor-pointer place-items-center rounded-control border border-line-strong font-semibold has-checked:border-navy has-checked:bg-navy has-checked:text-ivory has-focus-visible:outline-2 has-focus-visible:outline-gold-deep"><input type="radio" name="q2" value={n} className="sr-only" />{n}</label>)}</div><div className="mt-1.5 flex justify-between text-sm text-slate"><span>{t.q2low}</span><span>{t.q2high}</span></div></fieldset>
              <fieldset><legend className="mb-2 font-semibold">{t.q3}</legend><div className="grid gap-2 sm:grid-cols-2">{t.escrow.map((o) => <label key={o.value} className={choice}><input type="radio" name="q3" value={o.value} className="size-5 shrink-0 accent-navy" />{o.label}</label>)}</div></fieldset>
              <label className="flex cursor-pointer items-start gap-3"><input type="checkbox" name="call" className="mt-1 size-5 shrink-0 accent-navy" />{t.call}</label>
              {alert}
              <div className="flex gap-3"><button type="submit" disabled={busy} className="btn btn-navy flex-1 disabled:opacity-60">{busy ? t.sending : t.sendAnswers}</button><button type="button" onClick={() => go("thanks")} className="btn btn-line">{t.skipSurvey}</button></div>
            </form>
          )}
          {phase === "thanks" && <div role="status" className="py-14 text-center"><CircleCheckBig size={48} strokeWidth={1.4} className="mx-auto text-pass" aria-hidden /><h3 tabIndex={-1} className="mt-5 text-3xl outline-none">{t.thanks}</h3><p className="mx-auto mt-2 max-w-sm text-slate">{slow.length ? t.thanksText : t.doneText}</p></div>}
        </div>
      </div>
    </section>
  );
}
