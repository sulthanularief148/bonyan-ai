/**
 * Starts heavy work (building a 3D scene) while the visitor is not scrolling, so the page never stops under the finger.
 * It waits for a pause of a quarter second within `far` screens of the element. If there is no pause, it starts when the element is almost on the screen.
 */
export function whenQuiet(el: Element, far: number, start: () => void): () => void {
  let [near, close, done, timer] = [false, false, false, 0];
  const go = () => { if (done) return; done = true; stop(); start(); };
  const wait = () => { window.clearTimeout(timer); if (close) go(); else if (near) timer = window.setTimeout(go, 250); };
  const watch = (margin: string, set: (on: boolean) => void) => { const o = new IntersectionObserver(([e]) => { set(e!.isIntersecting); wait(); }, { rootMargin: margin }); o.observe(el); return o; };
  const a = watch(`${far * 100}% 0px`, (on) => { near = on; });
  const b = watch("30% 0px", (on) => { close = on; });
  window.addEventListener("scroll", wait, { passive: true });
  const stop = () => { window.clearTimeout(timer); a.disconnect(); b.disconnect(); window.removeEventListener("scroll", wait); };
  return () => { done = true; stop(); };
}
