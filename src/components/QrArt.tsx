/** Looks like a QR code. It carries no data. */
function draw() {
  let seed = 7;
  const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  let d = "";
  for (let x = 0; x < 21; x++) for (let y = 0; y < 21; y++) {
    const corner = (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12);
    if (next() > 0.52 && !corner) d += `M${x} ${y}h1v1h-1z`;
  }
  for (const [x, y] of [[0, 0], [14, 0], [0, 14]]) d += `M${x} ${y}h7v7h-7zM${x! + 1} ${y! + 1}v5h5v-5zM${x! + 2} ${y! + 2}h3v3h-3z`;
  return d;
}
const PATH = draw();
export function QrArt({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 21 21" aria-hidden shapeRendering="crispEdges" className={className}><path d={PATH} fill="currentColor" fillRule="evenodd" /></svg>;
}
