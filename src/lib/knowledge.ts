import { href, SITE, type Locale } from "@/content";

/**
 * What the assistant knows. Answers come from the questions on the page, so the page and the assistant never disagree.
 * It never quotes a price and never guesses: without a good match it says so.
 */
export interface Reply { text: string; sure: boolean; show?: { id: string; label: string }; next: string[] }
type Section = "how" | "record" | "look" | "who" | "faq" | "waitlist" | "privacy";
interface Topic { faq?: [group: number, item: number]; en?: string; ar?: string; keys: string; show?: Section }

const TOPICS: Topic[] = [
  { faq: [0, 0], show: "how", keys: "what is bonatech|what does bonatech|what do you do|about bonatech|bonatech ai|who are you|explain|overview|platform|how does it work|how it works|features|ما هي بوناتك|ماذا تفعل|من انتم|ما هو بوناتك|كيف تعمل|فكره المنصه|المميزات|عن بوناتك" },
  { faq: [0, 1], show: "waitlist", keys: "when|launch|available|release|live|ready|start using|early access|licence|license|licensing|coming soon|متي|تنطلق|الاطلاق|متاح|الوصول المبكر|ترخيص|التراخيص|قريبا" },
  { faq: [0, 2], show: "who", keys: "who is it for|for whom|architect|engineer|engineering office|contractor|fit-out|developer|consultant|hotel|property manager|owner|لمن|مهندس|مقاول|مطور|مكتب هندسي|مكاتب|استشاري|فندق|فنادق|مدير عقارات|الملاك" },
  { faq: [0, 3], show: "look", keys: "arabic|english|language|rtl|right to left|translate|اللغه|عربي|العربيه|انجليزي|الانجليزيه|لغات" },
  { faq: [0, 4], keys: "mobile app|app|android|ios|iphone|phone app|web platform|desktop|download|browser|تطبيق|جوال|هاتف|اندرويد|ايفون|متصفح|تحميل" },
  { faq: [1, 0], show: "how", keys: "file|files|upload|dwg|pdf|rvt|revit|autocad|cad|bim|drag and drop|format|ملف|ملفات|رفع|اتوكاد|ريفيت|صيغه|الصيغ" },
  { faq: [1, 1], show: "record", keys: "code|codes|sbc|sbc 201|sbc 801|building code|fire|fire safety|civil defense|civil defence|mostadam|sustainability|compliance|audit|check|checks|كود|اكواد|حريق|الحريق|الدفاع المدني|مستدام|استدامه|امتثال|فحص|تدقيق" },
  { faq: [1, 2], show: "record", keys: "report|pdf report|result|after a check|red flag|red flags|issues|findings|clash|fix|scan|تقرير|نتيجه|ملاحظات|مخالفات|بعد الفحص|تعارض" },
  { faq: [1, 3], keys: "approved|approved by|is it approved|accepted by|certified|replace engineer|replace|approval|permit|municipality|authority|authorities|balady|official|guarantee|تغني|معتمد|معتمده|اعتماد|موافقه|رخصه بناء|البلديه|بلدي|الجهات|ضمان الموافقه|رسمي" },
  { faq: [2, 0], show: "how", keys: "boq|bill of quantities|quantities|quantity|supplier|suppliers|market price|pricing the boq|estimate|cost estimate|جدول الكميات|كميات|مورد|موردين|اسعار السوق|تسعير" },
  { faq: [2, 1], show: "record", keys: "swap|material|materials|marble|finish|finishes|alternative|porcelain|change a material|value engineering|ماده|مواد|رخام|تشطيب|بديل|بدائل|تبديل" },
  { faq: [2, 2], show: "record", keys: "save|saving|savings|cheaper|15%|20%|percent|roi|توفير|اوفر|وفر|نسبه|ارخص" },
  { faq: [3, 0], show: "how", keys: "cnc|factory|factories|manufacturing|cutting|cutting sheet|parts|disassembly|fabrication|production|مصنع|مصانع|تصنيع|قص|قطع|انتاج|ورشه" },
  { faq: [3, 1], show: "record", keys: "qr|passport|material passport|origin|trace|tracking|جواز|جواز المواد|رمز|مصدر|تتبع" },
  { faq: [3, 2], show: "how", keys: "ادفع|ادفع للمصنع|payment|payments|pay|escrow|smart contract|smart contracts|contract|money|release|milestone|milestones|dispute|bank|دفع|دفعه|دفعات|الدفعات|ضمان|حساب ضمان|عقد|عقود|العقود الذكيه|اموال|مرحله|مراحل|نزاع" },
  { faq: [3, 3], show: "record", keys: "after handover|handover|digital twin|maintenance|lifecycle|asset|assets|facility|بعد التسليم|التسليم|توام رقمي|التوام الرقمي|صيانه|دوره الحياه|اصول" },
  { faq: [4, 0], show: "waitlist", keys: "join|sign up|signup|register|free|waitlist|cost to join|انضم|الانضمام|تسجيل|سجل|مجاني|مجانا|قائمه الانتظار" },
  { faq: [4, 1], show: "waitlist", keys: "price|prices|pricing|cost|how much|fee|fees|subscription|plan|plans|commission|charge|expensive|سعر|الاسعار|تكلفه|كم|اشتراك|رسوم|عموله|باقات|باقه" },
  { faq: [4, 2], show: "privacy", keys: "my data|my details|data|privacy|private|spam|unsubscribe|delete my|personal|بياناتي|بيانات|خصوصيه|الغاء الاشتراك|حذف|مزعجه" },
  { show: "waitlist", keys: "contact|email address|phone number|call me|talk to|speak|human|person|team|meeting|demo|support|whatsapp|تواصل|اتصل|اتصال|رقم|واتساب|موظف|شخص|الفريق|اجتماع|عرض تجريبي|دعم",
    en: "The best way to reach the team is the waitlist form. After you sign up, tick the 15-minute call option and the team can write to you.", ar: "أفضل طريقة للتواصل مع الفريق هي نموذج قائمة الانتظار. بعد التسجيل، اختر خيار المكالمة لمدة 15 دقيقة ليتواصل معك الفريق." },
  { show: "privacy", keys: "data safe|is my data safe|secure|security|safe|confidential|hosting|server|where is my data stored|drawings safe|nda|امان|امن|سريه|استضافه|خادم|اين تحفظ",
    en: "This site only collects what you type in the waitlist form. No project files are uploaded or stored today, because the platform is not open yet. The privacy page explains how your details are used.", ar: "يجمع هذا الموقع فقط ما تكتبه في نموذج قائمة الانتظار. لا تُرفع أو تُحفظ أي ملفات مشاريع اليوم لأن المنصة لم تُفتح بعد. توضح صفحة الخصوصية كيف نستخدم بياناتك." },
  { show: "record", keys: "sample|example|real project|al nakheel|case study|proof|clients|reviews|مثال|تجريبي|برج النخيل|عملاء|مشاريع سابقه|نماذج",
    en: "Everything on this page uses sample data, such as Al Nakheel Residential Tower. Bonatech AI is in development, so there are no real customer results to show yet.", ar: "كل ما في هذه الصفحة بيانات تجريبية، مثل برج النخيل السكني. بوناتك قيد التطوير، لذلك لا توجد نتائج عملاء حقيقية بعد." },
  { keys: "where|location|country|saudi|riyadh|jeddah|gcc|uae|dubai|اين|موقعكم|السعوديه|الرياض|جده|الخليج|الامارات",
    en: "Bonatech AI is being built for construction in Saudi Arabia. Other countries are not announced.", ar: "تُبنى بوناتك لقطاع البناء في السعودية. ولم يُعلن عن دول أخرى." },
  { keys: "hi|hello|hey|salam|assalamu alaikum|good morning|good evening|مرحبا|اهلا|السلام عليكم|سلام|صباح الخير|مساء الخير",
    en: "Hello. What would you like to know about Bonatech AI?", ar: "أهلاً بك. ماذا تود أن تعرف عن بوناتك؟" },
  { show: "waitlist", keys: "thanks|thank you|great|ok|okay|bye|شكرا|ممتاز|تمام|مع السلامه",
    en: "You are welcome. If you would like early access, the waitlist takes about a minute.", ar: "على الرحب والسعة. إذا أردت الوصول المبكر، فالتسجيل في القائمة يستغرق نحو دقيقة." },
];

const clean = (text: string) => ` ${text.toLowerCase().normalize("NFKC").replace(/[\u064b-\u0652\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/[^\p{L}\p{N}%.-]+/gu, " ").replace(/\.(?=\s|$)/g, "").trim()} `;
/** Arabic joins small words to the front of a word, so Arabic keys may start inside one. Latin keys match whole words, with an optional s. */
const has = (text: string, key: string) => (/[\u0600-\u06ff]/.test(key) ? new RegExp(`(^|\\s)[وفبلك]?(ال|لل)?${key}`).test(text) : text.includes(` ${key} `) || text.includes(` ${key}s `));

const answerOf = (t: Topic, locale: Locale) => (t.faq ? SITE[locale].faq.groups[t.faq[0]]!.items[t.faq[1]]!.a : t[locale]!);
const questionOf = (t: Topic, locale: Locale) => (t.faq ? SITE[locale].faq.groups[t.faq[0]]!.items[t.faq[1]]!.q : undefined);

export function link(section: Section, locale: Locale) {
  const { nav, ui, form } = SITE[locale];
  if (section === "privacy") return { id: href(locale, "privacy"), label: form.consentLink };
  return { id: `${href(locale)}#${section}`, label: section === "waitlist" ? ui.join : nav[section] };
}

export function answer(question: string, locale: Locale): Reply {
  const text = clean(question);
  // Longer keys say more about the question than short ones, so they count for more.
  const scored = TOPICS.map((topic) => {
    const same = questionOf(topic, locale);
    if (same && clean(same) === text) return { topic, score: 1000 };
    return { topic, score: topic.keys.split("|").reduce((sum, key) => (has(text, clean(key).trim()) ? sum + 2 + key.length * 0.6 + key.split(" ").length * 3 : sum), 0) };
  }).sort((a, b) => b.score - a.score);
  const [best, second] = scored;
  const { assistant } = SITE[locale];
  if (!best || best.score < 5) return { text: assistant.unknown, sure: false, next: assistant.starters };
  const near = [second!, scored[2]!].map((x) => x.score > 5 && questionOf(x.topic, locale)).filter((x): x is string => !!x);
  const group = best.topic.faq ? SITE[locale].faq.groups[best.topic.faq[0]]!.items.map((x) => x.q) : assistant.starters;
  const own = questionOf(best.topic, locale);
  const next = [...new Set([...near, ...group, ...assistant.starters])].filter((q) => q !== own && clean(q) !== text).slice(0, 2);
  // A long question that touches only one small word may need a freer answer.
  return { text: answerOf(best.topic, locale), sure: best.score >= 7, next, ...(best.topic.show ? { show: link(best.topic.show, locale) } : {}) };
}

/** The same facts as plain text, for the optional AI service. */
export function facts(locale: Locale): string {
  const s = SITE[locale];
  return [
    s.hero.text, `${s.hero.soon}. ${s.footer.status}`,
    ...s.problems.items.map((x) => `${x.title}: ${x.text} ${x.fix}`),
    ...s.line.stations.map((x) => `${x.title}: ${x.text} ${x.points.join(". ")}`),
    ...s.who.items.map((x) => `${x.title}: ${x.text}`),
    ...s.faq.groups.flatMap((g) => g.items.map((x) => `${x.q} ${x.a}`)),
    ...TOPICS.filter((t) => !t.faq).map((t) => t[locale]!),
  ].join("\n");
}
