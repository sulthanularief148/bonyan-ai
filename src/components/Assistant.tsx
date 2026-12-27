"use client";
import { RotateCcw, SendHorizontal, Sparkles, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { SITE, type Locale } from "@/content";
import { answer, type Reply } from "@/lib/knowledge";

interface Message { from: "you" | "bot"; text: string; show?: Reply["show"]; next?: string[] }

/** The chat. It answers from the page itself. Only a question it cannot match goes to the optional AI service. */
export function Assistant({ locale, open, question, onClose }: { locale: Locale; open: boolean; question: string; onClose: (focus?: boolean) => void }) {
  const { assistant: t, ui } = SITE[locale];
  const hello: Message = { from: "bot", text: t.hello, next: t.starters };
  const [list, setList] = useState<Message[]>([hello]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const run = useRef(0);

  const put = useCallback(async (raw: string) => {
    const q = raw.trim().slice(0, 500);
    if (!q) return;
    const turn = ++run.current;
    const history = list.slice(1).map(({ from, text: said }) => ({ from, text: said }));
    setText(""); setBusy(true); setList((old) => [...old.map((m) => ({ ...m, next: undefined })), { from: "you", text: q }]);
    const own = answer(q, locale);
    let reply: Message = { from: "bot", ...own };
    const pause = new Promise((done) => setTimeout(done, 450));
    if (!own.sure) {
      try {
        const response = await fetch("/api/ask", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question: q, locale, history }) });
        const free = ((await response.json()) as { reply?: string | null }).reply;
        if (free) reply = { from: "bot", text: free, next: own.next.slice(0, 2) };
      } catch { /* no service: the built-in answer stands */ }
    }
    await pause;
    if (turn !== run.current) return;
    setBusy(false); setList((old) => [...old, reply]);
  }, [list, locale]);

  const asked = useRef("");
  useEffect(() => { if (open && question && asked.current !== question) { asked.current = question; void put(question); } }, [open, question, put]);
  useEffect(() => { log.current?.lastElementChild?.scrollIntoView({ block: "nearest" }); }, [list, busy]);
  useEffect(() => {
    if (!open) return;
    // On phones the keyboard would cover the chat, so only a mouse user starts in the text field.
    (window.matchMedia("(pointer: fine)").matches ? input.current : panel.current)?.focus({ preventScroll: true });
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open, onClose]);
  const restart = () => { run.current++; asked.current = ""; setBusy(false); setText(""); setList([hello]); };

  return (
    <div ref={panel} hidden={!open} role="dialog" aria-label={t.name} tabIndex={-1} className="rise fixed inset-x-0 bottom-0 z-50 h-[min(86dvh,44rem)] outline-none md:inset-x-auto md:bottom-6 md:end-6 md:h-[min(42rem,100dvh-8rem)] md:w-[25rem]">
      <div className="flex h-full flex-col overflow-hidden rounded-t-[1.75rem] border border-edge bg-panel shadow-[0_24px_90px_rgb(0_0_0/0.5)] md:rounded-[1.75rem]">
        <div className="night flex items-center gap-3 !bg-[#0f1b2d] py-3 ps-4 pe-2">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-accent text-navy"><Sparkles size={22} aria-hidden /></span>
          <div className="min-w-0 flex-1"><p className="font-display font-medium leading-tight">{t.name}</p><p className="text-sm text-soft">{t.sub}</p></div>
          <button type="button" onClick={restart} aria-label={t.again} className="grid size-11 place-items-center rounded-full hover:bg-white/10"><RotateCcw size={19} aria-hidden /></button>
          <button type="button" onClick={() => onClose()} aria-label={ui.close === "Close menu" ? "Close" : "إغلاق"} className="grid size-11 place-items-center rounded-full hover:bg-white/10"><X size={23} aria-hidden /></button>
        </div>
        <div ref={log} role="log" aria-live="polite" tabIndex={0} className="flex flex-1 flex-col gap-3 overflow-y-auto overscroll-contain p-4 focus-visible:outline-offset-[-3px]">
          {list.map((m, i) => (
            <div key={i} className={m.from === "you" ? "max-w-[85%] self-end" : "max-w-[92%] self-start"}>
              <p className={`rounded-2xl px-4 py-3 leading-normal [overflow-wrap:anywhere] ${m.from === "you" ? "rounded-ee-md bg-accent text-navy" : "rounded-es-md bg-raised"}`}>{m.text}</p>
              {m.show && <a href={m.show.id} onClick={() => { if (window.innerWidth < 768 && m.show!.id.includes("#")) onClose(false); }} className="link mt-1 inline-block px-1 py-2 font-semibold text-accent-ink">{m.show.label}</a>}
              {!!m.next?.length && <ul className="mt-2 flex flex-wrap gap-2">{m.next.map((q) => <li key={q}><button type="button" disabled={busy} onClick={() => void put(q)} className="min-h-11 rounded-2xl border border-edge-strong px-4 py-2 text-start text-[0.9375rem] leading-snug hover:border-accent hover:bg-accent-wash">{q}</button></li>)}</ul>}
            </div>
          ))}
          {busy && <p className="dots self-start rounded-2xl bg-raised px-4 py-3.5"><i /><i /><i /></p>}
        </div>
        <form onSubmit={(e: FormEvent) => { e.preventDefault(); if (!busy) void put(text); }} className="border-t border-edge px-3 pb-[calc(0.625rem+env(safe-area-inset-bottom))] pt-3 md:pb-3">
          <div className="flex gap-2"><input ref={input} value={text} maxLength={500} onChange={(e) => setText(e.target.value)} placeholder={t.input} aria-label={t.input} autoComplete="off" className="field !min-h-12 !rounded-full" /><button type="submit" disabled={busy || !text.trim()} aria-label={t.send} className="grid size-12 shrink-0 place-items-center rounded-full bg-accent text-navy disabled:opacity-45"><SendHorizontal size={21} aria-hidden className="rtl:-scale-x-100" /></button></div>
          <p className="mt-2 px-2 text-center text-[0.8125rem] text-soft">{t.note}</p>
        </form>
      </div>
    </div>
  );
}
