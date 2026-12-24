/** Ground floor of the sample hotel, in metres. The same plan runs through the Bonatech MVP. */
export const PLAN = { w: 42, d: 24 };
export type RoomId = "hall" | "kitchen" | "restaurant" | "corridor" | "stair-a" | "plant" | "wc" | "office" | "lifts" | "reception" | "lobby" | "stair-b" | "luggage";
export const ROOMS: { id: RoomId; x: number; y: number; w: number; h: number }[] = [
  { id: "hall", x: 0, y: 0, w: 14, h: 9 }, { id: "kitchen", x: 14, y: 0, w: 8, h: 9 }, { id: "restaurant", x: 22, y: 0, w: 20, h: 9 },
  { id: "corridor", x: 0, y: 9, w: 42, h: 2.4 }, { id: "stair-a", x: 0, y: 11.4, w: 5, h: 6 }, { id: "plant", x: 0, y: 17.4, w: 5, h: 6.6 },
  { id: "wc", x: 5, y: 11.4, w: 5, h: 5 }, { id: "office", x: 5, y: 16.4, w: 5, h: 7.6 }, { id: "lifts", x: 10, y: 11.4, w: 5, h: 5 },
  { id: "reception", x: 10, y: 16.4, w: 5, h: 7.6 }, { id: "lobby", x: 15, y: 11.4, w: 20, h: 12.6 }, { id: "stair-b", x: 35, y: 11.4, w: 7, h: 5 }, { id: "luggage", x: 35, y: 16.4, w: 7, h: 7.6 },
];
/** Openings: h = in a wall that runs along x, v = in a wall that runs along y. */
export const DOORS: { along: "h" | "v"; at: number; from: number; to: number }[] = [
  { along: "h", at: 9, from: 6.2, to: 8 }, { along: "h", at: 9, from: 17, to: 18 }, { along: "h", at: 9, from: 26, to: 27.8 }, { along: "h", at: 9, from: 36, to: 37.8 },
  { along: "h", at: 11.4, from: 2, to: 3 }, { along: "h", at: 11.4, from: 7, to: 8 }, { along: "h", at: 11.4, from: 12, to: 13.6 }, { along: "h", at: 11.4, from: 20, to: 22.4 }, { along: "h", at: 11.4, from: 37.5, to: 38.5 },
  { along: "v", at: 5, from: 20, to: 20.9 }, { along: "v", at: 10, from: 21, to: 21.9 }, { along: "v", at: 35, from: 19, to: 20 }, { along: "h", at: 24, from: 23.4, to: 26.4 },
];
/** The exit that the code check asks for. */
export const NEW_EXIT = { at: 0, from: 11.2, to: 13 };

type Wall = { x: number; y: number; w: number; d: number; outer: boolean };
/** Every wall once, with its door openings cut out. */
export function buildWalls(): Wall[] {
  const lines = new Map<string, [number, number][]>();
  const add = (key: string, from: number, to: number) => lines.set(key, [...(lines.get(key) ?? []), [from, to]]);
  for (const r of ROOMS) {
    const [x2, y2] = [+(r.x + r.w).toFixed(2), +(r.y + r.h).toFixed(2)];
    add(`h${r.y}`, r.x, x2); add(`h${y2}`, r.x, x2); add(`v${r.x}`, r.y, y2); add(`v${x2}`, r.y, y2);
  }
  const walls: Wall[] = [];
  for (const [key, spans] of lines) {
    const along = key[0] as "h" | "v";
    const at = Number(key.slice(1));
    const outer = at === 0 || at === (along === "h" ? PLAN.d : PLAN.w);
    const t = outer ? 0.42 : 0.24;
    const merged: [number, number][] = [];
    for (const [a, b] of spans.sort((p, q) => p[0] - q[0])) {
      const last = merged.at(-1);
      if (last && a <= last[1] + 0.001) last[1] = Math.max(last[1], b);
      else merged.push([a, b]);
    }
    const holes = DOORS.filter((d) => d.along === along && d.at === at).map((d) => [d.from, d.to] as const);
    if (along === "h" && at === 0) holes.push([NEW_EXIT.from, NEW_EXIT.to]);
    holes.sort((p, q) => p[0] - q[0]);
    for (const [a, b] of merged) {
      let from = a - t / 2;
      const end = b + t / 2;
      const push = (to: number) => { if (to - from > 0.05) walls.push(along === "h" ? { x: from, y: at - t / 2, w: to - from, d: t, outer } : { x: at - t / 2, y: from, w: t, d: to - from, outer }); };
      for (const [h1, h2] of holes) if (h1 > from && h2 < end) { push(h1); from = h2; }
      push(end);
    }
  }
  return walls;
}

/** One guest-room wardrobe in millimetres: box and the direction it moves when taken apart. */
export const WARDROBE: { box: [x: number, y: number, z: number, w: number, h: number, d: number]; out: [number, number, number]; tone: "side" | "shelf" | "door" | "back" | "base" }[] = [
  { box: [0, 0, 594, 1200, 2220, 6], out: [0, 0, 1.1], tone: "back" },
  { box: [0, 0, 18, 18, 2220, 576], out: [-1, 0, 0], tone: "side" }, { box: [1182, 0, 18, 18, 2220, 576], out: [1, 0, 0], tone: "side" },
  { box: [18, 80, 18, 1164, 18, 576], out: [0, -0.35, 0], tone: "shelf" }, { box: [18, 2202, 18, 1164, 18, 576], out: [0, 0.75, 0], tone: "shelf" },
  { box: [18, 0, 60, 1164, 80, 18], out: [0, -0.55, -0.4], tone: "base" },
  { box: [18, 620, 38, 1164, 18, 556], out: [0, -0.1, 0], tone: "shelf" }, { box: [18, 1140, 38, 1164, 18, 556], out: [0, 0.12, 0], tone: "shelf" }, { box: [18, 1660, 38, 1164, 18, 556], out: [0, 0.38, 0], tone: "shelf" },
  { box: [0, 82, 0, 598, 2136, 18], out: [-0.55, 0, -1.25], tone: "door" }, { box: [602, 82, 0, 598, 2136, 18], out: [0.55, 0, -1.25], tone: "door" },
];
