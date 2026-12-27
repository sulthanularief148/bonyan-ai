import type { Page } from "./types";

export const pagesEn: Page[] = [
  {
    slug: "privacy", label: "Privacy policy",
    title: "Privacy policy", metaTitle: "Privacy Policy | Bonatech AI",
    description: "What the Bonatech AI waitlist collects, why, where it is stored, how long it is kept and how to have your details deleted.",
    intro: "This page explains what happens to the details you give us on this website. It covers the waitlist only, because the product is not open yet.",
    body: [
      { h: "What we collect" },
      { table: { head: ["What", "Why", "Required"], rows: [["Name, work email, role, company, city", "To contact you about early access and understand who needs the product", "Yes, to join"], ["WhatsApp number", "To contact you there, if you prefer it", "No"], ["Survey answers", "To decide what to build first", "No"], ["The page, language and link that brought you here", "To know which of our messages reach people", "Collected with the form"]] } },
      "We do not ask for ID numbers, bank details or drawings on this website. We do not use advertising trackers.",
      { h: "The assistant" },
      "The assistant on this website answers automatically, and we do not save your questions. When a question is not covered by this website, it may be sent to an AI service that writes the answer. Please do not type private details there.",
      { h: "Our legal basis" },
      "We use your details because you agree to it when you tick the box and send the form. You can withdraw that agreement at any time, and it will not cost you anything.",
      { h: "Where it is kept" },
      "Your answers are saved in a private Google Sheet, using Google services. Google may store data outside Saudi Arabia. Only the people working on Bonatech AI early access can open the sheet.",
      { h: "Who we share it with" },
      "We do not sell your details or give them to advertisers. The companies that run our website and spreadsheet process them for us. We may also have to share data if Saudi law requires it.",
      { h: "How long we keep it" },
      "We keep your details until you ask us to delete them, or until 12 months after the product launches, whichever comes first.",
      { h: "Your rights" },
      "Under the Saudi Personal Data Protection Law you can ask what we hold about you, ask for a copy, correct it, have it deleted, and withdraw your consent. You can also complain to the Saudi Data and Artificial Intelligence Authority (SDAIA).",
      { note: "{contact}" },
    ],
  },
  {
    slug: "terms", label: "Terms of use",
    title: "Terms of use", metaTitle: "Terms of Use | Bonatech AI",
    description: "The terms for using the Bonatech AI website and joining the early access waitlist.",
    intro: "These terms cover this website and the waitlist. The product will have its own agreement when it opens.",
    body: [
      { h: "What this website is" },
      "This website describes a product that is still being built. Features, prices and dates can change. Screens and the 3D model show a prototype with sample data.",
      { h: "Joining the waitlist" },
      "Joining is free. It does not oblige you to buy anything, and it does not guarantee access on a certain date. Please give details that are correct and your own.",
      { h: "Our content" },
      "The name, logo, text, images and 3D model belong to Bonatech AI or are used with permission. You may share links and short quotes that name the source.",
      { h: "Which law applies" },
      "These terms follow the laws of the Kingdom of Saudi Arabia.",
    ],
  },
];
