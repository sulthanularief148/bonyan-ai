import { Icon } from "../Icons";

const items: [string, string][] = [
  ["building", "المكاتب الهندسية"],
  ["shield", "كود البناء SBC 201"],
  ["home", "المقاولون والتشطيبات"],
  ["shield", "كود الحريق SBC 801"],
  ["factory", "المصانع والورش"],
  ["spark", "استدامة مستدام"],
  ["chart", "المطورون والملاك"],
  ["globe", "عربي وإنجليزي"],
  ["upload", "DWG · PDF · Revit"],
];

export default function TrustStripAr() {
  const row = (hidden: boolean) => (
    <div className="marquee-track" aria-hidden={hidden || undefined}>
      {items.map(([i, l]) => (
        <span key={l} className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-line bg-white/70 px-4 py-2.5 text-[14.5px] font-medium text-text2">
          <Icon name={i} size={16} className="text-gold" />
          {l}
        </span>
      ))}
    </div>
  );
  return (
    <section className="relative border-y border-line bg-white/40 py-7" aria-label="لمن Bonatech AI وماذا يفحص">
      <p className="mb-5 text-center text-[13px] font-medium text-muted">منصة واحدة لكل من يبني في المملكة العربية السعودية</p>
      <div className="marquee">{row(false)}{row(true)}</div>
    </section>
  );
}
