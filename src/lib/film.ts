/**
 * The film: a drawing becomes a finished tower. The pictures are rendered with Blender (see film/README.md).
 * t = 0 is the drawing, t = 1 the tower at dusk. The opening plays it backwards, the end of the page plays it forwards.
 */
export type Shape = "wide" | "tall";
export const FRAMES: Record<Shape, number> = { wide: 143, tall: 143 };
const url = (shape: Shape, i: number) => `/film/${shape}/${String(i).padStart(3, "0")}.webp`;
export const shapeFor = (w: number, h: number): Shape => (w / h < 0.95 ? "tall" : "wide");

/** Pictures kept ready for drawing on each side of the current one. All others stay as small files, so a phone never holds the whole film. */
const AHEAD = 14;
const BEHIND = 6;

class Reel {
  private files: (Blob | undefined)[] = [];
  private ready = new Map<number, ImageBitmap>();
  private busy = new Set<number>();
  private started = false;
  private at = -1;
  private forward = true;
  /** Called when a picture near the current moment becomes ready. */
  readonly listeners = new Set<() => void>();
  constructor(private shape: Shape) {}

  /** Loads the end first, then a rough set, then the pictures in between, six at a time. */
  load() {
    if (this.started) return;
    this.started = true;
    const n = FRAMES[this.shape];
    const order = new Set<number>();
    for (const step of [n - 1, 16, 8, 4, 2, 1]) for (let i = n - 1; i >= 0; i -= step) order.add(i);
    const line = [...order];
    const next = async (): Promise<void> => {
      const i = line.shift();
      if (i === undefined) return;
      try { const r = await fetch(url(this.shape, i)); if (r.ok) { this.files[i] = await r.blob(); this.prepare(); } } catch { /* a missing picture is skipped */ }
      return next();
    };
    for (let k = 0; k < 6; k++) void next();
  }

  /** Decodes the pictures around the current one away from the main thread, nearest first, and lets go of the others. */
  private prepare() {
    if (this.at < 0) return;
    const [back, front] = this.forward ? [BEHIND, AHEAD] : [AHEAD, BEHIND];
    for (const [i, picture] of this.ready) if (i < this.at - back - 4 || i > this.at + front + 4) { picture.close(); this.ready.delete(i); }
    for (let d = 0; d <= AHEAD && this.busy.size < 4; d++) for (const i of d ? [this.at + d, this.at - d] : [this.at]) {
      if (i < this.at - back || i > this.at + front || this.ready.has(i) || this.busy.has(i) || !this.files[i]) continue;
      this.busy.add(i);
      createImageBitmap(this.files[i]!).then((picture) => { this.ready.set(i, picture); if (Math.abs(i - this.at) < 3) this.listeners.forEach((f) => f()); }).catch(() => {}).finally(() => { this.busy.delete(i); this.prepare(); });
    }
  }

  /** The pictures for moment t: the nearest one, and its neighbour with a share when both are ready. */
  look(t: number): [ImageBitmap, ImageBitmap | undefined, number] | null {
    const exact = Math.min(1, Math.max(0, t)) * (FRAMES[this.shape] - 1);
    const at = Math.round(exact);
    if (at !== this.at) { this.forward = at > this.at; this.at = at; this.prepare(); }
    const a = Math.floor(exact);
    const [low, high] = [this.ready.get(a), this.ready.get(a + 1)];
    if (low && high) return [low, high, exact - a];
    let best = -1;
    for (const i of this.ready.keys()) if (best < 0 || Math.abs(i - exact) < Math.abs(best - exact)) best = i;
    return best < 0 ? null : [this.ready.get(best)!, undefined, 0];
  }
}
const reels: Partial<Record<Shape, Reel>> = {};
export const reelFor = (shape: Shape) => (reels[shape] ??= new Reel(shape));

/** Draws moment t so that it covers the canvas. Returns false while nothing is ready. */
export function paint(ctx: CanvasRenderingContext2D, reel: Reel, t: number): boolean {
  const found = reel.look(t);
  if (!found) return false;
  const { width: W, height: H } = ctx.canvas;
  const [first, second, share] = found;
  const k = Math.max(W / first.width, H / first.height);
  const [w, h] = [first.width * k, first.height * k];
  ctx.globalAlpha = 1;
  ctx.drawImage(first, (W - w) / 2, (H - h) * 0.4, w, h);
  if (second && share > 0.04) { ctx.globalAlpha = share; ctx.drawImage(second, (W - w) / 2, (H - h) * 0.4, w, h); ctx.globalAlpha = 1; }
  return true;
}
