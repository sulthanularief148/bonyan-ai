/**
 * The film: a drawing becomes a finished tower. The pictures are rendered with Blender (see film/README.md).
 * t = 0 is the drawing, t = 1 the tower at dusk. The opening plays it backwards, the end of the page plays it forwards.
 */
export type Shape = "wide" | "tall";
export const FRAMES: Record<Shape, number> = { wide: 72, tall: 60 };
export const frameUrl = (shape: Shape, i: number) => `/film/${shape}/${String(i).padStart(2, "0")}.webp`;
export const shapeFor = (w: number, h: number): Shape => (w / h < 0.95 ? "tall" : "wide");

interface Reel { pictures: (HTMLImageElement | undefined)[]; started: boolean }
const reels: Record<Shape, Reel> = { wide: { pictures: [], started: false }, tall: { pictures: [], started: false } };
const listeners = new Set<() => void>();
export const onPicture = (f: () => void) => { listeners.add(f); return () => { listeners.delete(f); }; };

/** Loads the last picture first, then a rough set, then the ones in between, six at a time. */
export function load(shape: Shape) {
  const reel = reels[shape];
  if (reel.started) return;
  reel.started = true;
  const n = FRAMES[shape];
  const order: number[] = [];
  for (const step of [n - 1, 16, 8, 4, 2, 1]) for (let i = n - 1; i >= 0; i -= step) if (!order.includes(i)) order.push(i);
  const next = () => {
    const i = order.shift();
    if (i === undefined) return;
    const img = new Image();
    img.decoding = "async";
    img.onload = () => { reel.pictures[i] = img; listeners.forEach((f) => f()); next(); };
    img.onerror = next;
    img.src = frameUrl(shape, i);
  };
  for (let k = 0; k < 6; k++) next();
}

/** Draws moment t so that it covers the canvas. Between two pictures it blends them. Returns false while nothing is loaded. */
export function paint(ctx: CanvasRenderingContext2D, shape: Shape, t: number): boolean {
  const { pictures } = reels[shape];
  const at = Math.min(1, Math.max(0, t)) * (FRAMES[shape] - 1);
  let [a, b] = [Math.floor(at), Math.ceil(at)];
  while (a >= 0 && !pictures[a]) a--;
  while (b < FRAMES[shape] && !pictures[b]) b++;
  const [low, high] = [pictures[a], pictures[b]];
  const base = low ?? high;
  if (!base) return false;
  const { width: W, height: H } = ctx.canvas;
  const cover = (img: HTMLImageElement) => { const k = Math.max(W / img.naturalWidth, H / img.naturalHeight); const [w, h] = [img.naturalWidth * k, img.naturalHeight * k]; ctx.drawImage(img, (W - w) / 2, (H - h) * 0.4, w, h); };
  ctx.globalAlpha = 1;
  cover(base);
  if (low && high && b > a) { const mix = (at - a) / (b - a); if (mix > 0.02) { ctx.globalAlpha = mix; cover(high); ctx.globalAlpha = 1; } }
  // Have the next pictures decoded before they are needed.
  for (const i of [a - 1, a - 2, b + 1, b + 2]) pictures[i]?.decode?.().catch(() => {});
  return true;
}
