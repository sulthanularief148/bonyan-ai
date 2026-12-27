"use client";
import { useEffect, useRef, useState, type RefObject } from "react";

/** The scroll scenes run only when the visitor allows motion and the window is tall enough. Same rule as the `pin` variant in globals.css. */
const MOTION = "(prefers-reduced-motion: no-preference) and (min-height: 600px)";
export const part = (value: number, from: number, to: number) => Math.min(1, Math.max(0, (value - from) / (to - from)));
export const smooth = (t: number) => t * t * (3 - 2 * t);

/** True while scenes may run. False on the server, so the page is complete without scripts. */
export function useMotion(extra = ""): boolean {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const query = window.matchMedia(extra ? `${MOTION} and ${extra}` : MOTION);
    const read = () => setOn(query.matches);
    read();
    query.addEventListener("change", read);
    return () => query.removeEventListener("change", read);
  }, [extra]);
  return on;
}

/**
 * Follows the scroll through one section and calls `draw` with a softened position.
 * "pin": 0 when the section's top meets the window's top, 1 when its end meets the window's end.
 * "pass": 0 when the section starts to appear, 1 when its middle reaches the middle of the window.
 */
export function useScrub(section: RefObject<HTMLElement | null>, on: boolean, draw: (p: number) => void, mode: "pin" | "pass" = "pin") {
  const latest = useRef(draw);
  useEffect(() => { latest.current = draw; });
  useEffect(() => {
    const el = section.current;
    if (!on || !el) return;
    let [raf, now, last, first] = [0, 0, 0, true];
    const read = () => {
      const r = el.getBoundingClientRect();
      const h = window.innerHeight;
      return mode === "pin" ? part(-r.top, 0, Math.max(1, r.height - h)) : part(h - r.top, 0, h / 2 + Math.min(r.height, h) / 2);
    };
    const tick = (time: number) => {
      raf = 0;
      const target = read();
      const dt = last ? Math.min(0.05, (time - last) / 1000) : 0.016;
      last = time;
      now = first || Math.abs(target - now) < 0.0004 ? target : now + (target - now) * (1 - Math.exp(-dt * 11));
      first = false;
      latest.current(now);
      if (now !== target) wake(); else last = 0;
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };
    wake();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", wake); window.removeEventListener("resize", wake); };
  }, [section, on, mode]);
}

/** Fades one text in and out: it is fully there from b to c. Moves it a little, so the change has a direction. */
export function beat(el: HTMLElement | null, p: number, a: number, b: number, c: number, d: number) {
  if (!el) return;
  const [into, out] = [a === b ? Number(p >= a) : smooth(part(p, a, b)), c === d ? 0 : smooth(part(p, c, d))];
  const seen = into * (1 - out);
  el.style.opacity = seen.toFixed(3);
  el.style.transform = `translateY(${((1 - into) * 36 - out * 36).toFixed(1)}px)`;
  el.style.pointerEvents = seen > 0.6 ? "auto" : "none";
}
