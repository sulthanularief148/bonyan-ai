export type Locale = "en" | "ar";
export type Block = string | { h: string } | { table: { head: string[]; rows: string[][] } } | { note: string };
export interface QA { q: string; a: string }
/** Privacy and terms. The site has no other pages on purpose: product details stay private until launch. */
export interface Page { slug: string; label: string; title: string; metaTitle: string; description: string; intro: string; body: Block[] }
export interface Option { value: string; label: string }
export interface Site {
  locale: Locale;
  meta: { title: string; description: string };
  ui: { skip: string; other: string; join: string; home: string; updated: string };
  hero: { lines: [string, string, string]; soon: string; text: string; model: string };
  /** The three points the client wants to show. Each one stays at one line. */
  story: { id: "audit" | "code" | "contracts"; title: string; text: string }[];
  labels: { exit: [string, string, string]; ramp: [string, string, string]; wc: [string, string, string]; delivery: [string, string] };
  look: { title: string; text: string; hint: string; alt: [string, string]; handle: string };
  rising: { lines: [string, string, string] };
  faq: { title: string; items: QA[] };
  form: {
    title: string; text: string; about: string; company: string; step: string; name: string; email: string; role: string; companyName: string; city: string; whatsapp: string; optional: string; choose: string; next: string; back: string; consent: string; consentLink: string; send: string; sending: string;
    required: string; badEmail: string; needConsent: string; failed: string; done: string; doneText: string; survey: string; surveyText: string; q1: string; q2: string; q2low: string; q2high: string; q3: string; call: string; sendAnswers: string; skipSurvey: string; thanks: string; thanksText: string;
    roles: Option[]; cities: Option[]; slow: Option[]; escrow: Option[];
  };
  footer: { line: string; rights: string };
}
