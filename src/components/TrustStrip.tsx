import { Icon } from "./Icons";

const items: [string, string][] = [
  ["building", "Engineering offices"],
  ["shield", "SBC 201 building code"],
  ["home", "Contractors & fit-out"],
  ["shield", "SBC 801 fire safety"],
  ["factory", "Factories & workshops"],
  ["spark", "Mostadam sustainability"],
  ["chart", "Developers & owners"],
  ["globe", "Arabic & English"],
  ["upload", "DWG · PDF · Revit"],
];

export default function TrustStrip() {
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
    <section className="relative border-y border-line bg-white/40 py-7" aria-label="Who Bonatech AI is for and what it checks">
      <p className="mb-5 text-center text-[13px] font-medium text-muted">One platform for everyone who builds in Saudi Arabia</p>
      <div className="marquee">{row(false)}{row(true)}</div>
    </section>
  );
}
