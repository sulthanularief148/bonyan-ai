"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/content";
import { load, onPicture, paint, shapeFor, type Shape } from "@/lib/film";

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
  const shape = useRef<Shape>("wide");
  const [ready, setReady] = useState(false);
  const draw = useCallback(() => {
    const ctx = canvas.current?.getContext("2d", { alpha: false });
    if (ctx && paint(ctx, shape.current, now.current)) setReady(true);
  }, []);
  useEffect(() => {
    const el = canvas.current;
    if (!on || !el) return;
    const size = () => {
      const { clientWidth: w, clientHeight: h } = el;
      if (!w || !h) return;
      const k = Math.min(window.devicePixelRatio, 1.5, 1920 / Math.max(w, h));
      shape.current = shapeFor(w, h);
      el.width = Math.round(w * k); el.height = Math.round(h * k);
      load(shape.current); draw();
    };
    // Starts loading a little before the film comes into view.
    const near = new IntersectionObserver(([e]) => { if (e!.isIntersecting) { near.disconnect(); size(); sizes.observe(el); } }, { rootMargin: "150% 0px" });
    const sizes = new ResizeObserver(size);
    near.observe(el);
    const stop = onPicture(draw);
    return () => { near.disconnect(); sizes.disconnect(); stop(); };
  }, [on, draw]);
  const show = useCallback((t: number) => { 
    // At the very end the sharper still picture behind the canvas is shown.
    if (canvas.current) canvas.current.style.visibility = t > 0.996 ? "hidden" : "visible";
    if (t !== now.current) { now.current = t; draw(); }
   }, [draw]);
  return { canvas, show, ready };
}

export const mirror = (locale: Locale) => (locale === "ar" ? "lg:-scale-x-100" : "");
