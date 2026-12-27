import type { Site } from "./types";

export const en: Site = {
  locale: "en",
  meta: {
    title: "Bonatech AI | Coming Soon to Saudi Construction",
    description: "Check drawings against the Saudi Building Code (SBC), price the BOQ against the Saudi market and pay when work is proven. Join the free waitlist.",
  },
  ui: { skip: "Skip to content", other: "العربية", join: "Join the waitlist", joinShort: "Join", home: "Home", updated: "Updated {date}", menu: "Menu", close: "Close menu", toDark: "Use the dark theme", toLight: "Use the light theme" },
  nav: { how: "How it works", record: "One project", look: "First look", who: "Who it is for", faq: "Questions" },
  hero: {
    lines: ["Build to code.", "Price to market.", "Pay on proof."], soon: "Coming soon to Saudi Arabia",
    text: "Bonatech AI checks your drawings against the Saudi Building Code, prices the BOQ against the Saudi market, and releases payments only when the work is verified on site.",
    email: "Your work email", badEmail: "Enter an email like name@company.sa", points: ["Free to join", "Private", "No spam"],
    model: "A finished tower at dusk. While you scroll, the facade, the floors and the frame come apart until only a gold drawing is left.",
  },
  story: [
    { id: "audit", title: "Blueprint audit", text: "What needs attention, marked on your drawing." },
    { id: "code", title: "SBC compliance", text: "Ready for the Saudi Building Code before you build." },
    { id: "contracts", title: "Smart contracts", text: "Payment moves when the work is proven." },
  ],
  labels: { exit: ["Banquet hall", "Needs a second exit", "Second exit added"], ramp: ["Stair", "Steps too high", "Fixed"], wc: ["Washroom", "Space too small", "Fixed"], delivery: ["Waiting for proof", "Work proven"] },
  turn: { title: "It all starts with the drawing.", text: "So that is where Bonatech AI starts too." },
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
      { id: "price", title: "A BOQ priced against the Saudi market", text: "Get the Bill of Quantities from your drawings, matched to local supplier prices. Swap materials and watch the cost update. The target is 15 to 20% savings.", points: ["BOQ taken from your drawings", "Local supplier prices", "Smart material swaps"], tag: ["Lobby floor", "Marble, over budget", "Porcelain, on budget"], alt: "3D model of stacked steel, cement, blocks, stone and timber. The stone stack is swapped and drops below the gold budget line." },
      { id: "parts", title: "CNC-ready parts with a QR passport", text: "Approved designs become manufacturing-ready parts and cutting files for partner factories. Every part gets a QR material passport for its whole life.", points: ["Parts and cutting files", "Sent to partner factories", "QR passport for every part"], tag: ["Guest room wardrobe", "Cutting the parts", "11 parts, 11 QR codes"], alt: "3D model of a cutting table. Wardrobe parts lift off the board, each with a QR code, and join into a finished wardrobe." },
      { id: "pay", title: "Pay on proof, not on paperwork", text: "Client funds wait in escrow. They go to the factory only after the QR codes on delivered parts and the site quality check are verified.", points: ["Funds held until verified", "QR check on every delivered part", "Release with a one-time code"], tag: ["Payment", "Held in escrow", "Released to the factory"], alt: "3D model of a vault. Delivered crates are scanned, two locks turn green, the door opens and gold coins move to the factory." },
    ],
  },
  record: {
    title: "One project, one clear record", text: "This is how one project will look on the platform: the code check, the price, the parts and the payment in one place.", name: "Al Nakheel Residential Tower", note: "Sample project. These are not real results.",
    check: { title: "Code check", score: "92", label: "of 100", rows: [["Critical", 3, "bad"], ["Warnings", 7, "warn"], ["Passed", 1274, "good"]], report: "Ready as a PDF report" },
    swap: { title: "Swap a material, see the cost", text: "Try it: pick another floor for the lobby.", options: [["Imported marble", 100], ["Local marble", 91], ["Porcelain", 83]], usual: "The usual way", ours: "With this floor", under: "{n}% lower", over: "Same cost" },
    match: { title: "Price match", item: "Rebar, 16 mm", price: "SAR 2,740", unit: "per tonne", text: "6 suppliers compared" },
    pay: { title: "Milestone 3, facade", steps: ["Parts delivered", "QR codes verified", "Site quality check"], amount: "SAR 535,000", released: "Released to the factory" },
    passport: { title: "Material passport", text: "Scan a part to see where it came from.", rows: [["Part", "Facade panel P-118"], ["Material", "Riyadh limestone"], ["Made by", "Partner factory, Riyadh"]] },
    after: { title: "After handover", text: "Hotels and property managers follow the condition of every part and plan maintenance on a digital twin." },
    files: { title: "Files it reads", items: ["DWG", "PDF", "RVT"] }, codes: { title: "Checks planned at launch", items: ["SBC 201 building code", "SBC 801 fire safety", "Mostadam sustainability"] },
  },
  who: {
    title: "Built for the people who build Saudi Arabia",
    items: [
      { id: "offices", title: "Engineering offices", text: "Catch code issues before you submit, and send clients a clear report." },
      { id: "contractors", title: "Contractors and fit-out firms", text: "Price faster against the real market, and get paid when work is proven." },
      { id: "factories", title: "Factories and workshops", text: "Receive CNC-ready files and payments that are secured before you cut." },
      { id: "developers", title: "Developers and owners", text: "See every project from drawing to handover in one place." },
      { id: "hotels", title: "Hotels and property managers", text: "Know every part of the building after handover, and plan maintenance in time." },
    ],
  },
  look: { title: "Built in Arabic, not translated", text: "Every screen works right-to-left in Arabic and in English, so your whole team can use it.", hint: "Drag to switch the language. Prototype screen with a sample hotel.", alt: ["Floor plan of a sample hotel with marked findings, in English", "The same floor plan in Arabic"], handle: "Show more English or more Arabic" },
  rising: { lines: ["It starts as a drawing.", "It rises floor by floor.", "Be there when the doors open."] },
  faq: {
    title: "Questions", more: "Did not find it? Ask the assistant, or tick the call option in the form.", ask: "Ask the assistant",
    groups: [
      { title: "The platform", items: [
        { q: "What is Bonatech AI?", a: "An AI platform for construction in Saudi Arabia. It checks drawings against the Saudi Building Code, prices the BOQ against the local market, prepares parts for the factory, and holds payments until the work is proven." },
        { q: "Is Bonatech AI available now?", a: "Not yet. We are in pre-launch while licensing is completed. Waitlist members get early access first." },
        { q: "Who is it for?", a: "Engineering offices, architects and consultants, contractors and fit-out firms, factories, developers, and the teams that run hotels and buildings." },
        { q: "Does it support Arabic?", a: "Yes. Every screen works in Arabic and in English." },
        { q: "Is it a website or a mobile app?", a: "It is a web platform. It will open in the browser on a computer, tablet or phone." },
      ] },
      { title: "Drawings and codes", items: [
        { q: "Which files can I upload?", a: "DWG, PDF and Revit (RVT). You will drop the file into the browser and watch the scan." },
        { q: "Which codes will it check?", a: "Planned at launch: the Saudi Building Code SBC 201, SBC 801 for fire protection and Civil Defense requirements, and the Mostadam sustainability rating." },
        { q: "What do I get after a check?", a: "Every issue, including spaces that clash, is pinned on the floor plan with the rule, the measured value and a suggested fix. You can download the result as a PDF report for your client." },
        { q: "Does it replace approval from the authorities?", a: "No. It helps you find problems before you submit. Your engineer and the authorities still make the final decision." },
      ] },
      { title: "Prices and materials", items: [
        { q: "How is the BOQ made?", a: "The quantities come from your drawings and are sorted by category. Each line is then matched with prices from local suppliers in Saudi Arabia." },
        { q: "Can I change a material?", a: "Yes. Swap one marble or finish for another and the cost updates at once, so you can compare before you decide." },
        { q: "How much can I save?", a: "The target is 15 to 20% compared with the usual way. It is a target, not a promise. The real figure depends on your project." },
      ] },
      { title: "Factory and payment", items: [
        { q: "What does CNC-ready mean?", a: "An approved design is split into parts. The platform prepares the cutting sheets and machine files, and sends them to a partner factory. You will be able to follow the status of each order." },
        { q: "What is the QR material passport?", a: "Every part gets its own QR code. Scan it to see its origin, its material quality and its history." },
        { q: "How will payments work?", a: "The client's money waits in escrow. It goes to the factory only after the QR codes and the site quality check are verified. This opens after licensing is complete." },
        { q: "What happens after handover?", a: "The record stays with the building. Hotels and property managers will be able to follow the condition of parts and plan maintenance on a digital twin." },
      ] },
      { title: "Joining", items: [
        { q: "Does it cost anything to join?", a: "No. Joining is free, and we do not take any payments at this stage." },
        { q: "What will it cost after launch?", a: "Prices are not published yet. The plan is monthly and yearly subscriptions for offices, and single reports for large projects. Waitlist members will hear first." },
        { q: "What happens to my details?", a: "We use them only to contact you about Bonatech AI. We never sell them. You can unsubscribe or ask us to delete them at any time." },
      ] },
    ],
  },
  assistant: {
    open: "Ask the Bonatech assistant", short: "Ask", name: "Bonatech assistant", sub: "Answers about Bonatech AI", hello: "Hello. Ask me anything about Bonatech AI: the code check, prices, factory parts, payments or the waitlist.",
    input: "Type your question", send: "Send", again: "Start again", unknown: "I do not have an answer for that. I only know Bonatech AI. Try one of these, or join the waitlist and tick the call option.", note: "Automatic answers. Please do not type private details.", show: "Show me",
    starters: ["What does Bonatech AI do?", "Which codes will it check?", "How will payments work?", "When does it launch?"],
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
  footer: { title: "Ready to build smarter?", text: "Join the waitlist for free early access. Be among the first engineering offices and contractors to use Bonatech AI.", line: "From the first drawing to the last payment. AI-powered construction compliance and pricing for Saudi Arabia.", status: "Pre-launch: not yet commercially available.", rights: "Bonatech AI, Saudi Arabia", page: "On this page", legal: "Your data", settings: "Language and theme", top: "Back to top" },
};
