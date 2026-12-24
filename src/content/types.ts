export type Locale = "en" | "ar";
/** A paragraph may hold links written as [text](address). */
export type Block = string | { h: string } | { list: string[] } | { steps: string[] } | { table: { head: string[]; rows: string[][] } } | { note: string };
export interface QA { q: string; a: string }
export interface Page {
  slug: string;
  kind: "product" | "guide" | "legal";
  /** Short name used in menus and links. */
  label: string;
  title: string;
  metaTitle: string;
  description: string;
  intro: string;
  screen?: { src: string; alt: string };
  body: Block[];
  faq?: QA[];
  sources?: { label: string; url: string }[];
  related: string[];
}
export interface Option { value: string; label: string }
export interface Site {
  locale: Locale;
  meta: { title: string; description: string };
  ui: { skip: string; menu: string; close: string; other: string; join: string; home: string; products: string; guides: string; onThisPage: string; sources: string; questions: string; related: string; updated: string; readGuide: string; learnMore: string; sample: string; main: string };
  hero: { lines: [string, string, string]; text: string; see: string; note: string; model: string };
  story: { id: "check" | "price" | "build" | "pay"; title: string; text: string; points: string[]; slug: string }[];
  labels: { exit: [string, string, string]; ramp: [string, string, string]; wc: [string, string, string]; lobby: [string, string, string, string]; wardrobe: [string, string]; delivery: [string, string, string] };
  screens: { title: string; text: string; compare: string; compareAlt: [string, string]; handle: string; items: { title: string; text: string; src: string; alt: string; phone?: boolean }[] };
  audience: { title: string; items: { title: string; text: string; slug: string }[] };
  status: { title: string; text: string; columns: { title: string; items: string[] }[] };
  guides: { title: string; text: string };
  faq: { title: string; items: QA[] };
  form: {
    title: string; text: string; about: string; company: string; step: string; name: string; email: string; role: string; companyName: string; city: string; whatsapp: string; optional: string; choose: string; next: string; back: string; consent: string; consentLink: string; send: string; sending: string;
    required: string; badEmail: string; needConsent: string; failed: string; done: string; doneText: string; survey: string; surveyText: string; q1: string; q2: string; q2low: string; q2high: string; q3: string; call: string; sendAnswers: string; skipSurvey: string; thanks: string; thanksText: string;
    roles: Option[]; cities: Option[]; slow: Option[]; escrow: Option[];
  };
  footer: { line: string; legal: string; status: string; rights: string };
}
