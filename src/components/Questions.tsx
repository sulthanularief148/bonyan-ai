import { Plus } from "lucide-react";
import type { QA } from "@/content/types";

export function Questions({ items }: { items: QA[] }) {
  return (
    <div>
      {items.map((x) => (
        <details key={x.q} className="group border-t border-line-strong last:border-b">
          <summary className="flex min-h-16 list-none items-center justify-between gap-6 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">{x.q}<Plus size={22} className="shrink-0 text-gold-deep transition-transform group-open:rotate-45" aria-hidden /></summary>
          <p className="max-w-2xl pb-6 text-slate">{x.a}</p>
        </details>
      ))}
    </div>
  );
}
