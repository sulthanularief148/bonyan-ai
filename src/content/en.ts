import type { Site } from "./types";

export const en: Site = {
  locale: "en",
  meta: {
    title: "Bonatech AI | Coming Soon to Saudi Construction",
    description: "Bonatech AI is coming soon to Saudi Arabia: blueprint audit, Saudi Building Code (SBC) compliance and smart contracts. Join the free waitlist for early access.",
  },
  ui: { skip: "Skip to content", other: "العربية", join: "Join the waitlist", home: "Home", updated: "Updated {date}" },
  hero: {
    lines: ["Build to code.", "Price to market.", "Pay on proof."], soon: "Coming soon to Saudi Arabia",
    text: "An AI platform for construction teams. Join the waitlist and be the first to try it.",
    model: "3D model of a sample hotel. The ground floor is built, and seven floors above are still a drawing.",
  },
  story: [
    { id: "audit", title: "Blueprint audit", text: "What needs attention, marked on your drawing." },
    { id: "code", title: "SBC compliance", text: "Ready for the Saudi Building Code before you build." },
    { id: "contracts", title: "Smart contracts", text: "Payment moves when the work is proven." },
  ],
  labels: { exit: ["Banquet hall", "Needs a second exit", "Second exit added"], ramp: ["Stair", "Steps too high", "Fixed"], wc: ["Washroom", "Space too small", "Fixed"], delivery: ["Waiting for proof", "Work proven"] },
  look: { title: "A first look", text: "A small part of our prototype, with a sample hotel. The rest waits for launch.", hint: "Drag to see it in English and Arabic", alt: ["Floor plan of a sample hotel with marked findings, in English", "The same floor plan in Arabic"], handle: "Show more English or more Arabic" },
  rising: { lines: ["It starts as a drawing.", "It rises floor by floor.", "Be there when the doors open."] },
  faq: {
    title: "Questions",
    items: [
      { q: "What is Bonatech AI?", a: "An AI platform for construction in Saudi Arabia. It focuses on blueprint audit, Saudi Building Code compliance and smart contracts. We will share more before launch." },
      { q: "When will it open?", a: "It is in development, and we have not set a public date yet. People on the waitlist hear first and get early access first." },
      { q: "Who is it for?", a: "Engineering offices, contractors, factories and developers who work in Saudi Arabia." },
      { q: "Is it a website or a mobile app?", a: "It is a web platform. It will open in the browser on a computer, tablet or phone." },
      { q: "What does it cost to join?", a: "Nothing. The waitlist is free and we take no payment." },
      { q: "What happens to my details?", a: "We use them to contact you about early access. We do not sell them. You can ask us to delete them at any time." },
    ],
  },
  form: {
    title: "Be first to try it", text: "Two short steps. We will write to you before launch, and only about Bonatech AI.", about: "About you", company: "Your company", step: "Step {n} of 2", name: "Full name", email: "Work email", role: "Your role", companyName: "Company", city: "City", whatsapp: "WhatsApp number", optional: "optional", choose: "Choose a city", next: "Continue", back: "Back",
    consent: "Bonatech AI may contact me about early access by email or WhatsApp. I can stop this at any time.", consentLink: "Privacy policy", send: "Join the waitlist", sending: "Saving",
    required: "Fill in the marked fields to continue.", badEmail: "Check the email address. It should look like name@company.sa.", needConsent: "Tick the box so we are allowed to contact you.", failed: "Your details were not saved. Check your connection and try again. What you typed is still here.",
    done: "You are on the list", doneText: "We saved your details and will write to you before launch.", survey: "Help us build the right thing", surveyText: "Three quick questions, about one minute.", q1: "What slows your projects down most? Pick up to two.", q2: "How likely are you to use a tool that checks drawings against the Saudi code and prepares a priced BOQ?", q2low: "Not likely", q2high: "Very likely", q3: "Would you work with payments that are held, then released after QR and quality checks?", call: "I am open to a 15-minute call.", sendAnswers: "Send answers", skipSurvey: "Skip", thanks: "Thank you", thanksText: "Your answers are saved. They decide what we build first.",
    roles: [["Engineering office"], ["Contractor or fit-out"], ["Factory or manufacturer"], ["Developer or owner"], ["Other"]].map(([v]) => ({ value: v!, label: v! })),
    cities: ["Riyadh", "Jeddah", "Dammam and Khobar", "Makkah", "Madinah", "Other"].map((v) => ({ value: v, label: v })),
    slow: ["Rework from code (SBC) comments", "BOQ and pricing accuracy", "Late or disputed payments", "Coordination with factories and suppliers"].map((v) => ({ value: v, label: v })),
    escrow: ["Yes, on all projects", "Yes, on some projects", "Not sure yet", "No"].map((v) => ({ value: v, label: v })),
  },
  footer: { line: "Coming soon to Saudi Arabia", rights: "Bonatech AI, Saudi Arabia" },
};
