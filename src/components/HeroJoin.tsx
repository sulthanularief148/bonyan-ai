"use client";
import { useState, type FormEvent } from "react";
import { SITE, type Locale } from "@/content";
import { isEmail, PREFILL } from "@/lib/waitlist";

/** Takes the email in the first screen and carries it to the full form. Nothing is sent from here. On phones the Join bar at the bottom does this job. */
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
    <div className="mt-4 max-w-[34rem] lg:mt-9">
      <form noValidate onSubmit={go} action="#waitlist" className="hidden lg:block">
        <div className="flex items-center gap-2 rounded-full border border-white/25 bg-[#0a111d]/60 p-1.5 backdrop-blur-md focus-within:border-accent">
          <label className="min-w-0 flex-1"><span className="sr-only">{hero.email}</span>
            <input type="email" autoComplete="email" dir={email ? "ltr" : undefined} placeholder={hero.email} value={email} onChange={(e) => { setEmail(e.target.value); setBad(false); }} aria-invalid={bad} aria-describedby={bad ? "hero-error" : undefined} className="h-12 w-full bg-transparent px-5 text-lg text-ink outline-none placeholder:text-soft" /></label>
          <button type="submit" className="btn btn-gold !min-h-12 shrink-0">{ui.join}</button>
        </div>
        <p id="hero-error" role="alert" className="mt-2 ps-5 font-semibold text-accent-ink empty:hidden">{bad ? hero.badEmail : ""}</p>
      </form>
      <ul className="flex flex-wrap gap-x-6 gap-y-1 text-[0.9375rem] text-soft lg:mt-4 lg:ps-5">{hero.points.map((x) => <li key={x}>{x}</li>)}</ul>
    </div>
  );
}
