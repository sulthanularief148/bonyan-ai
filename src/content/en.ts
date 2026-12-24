import type { Site } from "./types";

export const en: Site = {
  locale: "en",
  meta: {
    title: "Saudi Building Code Check & BOQ Pricing | Bonatech AI",
    description: "Bonatech AI is being built to check drawings against the Saudi Building Code, price the BOQ, prepare factory files and pay on proof. Join the free waitlist.",
  },
  ui: { skip: "Skip to content", menu: "Menu", close: "Close", other: "العربية", join: "Join the waitlist", home: "Home", products: "Platform", guides: "Guides", onThisPage: "On this page", sources: "Sources", questions: "Common questions", related: "Read next", updated: "Checked {date}", readGuide: "Read the guide", learnMore: "How it will work", sample: "Prototype with sample data", main: "Main menu" },
  hero: {
    lines: ["Build to code.", "Price to market.", "Pay on proof."],
    text: "One web platform for Saudi construction, from the first drawing to the last delivery. It is in development now, and early access is free.",
    see: "See how it works", note: "For engineering offices, contractors, factories and owners in Saudi Arabia", model: "3D model of a sample hotel. The ground floor is built, and seven floors above are still a drawing.",
  },
  story: [
    { id: "check", title: "Find the problem on the plan, not on site", text: "Upload a DWG, PDF or Revit file. Each item that misses a limit is pinned to its place on the floor, with the measured value, the required value and a fix.", points: ["SBC 201 for buildings and SBC 801 for fire", "Mostadam for green building", "A PDF report your engineer can review and sign"], slug: "saudi-building-code-check" },
    { id: "price", title: "Change the floor and see the price move", text: "Quantities come from the checked drawing. Supplier offers sit side by side, and a different material updates the total at once.", points: ["A bill of quantities without retyping", "Offers compared by price, time and record", "Our target is 15–20% off the first estimate"], slug: "boq-pricing" },
    { id: "build", title: "Send the factory parts, not pictures", text: "The approved design becomes parts with exact sizes, cutting sheets and DXF files. Clashes with ducts and pipes show up before a board is cut.", points: ["Every part named and measured", "Cutting layouts that use more of each board", "A QR code that follows each unit for life"], slug: "factory-ready-joinery" },
    { id: "pay", title: "The last scan releases the payment", text: "The site team scans each unit and checks its quality on a phone. When everything has arrived and passed, the held payment goes to the factory.", points: ["Money held until delivery is proven", "The owner can pause a payment at any time", "A clear record for both sides"], slug: "construction-escrow" },
  ],
  labels: {
    exit: ["Banquet hall", "1 exit, 2 needed", "Second exit added"], ramp: ["Stair A", "Steps too high", "One step added"], wc: ["Accessible WC", "Turning space too small", "Basin moved"],
    lobby: ["Lobby floor", "Italian marble, SAR 910 per m²", "Saudi marble, SAR 640 per m²", "Sample prices"], wardrobe: ["Guest room wardrobe", "11 parts, ready to cut"], delivery: ["{n} of 8 scanned", "Payment held", "Payment released"],
  },
  screens: {
    title: "The product, as it looks today", text: "These are real screens from our working prototype. The hotel, companies and prices in them are examples.",
    compare: "Drag to compare the same screen in English and Arabic", compareAlt: ["Bonatech dashboard in English with a hotel floor plan and items to fix", "Bonatech dashboard in Arabic, laid out from right to left"], handle: "Show more English or more Arabic",
    items: [
      { title: "Code check", text: "Pins, measured values and fixes. The score is worked out again after each fix.", src: "/screens/check-en.webp", alt: "Code check screen with a score, pins on a hotel floor plan and a list of items to fix" },
      { title: "Materials and prices", text: "Pick a lobby floor and watch the plan and the total change.", src: "/screens/price-en.webp", alt: "Pricing screen with marble options and the total saving" },
      { title: "On site", text: "Receive a delivery by scanning its QR labels. It opens in the phone's browser, so there is nothing to install.", src: "/screens/site-en.webp", alt: "Phone screen for scanning a delivery of wardrobes", phone: true },
    ],
  },
  audience: {
    title: "What changes for you",
    items: [
      { title: "Engineering offices", text: "Fewer rounds of code comments, and a report that shows the client what was checked.", slug: "saudi-building-code-check" },
      { title: "Contractors and fit-out", text: "Price a job from the drawing, and get paid when the work is proven.", slug: "boq-pricing" },
      { title: "Factories and workshops", text: "Clean cutting files, and money already set aside before you start.", slug: "factory-ready-joinery" },
      { title: "Developers and owners", text: "One place to follow a building from drawing to handover, then its assets after that.", slug: "construction-escrow" },
    ],
  },
  status: {
    title: "Where we are now", text: "What works, what is being built, and what is needed before launch.",
    columns: [
      { title: "Working in the prototype", items: ["The full journey in English and Arabic", "Code check, pricing, factory files and payment steps with sample data", "Phone screen that scans real QR labels"] },
      { title: "Being built", items: ["Reading your own DWG, PDF and Revit files", "Live supplier prices", "Accounts for teams and companies"] },
      { title: "Needed before launch", items: ["Approval of every code rule by a licensed Saudi engineer", "A licensed payment partner to hold funds", "Testing with early access teams"] },
    ],
  },
  guides: { title: "Guides for building in Saudi Arabia", text: "Plain answers with links to the official source." },
  faq: {
    title: "Questions",
    items: [
      { q: "Can I use Bonatech AI today?", a: "Not yet. The prototype works with sample data, and we are building the full product. People on the waitlist get access first." },
      { q: "Is it a website or a mobile app?", a: "It is a web platform. It opens in the browser on a computer, tablet or phone, so there is nothing to install." },
      { q: "Will it replace the municipality's review?", a: "No. Permits stay with the municipality and the Balady platform, and a licensed engineer stays responsible for the design. Bonatech AI is meant to find problems before you submit." },
      { q: "Which codes will it check?", a: "We plan to start with parts of SBC 201 for buildings, SBC 801 for fire protection and the Mostadam green building rating." },
      { q: "What does it cost to join?", a: "Nothing. The waitlist is free and we take no payment. Plans and prices for the product will be shared before launch." },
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
  footer: { line: "From the first drawing to the last delivery.", legal: "Legal", status: "In development. Not yet on sale.", rights: "Bonatech AI, Saudi Arabia" },
};
