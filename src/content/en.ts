import type { Site } from "./types";

export const en: Site = {
  locale: "en",
  meta: {
    title: "Bonatech AI | Coming Soon to Saudi Construction",
    description: "Check drawings against the Saudi Building Code (SBC), price the BOQ against the Saudi market and pay when work is proven. Join the free waitlist.",
  },
  ui: { skip: "Skip to content", other: "العربية", join: "Join the waitlist", joinShort: "Join", home: "Home", updated: "Updated {date}", menu: "Menu", close: "Close menu" },
  nav: { how: "How it works", look: "First look", who: "Who it is for", faq: "Questions" },
  hero: {
    lines: ["Build to code.", "Price to market.", "Pay on proof."], soon: "Coming soon to Saudi Arabia",
    text: "Bonatech AI checks your drawings against the Saudi Building Code, prices the BOQ against the Saudi market, and releases payments only when the work is verified on site.",
    email: "Your work email", badEmail: "Enter an email like name@company.sa", points: ["Free to join", "Private", "No spam"],
    model: "3D model of a sample hotel. The ground floor is built, and seven floors above are still a drawing.",
  },
  story: [
    { id: "audit", title: "Blueprint audit", text: "What needs attention, marked on your drawing." },
    { id: "code", title: "SBC compliance", text: "Ready for the Saudi Building Code before you build." },
    { id: "contracts", title: "Smart contracts", text: "Payment moves when the work is proven." },
  ],
  labels: { exit: ["Banquet hall", "Needs a second exit", "Second exit added"], ramp: ["Stair", "Steps too high", "Fixed"], wc: ["Washroom", "Space too small", "Fixed"], delivery: ["Waiting for proof", "Work proven"] },
  facts: {
    title: "One platform for everyone who builds in Saudi Arabia",
    rows: [
      { label: "Checks planned at launch", items: ["SBC 201 building code", "SBC 801 fire safety", "Mostadam sustainability"] },
      { label: "Files it reads", items: ["DWG", "PDF", "Revit (RVT)"] },
      { label: "Languages", items: ["Arabic", "English"] },
    ],
  },
  problems: {
    title: "Three problems every Saudi project knows", text: "One platform answers all three, from the first drawing to the last payment.", answer: "With Bonatech AI",
    items: [
      { title: "Code issues found late", text: "SBC and fire-safety comments arrive after submission, so drawings go back and the schedule slips.", fix: "AI flags SBC 201, SBC 801 and Mostadam issues on the plan before you submit." },
      { title: "Prices that drift from the market", text: "BOQs built by hand take days and rarely match what suppliers actually charge.", fix: "A BOQ taken from your drawings and priced against local supplier rates." },
      { title: "Payments before proof", text: "Money moves on paperwork, not on verified delivery, so disputes with factories and contractors follow.", fix: "Funds wait in escrow until the QR codes and the site quality check are verified." },
    ],
  },
  line: {
    title: "From the first drawing to the last payment", note: "Bonatech AI is in development. The models show what we are building, with sample data.",
    steps: [
      { title: "Upload drawings", text: "DWG, PDF or RVT, in Arabic or English." },
      { title: "AI scan and red flags", text: "SBC 201, SBC 801 and Mostadam checks on the floor plan." },
      { title: "Price and optimize", text: "Market-priced BOQ and smart material swaps." },
      { title: "Build and pay on proof", text: "CNC-ready parts, QR checks on site, escrow release." },
    ],
    stations: [
      { id: "scan", title: "Find code issues before they cost you", text: "Upload DWG, PDF or Revit files. Bonatech AI flags issues against SBC 201, SBC 801 fire safety and Mostadam, and pins them on the floor plan.", points: ["Issues pinned on the floor plan", "Rule, measured value and fix", "Clear PDF report for clients"], tag: ["Your drawing", "Checking", "3 issues to fix"], alt: "3D model of a floor plan. A gold scanner passes over the drawing, walls rise behind it and three issues are pinned." },
      { id: "price", title: "A BOQ priced against the Saudi market", text: "Get the Bill of Quantities from your drawings, matched to local supplier prices. Swap materials and watch the cost update. The target is 15–20% savings.", points: ["BOQ taken from your drawings", "Local supplier prices", "Smart material swaps"], tag: ["Lobby floor", "Marble, over budget", "Porcelain, on budget"], alt: "3D model of stacked steel, cement, blocks, stone and timber. The stone stack is swapped and drops below the gold budget line." },
      { id: "parts", title: "CNC-ready parts with a QR passport", text: "Approved designs become manufacturing-ready parts and cutting files for partner factories. Every part gets a QR material passport for its whole life.", points: ["Parts and cutting files", "Sent to partner factories", "QR passport for every part"], tag: ["Guest room wardrobe", "Cutting the parts", "11 parts, 11 QR codes"], alt: "3D model of a cutting table. Wardrobe parts lift off the board, each with a QR code, and join into a finished wardrobe." },
      { id: "pay", title: "Pay on proof, not on paperwork", text: "Client funds wait in escrow. They go to the factory only after the QR codes on delivered parts and the site quality check are verified.", points: ["Funds held until verified", "QR check on every delivered part", "Release with a one-time code"], tag: ["Payment", "Held in escrow", "Released to the factory"], alt: "3D model of a vault. Delivered crates are scanned, two locks turn green, the door opens and gold coins move to the factory." },
    ],
  },
  sample: {
    title: "One project, one clear record", name: "Al Nakheel Residential Tower", note: "Sample project. These are not real results.",
    groups: [
      { title: "Code check", rows: [["Critical", "3"], ["Warnings", "7"], ["Passed", "1,274"], ["Compliance score", "92 / 100"]] },
      { title: "Price match", rows: [["Rebar, 16 mm", "SAR 2,740 / t"], ["Suppliers compared", "6"]] },
      { title: "Milestone 3, facade", rows: [["QR codes", "Verified"], ["Site quality check", "Verified"], ["Released", "SAR 535,000"]] },
    ],
  },
  who: {
    title: "Built for the people who build Saudi Arabia",
    items: [
      { title: "Engineering offices", text: "Catch code issues before you submit, and send clients a clear report." },
      { title: "Contractors and fit-out firms", text: "Price faster against the real market, and get paid when work is proven." },
      { title: "Factories and workshops", text: "Receive CNC-ready files and payments that are secured before you cut." },
      { title: "Developers and owners", text: "See every project from drawing to handover in one place." },
    ],
  },
  look: { title: "Built in Arabic, not translated", text: "Every screen works right-to-left in Arabic and in English, so your whole team can use it.", hint: "Drag to switch the language. Prototype screen with a sample hotel.", alt: ["Floor plan of a sample hotel with marked findings, in English", "The same floor plan in Arabic"], handle: "Show more English or more Arabic" },
  rising: { lines: ["It starts as a drawing.", "It rises floor by floor.", "Be there when the doors open."] },
  faq: {
    title: "Questions", more: "Anything else? Join the waitlist and tick the call option. We are happy to talk.",
    items: [
      { q: "What is Bonatech AI?", a: "An AI platform for construction in Saudi Arabia. It checks drawings against the Saudi Building Code, prices the BOQ against the local market, and holds payments until the work is proven." },
      { q: "Is Bonatech AI available now?", a: "Not yet. We are in pre-launch while licensing is completed. Waitlist members get early access first." },
      { q: "Which codes will it check?", a: "Planned at launch: the Saudi Building Code SBC 201, the fire protection code SBC 801, and the Mostadam sustainability rating." },
      { q: "Does it replace approval from the authorities?", a: "No. It helps you find problems before you submit. Your engineer and the authorities still make the final decision." },
      { q: "Does it support Arabic?", a: "Yes. Every screen works in Arabic and in English." },
      { q: "Is it a website or a mobile app?", a: "It is a web platform. It will open in the browser on a computer, tablet or phone." },
      { q: "Does it cost anything to join?", a: "No. Joining is free, and we do not take any payments at this stage." },
      { q: "What happens to my details?", a: "We use them only to contact you about Bonatech AI. We never sell them. You can unsubscribe or ask us to delete them at any time." },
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
  footer: { title: "Ready to build smarter?", text: "Join the waitlist for free early access. Be among the first engineering offices and contractors to use Bonatech AI.", line: "From the first drawing to the last payment. AI-powered construction compliance and pricing for Saudi Arabia.", status: "Pre-launch: not yet commercially available.", rights: "Bonatech AI, Saudi Arabia" },
};
