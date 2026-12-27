"use client";
import { Sparkles } from "lucide-react";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { href, SITE, type Locale } from "@/content";
import { ASK } from "@/lib/assistant";

const Assistant = dynamic(() => import("./Assistant").then((m) => m.Assistant), { ssr: false });

/**
 * Phones: a bar at the bottom through the whole page with the Join button and the assistant. It steps aside while the form is on the screen.
 * Wide screens: only the assistant button in the corner.
 */
export function Dock({ locale }: { locale: Locale }) {
  const { ui, assistant } = SITE[locale];
  const [open, setOpen] = useState(false);
  const [used, setUsed] = useState(false);
  const [question, setQuestion] = useState("");
  const [atForm, setAtForm] = useState(false);
  const back = useRef<HTMLElement | null>(null);

  const start = useCallback((q: string) => { back.current = document.activeElement as HTMLElement | null; setQuestion(q); setUsed(true); setOpen(true); }, []);
  const close = useCallback((focus = true) => { setOpen(false); if (focus) back.current?.focus({ preventScroll: true }); }, []);
  useEffect(() => {
    const listen = (e: Event) => start(String((e as CustomEvent).detail ?? ""));
    window.addEventListener(ASK, listen);
    const form = document.getElementById("waitlist");
    const seen = new IntersectionObserver(([e]) => setAtForm(e!.isIntersecting), { rootMargin: "-25% 0px -12% 0px" });
    if (form) seen.observe(form);
    return () => { window.removeEventListener(ASK, listen); seen.disconnect(); };
  }, [start]);

  return (
    <>
      <aside aria-label={assistant.name} inert={atForm && !open} className={`night fixed inset-x-0 bottom-0 z-30 flex gap-2.5 !bg-[#0a111d]/92 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl transition-transform duration-300 md:inset-x-auto md:bottom-6 md:end-6 md:!bg-transparent md:p-0 md:backdrop-blur-none ${atForm ? "translate-y-full md:translate-y-0" : ""}`}>
        <a href={`${href(locale)}#waitlist`} className="btn btn-gold !min-h-13 flex-1 text-lg md:!hidden">{ui.join}</a>
        <button type="button" onClick={() => start("")} aria-label={assistant.open} aria-haspopup="dialog" aria-expanded={open} className={`btn !min-h-13 border border-accent/60 bg-[#111b2c] !px-5 text-[#f6f2e9] hover:bg-[#1a273c] md:!min-h-14 md:shadow-[0_12px_40px_rgb(0_0_0/0.4)] ${open ? "md:opacity-0" : ""}`}><Sparkles size={20} aria-hidden className="text-accent-ink" />{assistant.short}</button>
      </aside>
      {used && <Assistant locale={locale} open={open} question={question} onClose={close} />}
    </>
  );
}
