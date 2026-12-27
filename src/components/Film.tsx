"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/content";
import { paint, reelFor, shapeFor } from "@/lib/film";

/** The still picture: shown before the film is loaded, without scripts, and when motion is off. */
export function Still({ eager = false }: { eager?: boolean }) {
  return (
    <picture>
      <source media="(max-aspect-ratio: 19/20)" srcSet="/film/end-tall.webp" />
      <img src="/film/end-wide.webp" alt="" fetchPriority={eager ? "high" : "auto"} loading={eager ? "eager" : "lazy"} className="size-full object-cover object-[50%_40%]" />
    </picture>
  );
}

/** A canvas that shows the film. The parent moves it with the returned `show`. In Arabic the picture is mirrored, so the text has room on the right. */
export function useFilm(on: boolean) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const now = useRef(1);
  const reel = useRef<ReturnType<typeof reelFor> | null>(null);
  const seen = useRef(false);
  const [ready, setReady] = useState(false);
  const draw = useCallback(() => {
    const el = canvas.current;
    if (!el || !reel.current || !seen.current) return;
    const ctx = el.getContext("2d", { alpha: false });
    if (ctx && paint(ctx, reel.current, now.current)) setReady(true);
  }, []);
  useEffect(() => {
    const el = canvas.current;
    if (!on || !el) return;
    const size = () => {
      const { clientWidth: w, clientHeight: h } = el;
      if (!w || !h) return;
      const k = Math.min(window.devicePixelRatio, 1.6, 1600 / Math.max(w, h));
      const next = reelFor(shapeFor(w, h));
      if (next !== reel.current) { reel.current?.listeners.delete(draw); reel.current = next; next.listeners.add(draw); next.load(); }
      if (el.width !== Math.round(w * k) || el.height !== Math.round(h * k)) { el.width = Math.round(w * k); el.height = Math.round(h * k); }
      draw();
    };
    const sizes = new ResizeObserver(size);
    // Starts loading a little before the film comes into view, and draws only while it is near.
    const near = new IntersectionObserver(([e]) => { seen.current = e!.isIntersecting; if (e!.isIntersecting) { sizes.observe(el); size(); } }, { rootMargin: "100% 0px" });
    near.observe(el);
    return () => { near.disconnect(); sizes.disconnect(); reel.current?.listeners.delete(draw); reel.current = null; };
  }, [on, draw]);
  const show = useCallback((t: number) => {
    // At the very end the canvas gives way to the sharper still picture behind it.
    if (canvas.current) canvas.current.style.opacity = String(Math.min(1, Math.max(0, (0.998 - t) / 0.02)));
    if (t !== now.current) { now.current = t; draw(); }
  }, [draw]);
  return { canvas, show, ready };
}

export const mirror = (locale: Locale) => (locale === "ar" ? "lg:-scale-x-100" : "");
