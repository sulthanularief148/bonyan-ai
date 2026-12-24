import { WAITLIST_URL } from "./brand";

/** Saves one form to the sheet. Resolves only when the sheet confirms, so a visitor never sees a false success. */
/** The email from the first screen travels to the form with this event. */
export const PREFILL = "bonatech:prefill";

export async function save(payload: Record<string, unknown>): Promise<void> {
  // A plain-text body keeps this a simple request, which Apps Script can answer from any site.
  const response = await fetch(WAITLIST_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) });
  const answer = (await response.json()) as { ok?: boolean; error?: string };
  if (!answer.ok) throw new Error(answer.error || "The sheet did not confirm");
}

const KEYS = ["utm_source", "utm_medium", "utm_campaign"] as const;
/** Remembers the campaign for this visit, so it is still known when the visitor signs up from another page. */
export function campaign(): Record<string, string> {
  const query = new URLSearchParams(window.location.search);
  return Object.fromEntries(KEYS.map((key) => {
    let value = query.get(key) ?? "";
    try {
      if (value) sessionStorage.setItem(key, value);
      else value = sessionStorage.getItem(key) ?? "";
    } catch { /* storage is blocked: the sign-up still works */ }
    return [key, value];
  }));
}
export const newId = () => (typeof crypto.randomUUID === "function" ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2, 10));
export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
