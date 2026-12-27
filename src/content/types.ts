export type Locale = "en" | "ar";
export type Block = string | { h: string } | { table: { head: string[]; rows: string[][] } } | { note: string };
export interface QA { q: string; a: string }
/** Privacy and terms. Everything about the product is on the one waitlist page. */
export interface Page { slug: string; label: string; title: string; metaTitle: string; description: string; intro: string; body: Block[] }
export interface Option { value: string; label: string }
export type StationId = "scan" | "price" | "parts" | "pay";
export interface Site {
  locale: Locale;
  meta: { title: string; description: string };
  ui: { skip: string; other: string; join: string; joinShort: string; home: string; updated: string; menu: string; close: string; toDark: string; toLight: string };
  nav: { how: string; record: string; look: string; who: string; faq: string };
  hero: { lines: [string, string, string]; soon: string; text: string; model: string; email: string; badEmail: string; points: [string, string, string] };
  /** The three points the client wants to show. Each one stays at one line. */
  story: { id: "audit" | "code" | "contracts"; title: string; text: string }[];
  labels: { exit: [string, string, string]; ramp: [string, string, string]; wc: [string, string, string]; delivery: [string, string] };
  /** The words over the opening film when it arrives at the drawing. */
  turn: { title: string; text: string };
  problems: { title: string; text: string; answer: string; items: { title: string; text: string; fix: string }[] };
  /** The walk through the four 3D stations. The tag is a label on the model: its name, then before and after. */
  line: { title: string; note: string; steps: { title: string; text: string }[]; stations: { id: StationId; title: string; text: string; points: string[]; tag: [string, string, string]; alt: string }[] };
  /** One made-up project, shown as the platform would show it. */
  record: {
    title: string; text: string; name: string; note: string;
    check: { title: string; score: string; label: string; rows: [string, number, "bad" | "warn" | "good"][]; report: string };
    swap: { title: string; text: string; options: [name: string, cost: number][]; usual: string; ours: string; under: string; over: string };
    match: { title: string; item: string; price: string; unit: string; text: string };
    pay: { title: string; steps: string[]; amount: string; released: string };
    passport: { title: string; text: string; rows: [string, string][] };
    after: { title: string; text: string };
    files: { title: string; items: string[] }; codes: { title: string; items: string[] };
  };
  who: { title: string; items: { id: string; title: string; text: string }[] };
  look: { title: string; text: string; hint: string; alt: [string, string]; handle: string };
  rising: { lines: [string, string, string] };
  faq: { title: string; more: string; ask: string; groups: { title: string; items: QA[] }[] };
  assistant: { open: string; short: string; name: string; sub: string; hello: string; input: string; send: string; again: string; unknown: string; note: string; show: string; starters: string[] };
  form: {
    title: string; text: string; about: string; company: string; step: string; name: string; email: string; role: string; companyName: string; city: string; whatsapp: string; optional: string; choose: string; next: string; back: string; consent: string; consentLink: string; send: string; sending: string;
    required: string; badEmail: string; needConsent: string; failed: string; done: string; doneText: string; survey: string; surveyText: string; q1: string; q2: string; q2low: string; q2high: string; q3: string; call: string; sendAnswers: string; skipSurvey: string; thanks: string; thanksText: string;
    roles: Option[]; cities: Option[]; slow: Option[]; escrow: Option[];
  };
  footer: { title: string; text: string; line: string; status: string; rights: string; page: string; legal: string; settings: string; top: string };
}
