"use client";
import { ArrowLeft, Building2, CircleCheckBig, DraftingCompass, Ellipsis, Factory, HardHat, type LucideIcon } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { href, SITE, type Locale } from "@/content";
import { beat, part, useMotion, useScrub } from "@/lib/scroll";
import { campaign, isEmail, newId, PREFILL, save } from "@/lib/waitlist";
import { mirror, Still, useFilm } from "./Film";

const EMPTY = { name: "", email: "", role: "", company: "", city: "", whatsapp: "", consent: false, website: "" };
type Key = keyof typeof EMPTY;
const ICONS: LucideIcon[] = [DraftingCompass, HardHat, Factory, Building2, Ellipsis];
const WHEN: [number, number, number, number][] = [[0, 0.03, 0.24, 0.3], [0.34, 0.4, 0.58, 0.64], [0.68, 0.74, 0.88, 0.95]];
/** Without scripts only the still picture, the words and the form are shown. */
const NO_SCRIPT = "#join .run{display:none!important}#join .hold{position:absolute!important;inset:0!important;height:auto!important}#join .after{margin-top:0!important}#join .beat{display:none!important}";

/** The end of the page: the drawing is built into the finished tower, and the form opens in front of it. */
export function Waitlist({ locale }: { locale: Locale }) {
  const { form: t, rising } = SITE[locale];
  const run = useRef<HTMLDivElement>(null);
  const words = useRef<(HTMLElement | null)[]>([]);
  const on = useMotion();
  const { canvas, show, ready } = useFilm(on);
  useScrub(run, on, (p) => { show(part(p, 0.04, 0.94)); WHEN.forEach((w, i) => beat(words.current[i] ?? null, p, ...w)); });

  return (
    <section id="join" className="night relative">
      <noscript><style>{NO_SCRIPT}</style></noscript>
      <div aria-hidden className="hold sticky top-0 h-[100lvh] overflow-hidden">
        <div className="grain absolute inset-0">
          <div className={`absolute inset-0 ${mirror(locale)}`}><Still /><canvas ref={canvas} style={{ opacity: 0 }} className={`absolute inset-0 size-full ${ready && on ? "" : "invisible"}`} /></div>
          <div className="scrim absolute inset-0" />
        </div>
        {rising.lines.map((line, i) => (
          <div key={line} ref={(el) => { words.current[i] = el; }} className="beat absolute inset-x-0 top-0 hidden h-[100svh] pin:block"><div className="wrap flex h-full flex-col justify-end pb-28 lg:justify-center lg:pb-0 lg:pt-16"><p className="huge max-w-[11ch] font-display font-medium tracking-[-0.022em] rtl:max-w-[13ch] rtl:tracking-normal">{line}</p></div></div>
        ))}
      </div>
      <div className="after relative -mt-[100lvh]">
        <p className="sr-only">{rising.lines.join(" ")}</p>
        <div ref={run} aria-hidden className="run hidden pin:block pin:h-[260svh] lg:pin:h-[400svh]" />
        <div id="waitlist" className="wrap scroll-mt-20 bg-gradient-to-b from-transparent via-[#080d17]/88 via-[9rem] to-[#080d17]/88 pb-24 pt-24 lg:flex lg:bg-none lg:min-h-[100svh] lg:scroll-mt-0 lg:flex-col lg:justify-center lg:py-28">
          <div className="lg:max-w-[36rem]">
            <h2 className="big">{t.title}</h2>
            <p className="mt-3 max-w-md text-soft lg:text-lg">{t.text}</p>
            <Form locale={locale} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Form({ locale }: { locale: Locale }) {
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
    <label className="block"><span className="mb-1.5 block font-semibold">{label}{note && <span className="ms-2 font-normal text-soft">({note})</span>}</span>
      <input name={key} className="field" value={v[key]} onChange={(e) => set(key, e.target.value)} aria-invalid={bad.includes(key)} aria-describedby={bad.includes(key) ? "form-message" : undefined} {...props} /></label>
  );
  const option = "relative flex min-h-13 cursor-pointer items-center gap-3 rounded-control border border-edge-strong bg-field px-4 py-2.5 leading-snug transition-colors hover:border-accent has-checked:border-accent has-checked:bg-accent-wash has-checked:font-semibold has-disabled:cursor-not-allowed has-disabled:opacity-55 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent-ink";
  const pills = (name: "role" | "city", legend: string, options: { value: string; label: string }[], icons?: LucideIcon[]) => (
    <fieldset aria-describedby={bad.includes(name) ? "form-message" : undefined}><legend className="mb-1.5 font-semibold">{legend}</legend>
      <div className={icons ? "grid gap-2 sm:grid-cols-2" : "flex flex-wrap gap-2"}>{options.map((o, i) => { const Icon = icons?.[i]; return <label key={o.value} className={`${option} ${icons ? "" : "!min-h-11 !rounded-full"} ${bad.includes(name) ? "!border-bad" : ""}`}><input type="radio" name={name} value={o.value} checked={v[name] === o.value} onChange={() => set(name, o.value)} className="sr-only" />{Icon && <Icon size={21} strokeWidth={1.75} aria-hidden className="shrink-0 text-accent-ink" />}{o.label}</label>; })}</div>
    </fieldset>
  );
  const tick = (name: string, body: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => <label className="flex cursor-pointer items-start gap-3"><input type="checkbox" name={name} className="mt-0.5 size-6 shrink-0 accent-[#8a6a34] dark:accent-[#d3ae73]" {...props} /><span>{body}</span></label>;
  const alert = <p id="form-message" role="alert" className="font-semibold text-bad empty:hidden">{message}</p>;
  const heading = (n: 1 | 2, title: string): ReactNode => (
    <div className="flex items-center justify-between gap-4">
      <h3 tabIndex={-1} className="text-2xl outline-none">{title}</h3>
      <div className="text-end"><p className="text-sm text-soft">{t.step.replace("{n}", String(n))}</p><div aria-hidden className="mt-1.5 flex gap-1.5"><span className="h-1.5 w-10 rounded-full bg-accent" /><span className={`h-1.5 w-10 rounded-full ${n === 2 ? "bg-accent" : "bg-edge"}`} /></div></div>
    </div>
  );

  return (
    <div ref={card} className="mt-7 scroll-mt-24 rounded-[1.75rem] border border-edge bg-panel p-5 shadow-[0_30px_80px_rgb(0_0_0/0.45)] lg:bg-panel/95 lg:backdrop-blur-xl sm:p-8">
      {phase === 1 && (
        <form noValidate onSubmit={first} className="grid gap-5">
          {heading(1, t.about)}
          <div className="grid gap-5 sm:grid-cols-2">{text("name", t.name, { autoComplete: "name" })}{text("email", t.email, { type: "email", autoComplete: "email", dir: "ltr", placeholder: "name@company.sa" })}</div>
          {pills("role", t.role, t.roles, ICONS)}
          {alert}
          <button type="submit" className="btn btn-gold w-full !min-h-14 text-lg">{t.next}</button>
        </form>
      )}
      {phase === 2 && (
        <form noValidate onSubmit={second} className="grid gap-5">
          {heading(2, t.company)}
          <div className="grid gap-5 sm:grid-cols-2">{text("company", t.companyName, { autoComplete: "organization" })}{text("whatsapp", t.whatsapp, { type: "tel", autoComplete: "tel", dir: "ltr", placeholder: "+966 5X XXX XXXX" }, t.optional)}</div>
          {pills("city", t.city, t.cities)}
          <div aria-hidden className="absolute -start-[9999px] size-px overflow-hidden"><input name="website" tabIndex={-1} autoComplete="off" value={v.website} onChange={(e) => set("website", e.target.value)} /></div>
          <div>{tick("consent", t.consent, { checked: v.consent, onChange: (e) => set("consent", e.target.checked), "aria-invalid": bad.includes("consent") })}<a href={href(locale, "privacy")} target="_blank" className="link ms-9 mt-1 inline-block py-1">{t.consentLink}</a></div>
          {alert}
          <div className="flex gap-3"><button type="button" onClick={() => go(1)} aria-label={t.back} className="btn btn-line !min-h-14 !px-5"><ArrowLeft size={22} aria-hidden className="rtl:-scale-x-100" /></button><button type="submit" disabled={busy} className="btn btn-gold !min-h-14 flex-1 text-lg disabled:opacity-60">{busy ? t.sending : t.send}</button></div>
        </form>
      )}
      {phase === "survey" && (
        <form onSubmit={survey} className="grid gap-7">
          <div role="status" className="flex gap-3 rounded-control bg-good-wash p-4 text-good"><CircleCheckBig className="mt-0.5 shrink-0" aria-hidden /><p><strong className="block">{t.done}</strong>{t.doneText}</p></div>
          <div><h3 tabIndex={-1} className="text-2xl outline-none">{t.survey}</h3><p className="mt-1 text-soft">{t.surveyText}</p></div>
          <fieldset><legend className="mb-2 font-semibold">{t.q1}</legend><div className="grid gap-2">{t.slow.map((o) => <label key={o.value} className={option}><input type="checkbox" checked={slow.includes(o.value)} disabled={slow.length === 2 && !slow.includes(o.value)} onChange={(e) => setSlow(e.target.checked ? [...slow, o.value] : slow.filter((x) => x !== o.value))} className="size-5 shrink-0 accent-[#d3ae73]" />{o.label}</label>)}</div></fieldset>
          <fieldset><legend className="mb-2 font-semibold">{t.q2}</legend><div className="grid grid-cols-5 gap-2">{[1, 2, 3, 4, 5].map((n) => <label key={n} className="grid h-13 cursor-pointer place-items-center rounded-control border border-edge-strong bg-field font-display text-lg font-medium hover:border-accent has-checked:border-accent has-checked:bg-accent has-checked:text-navy has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent-ink"><input type="radio" name="q2" value={n} className="sr-only" />{n}</label>)}</div><div className="mt-1.5 flex justify-between text-sm text-soft"><span>{t.q2low}</span><span>{t.q2high}</span></div></fieldset>
          <fieldset><legend className="mb-2 font-semibold">{t.q3}</legend><div className="grid gap-2 sm:grid-cols-2">{t.escrow.map((o) => <label key={o.value} className={option}><input type="radio" name="q3" value={o.value} className="sr-only" />{o.label}</label>)}</div></fieldset>
          {tick("call", t.call)}
          {alert}
          <div className="flex gap-3"><button type="submit" disabled={busy} className="btn btn-gold flex-1 disabled:opacity-60">{busy ? t.sending : t.sendAnswers}</button><button type="button" onClick={() => go("thanks")} className="btn btn-line">{t.skipSurvey}</button></div>
        </form>
      )}
      {phase === "thanks" && <div role="status" className="py-14 text-center"><CircleCheckBig size={52} strokeWidth={1.4} className="mx-auto text-good" aria-hidden /><h3 tabIndex={-1} className="mt-5 text-3xl outline-none">{t.thanks}</h3><p className="mx-auto mt-2 max-w-sm text-soft">{slow.length ? t.thanksText : t.doneText}</p></div>}
    </div>
  );
}
