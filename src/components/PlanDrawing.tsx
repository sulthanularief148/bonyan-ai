"use client";
import { useRef } from "react";
import { useMotion, useScrub } from "@/lib/scroll";
import { DOORS, PLAN, ROOMS } from "@/three/plan";

/** The hotel plan from the top of the page, drawn line by line beside the form. */
export function PlanDrawing() {
  const svg = useRef<SVGSVGElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const on = useMotion();
  useScrub(box, on, (p) => svg.current?.style.setProperty("--draw", p.toFixed(3)), "pass");
  return (
    <div ref={box} aria-hidden>
      <svg ref={svg} viewBox="-0.6 -0.6 43.2 25.2" className="block w-full text-gold" fill="none" stroke="currentColor" strokeWidth="0.13">
        <path d={`M0 0H${PLAN.w}V${PLAN.d}H0Z`} pathLength={1} className="draw" strokeWidth="0.34" />
        {ROOMS.map((r, i) => <path key={r.id} d={`M${r.x} ${r.y}h${r.w}v${r.h}h${-r.w}z`} pathLength={1} className="draw" style={{ "--n": i * 0.4 } as React.CSSProperties} />)}
        {DOORS.map((d, i) => { const w = d.to - d.from; return <path key={i} d={d.along === "h" ? `M${d.from} ${d.at}v${w}a${w} ${w} 0 0 0 ${w} ${-w}` : `M${d.at} ${d.from}h${w}a${w} ${w} 0 0 1 ${-w} ${w}`} pathLength={1} className="draw text-ivory" style={{ "--n": 3 + i * 0.25 } as React.CSSProperties} />; })}
        {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={24.5 + (i % 6) * 3} cy={2.6 + Math.floor(i / 6) * 3.2} r={0.75} pathLength={1} className="draw" style={{ "--n": 4 + i * 0.12 } as React.CSSProperties} />)}
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M1 ${12 + i * 0.5}h2.4`} pathLength={1} className="draw" style={{ "--n": 4 + i * 0.1 } as React.CSSProperties} />)}
      </svg>
    </div>
  );
}
