"use client";
import { useState, type FormEvent } from "react";
import { SITE, type Locale } from "@/content";
import { isEmail, PREFILL } from "@/lib/waitlist";

/** Takes the email in the first screen and carries it to the full form. Nothing is sent from here. */
export function HeroJoin({ locale }: { locale: Locale }) {
  const { hero, ui } = SITE[locale];
  const [email, setEmail] = useState("");
  const [bad, setBad] = useState(false);
  const go = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim() && !isEmail(email)) return setBad(true);
    window.dispatchEvent(new CustomEvent(PREFILL, { detail: email.trim() }));
    document.getElementById("waitlist")?.scrollIntoView();
  };
  return (
    <form noValidate onSubmit={go} action="#waitlist" className="mt-5 short:mt-4 max-w-[31rem] lg:mt-9">
      <div className="flex gap-2">
        <label className="min-w-0 flex-1"><span className="sr-only">{hero.email}</span>
          <input type="email" autoComplete="email" dir={email ? "ltr" : undefined} placeholder={hero.email} value={email} onChange={(e) => { setEmail(e.target.value); setBad(false); }} aria-invalid={bad} aria-describedby={bad ? "hero-error" : undefined} className="field placeholder:text-slate" /></label>
        <button type="submit" className="btn btn-gold shrink-0 !px-4 sm:!px-5"><span className="sm:hidden">{ui.joinShort}</span><span className="hidden sm:inline">{ui.join}</span></button>
      </div>
      <p id="hero-error" role="alert" className="mt-2 font-semibold text-gold-bright empty:hidden">{bad ? hero.badEmail : ""}</p>
      <ul className="mt-3 flex flex-wrap short:hidden gap-x-5 gap-y-1 text-[0.9375rem] text-mist">{hero.points.map((x) => <li key={x}>{x}</li>)}</ul>
    </form>
  );
}
