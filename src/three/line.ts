import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { WARDROBE } from "./plan";
import { pace, studio, surface } from "./studio";

/**
 * Four stations on one gold line, in the order of a project:
 *   0 the drawing is scanned   1 the materials are priced   2 the parts are cut   3 the payment is released
 * Every station is drawn on a plinth of 16 by 11 and plays from t = 0 to t = 1. All of it is a function of the scroll.
 */
const C = { wall: 0xfffaf0, paper: 0xfffdf8, navy: 0x16253c, navySoft: 0x2b3f60, gold: 0xc9a56c, goldDeep: 0x9c7a43, oak: 0xc89c66, oakLight: 0xdfbe8d, steel: 0x6d7f99, block: 0xb9b2a4, cement: 0xe4dccb, marble: 0xffffff, porcelain: 0xdccdb0, red: 0xd2402f, green: 0x2f9d74 };
const clamp = THREE.MathUtils.clamp;
const part = (t: number, a: number, b: number) => clamp((t - a) / (b - a), 0, 1);
const ease = (t: number) => t * t * (3 - 2 * t);
const step = (t: number, a: number, b: number) => ease(part(t, a, b));
/** Overshoots a little, for things that land or pop up. */
const pop = (t: number, a: number, b: number) => { const k = part(t, a, b) - 1; return 1 + 2.2 * k * k * k + 1.2 * k * k; };

type V3 = [number, number, number];
interface Station { group: THREE.Group; tag: V3; done: number; update: (t: number) => void }
export interface LineFrame { station: number; near: number; done: boolean; x: number; y: number }
/** Where the camera stands: height and turn in radians, width of the scene it must show. */
const VIEWS: { up: number; turn: number; look: V3; width: number }[] = [
  { up: 0.82, turn: -0.4, look: [8, 1.5, 5.4], width: 21.5 },
  { up: 0.4, turn: -0.46, look: [8, 2.4, 5.2], width: 21.5 },
  { up: 0.55, turn: -0.42, look: [8, 2.9, 5.4], width: 22.5 },
  { up: 0.5, turn: -0.3, look: [8.2, 2.2, 5.4], width: 21.5 },
];
const GAP = 50;

function kit() {
  const trash: { dispose(): void }[] = [];
  const keep = <T extends { dispose(): void }>(x: T) => { trash.push(x); return x; };
  const mat = (color: number, extra: THREE.MeshStandardMaterialParameters = {}) => surface(keep(new THREE.MeshStandardMaterial({ color, roughness: 0.8, ...extra })), "stone");
  const wood = (color: number, extra: THREE.MeshStandardMaterialParameters = {}) => surface(keep(new THREE.MeshStandardMaterial({ color, roughness: 0.52, ...extra })), "wood");
  const brass = (color: number, roughness = 0.28) => keep(new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.92 }));
  const cube = keep(new THREE.BoxGeometry(1, 1, 1));
  const add = (parent: THREE.Object3D, geo: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, z: number, shadow = true) => {
    const mesh = new THREE.Mesh(geo, m); mesh.position.set(x, y, z); mesh.castShadow = shadow; mesh.receiveShadow = true; parent.add(mesh); return mesh;
  };
  /** A box from its lowest corner. */
  const box = (parent: THREE.Object3D, m: THREE.Material, x: number, y: number, z: number, w: number, h: number, d: number, shadow = true) => {
    const b = add(parent, cube, m, x + w / 2, y + h / 2, z + d / 2, shadow); b.scale.set(w, h, d); return b;
  };
  /** Many equal things in one draw call. `place` sets where each one is at time t. */
  const many = <T>(parent: THREE.Object3D, geo: THREE.BufferGeometry, m: THREE.Material, items: T[], place: (o: THREE.Object3D, item: T, t: number, i: number) => void) => {
    const mesh = new THREE.InstancedMesh(geo, m, items.length); mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false; parent.add(mesh); keep(mesh);
    const o = new THREE.Object3D();
    return (t: number) => { items.forEach((item, i) => { o.rotation.set(0, 0, 0); o.scale.setScalar(1); place(o, item, t, i); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix); }); mesh.instanceMatrix.needsUpdate = true; };
  };
  const drawing = (w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) => {
    const canvas = document.createElement("canvas"); canvas.width = w; canvas.height = h; draw(canvas.getContext("2d")!);
    const t = keep(new THREE.CanvasTexture(canvas)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  return { trash, keep, mat, wood, brass, cube, add, box, many, drawing };
}
type Kit = ReturnType<typeof kit>;

const hex = (c: number) => `#${c.toString(16).padStart(6, "0")}`;
/** Looks like a QR code. It carries no data. */
function qr(k: Kit) {
  return k.drawing(200, 200, (c) => {
    c.fillStyle = "#fff"; c.fillRect(0, 0, 200, 200); c.fillStyle = hex(C.navy);
    let seed = 7; const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let x = 0; x < 21; x++) for (let y = 0; y < 21; y++) if (next() > 0.52) c.fillRect(16 + x * 8, 16 + y * 8, 8, 8);
    for (const [x, y] of [[0, 0], [14, 0], [0, 14]] as const) { c.fillStyle = "#fff"; c.fillRect(12 + x * 8, 12 + y * 8, 64, 64); c.fillStyle = hex(C.navy); c.fillRect(16 + x * 8, 16 + y * 8, 56, 56); c.fillStyle = "#fff"; c.fillRect(24 + x * 8, 24 + y * 8, 40, 40); c.fillStyle = hex(C.navy); c.fillRect(32 + x * 8, 32 + y * 8, 24, 24); }
  });
}

/* ---------- 0. The drawing ---------- */
const WALLS: [number, number, number, number][] = [
  [1, 1, 15, 1], [1, 1, 1, 10], [15, 1, 15, 10], [1, 10, 6.4, 10], [8.4, 10, 15, 10],
  [6, 1, 6, 3.2], [6, 4.6, 6, 6], [1, 6, 2.4, 6], [3.8, 6, 9.2, 6], [10.7, 6, 15, 6], [10, 1, 10, 2.4], [10, 3.8, 10, 6], [11.6, 6, 11.6, 7.3], [11.6, 8.7, 11.6, 10],
];
function scan(k: Kit, rtl: boolean): Station {
  const group = new THREE.Group();
  const paper = k.drawing(1600, 1100, (c) => {
    c.fillStyle = hex(C.paper); c.fillRect(0, 0, 1600, 1100);
    c.strokeStyle = "rgba(43,63,96,.16)"; c.lineWidth = 2;
    for (let x = 0; x <= 16; x++) { c.beginPath(); c.moveTo(x * 100, 0); c.lineTo(x * 100, 1100); c.stroke(); }
    for (let y = 0; y <= 11; y++) { c.beginPath(); c.moveTo(0, y * 100); c.lineTo(1600, y * 100); c.stroke(); }
    c.strokeStyle = hex(C.navySoft); c.lineWidth = 5;
    for (const [x1, y1, x2, y2] of WALLS) c.strokeRect(Math.min(x1, x2) * 100 - 14, Math.min(y1, y2) * 100 - 14, Math.abs(x2 - x1) * 100 + 28, Math.abs(y2 - y1) * 100 + 28);
    c.lineWidth = 3;
    for (const [x, y, r, a] of [[600, 320, 140, 0], [240, 600, 140, 0], [1000, 240, 140, 0], [1160, 730, 140, 0], [640, 1000, 200, -Math.PI / 2], [920, 600, 150, 0]] as const) { c.beginPath(); c.moveTo(x, y); c.arc(x, y, r, a, a + Math.PI / 2); c.closePath(); c.stroke(); }
  });
  const sheet = k.add(group, k.keep(new THREE.PlaneGeometry(16, 11)), k.keep(new THREE.MeshStandardMaterial({ map: paper, roughness: 0.95 })), 8, 0.02, 5.5, false); sheet.rotation.x = -Math.PI / 2;
  // Short pieces, so the walls rise just behind the scanner.
  const pieces: V3[] = [];
  const sizes: [number, number][] = [];
  for (const [x1, z1, x2, z2] of WALLS) {
    const long = Math.hypot(x2 - x1, z2 - z1); const n = x1 === x2 ? 1 : Math.ceil(long / 0.5);
    for (let i = 0; i < n; i++) { const f = (i + 0.5) / n; pieces.push([x1 + (x2 - x1) * f, 0, z1 + (z2 - z1) * f]); sizes.push(x1 === x2 ? [0.28, long + 0.28] : [long / n + (i === 0 || i === n - 1 ? 0.14 : 0), 0.28]); }
  }
  const at = (t: number) => -1.2 + part(t, 0.04, 0.6) * 18.6;
  const rise = (t: number, x: number) => { const gone = at(t) - x; return clamp(ease(clamp(gone / 2.4, 0, 1)), 0.001, 1); };
  const walls = k.many(group, k.cube, k.mat(C.wall), pieces, (o, [x, , z], t, i) => { const h = 2.1 * rise(t, x); o.position.set(x, 0.03 + h / 2, z); o.scale.set(sizes[i]![0], h, sizes[i]![1]); });
  const things: [number, number, number, number, number, number, THREE.Material][] = [];
  const oak = k.wood(C.oak); const soft = k.mat(C.navySoft); const gold = k.brass(C.gold); const cloth = k.mat(C.cement);
  things.push([1.6, 0, 1.7, 2.9, 0.55, 2.3, cloth], [1.6, 0.55, 1.9, 0.6, 0.2, 1.9, soft], [11.8, 0, 1.6, 2.4, 0.55, 2.8, cloth], [12, 0.55, 1.6, 2, 0.2, 0.6, soft], [6.4, 0, 1.3, 3.2, 0.9, 0.7, oak], [2, 0, 8.7, 3.4, 0.6, 0.9, soft], [2.7, 0, 7.2, 1.9, 0.4, 0.9, oak], [12.6, 0, 9, 1.9, 0.75, 0.7, oak], [7.2, 0, 3.6, 1.5, 0.75, 1.5, gold]);
  const furniture = things.map(([x, y, z, w, h, d, m]) => { const g = new THREE.Group(); box3(k, g, m, w, h, d); g.position.set(x + w / 2, y, z + d / 2); group.add(g); return { g, x: x + w, y }; });
  // The scanner
  const scanner = new THREE.Group(); group.add(scanner);
  for (const z of [-0.45, 11.15]) k.box(scanner, soft, -0.2, 0, z, 0.4, 3.5, 0.3);
  k.box(scanner, gold, -0.28, 3.3, -0.6, 0.56, 0.42, 12.2);
  const light = k.keep(new THREE.MeshBasicMaterial({ color: 0xe9b95a, transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false }));
  const beam = k.add(scanner, k.keep(new THREE.PlaneGeometry(11, 3.3)), light, 0, 1.66, 5.5, false); beam.rotation.y = Math.PI / 2; beam.receiveShadow = false;
  const strip = k.add(scanner, k.cube, k.keep(new THREE.MeshBasicMaterial({ color: 0xe0a63a })), 0, 0.05, 5.5, false); strip.scale.set(0.12, 0.05, 11);
  // Three findings and the report they go into
  const ball = k.keep(new THREE.SphereGeometry(0.42, 24, 16)); const stem = k.keep(new THREE.CylinderGeometry(0.05, 0.05, 2.6, 8));
  const red = k.mat(C.red, { emissive: C.red, emissiveIntensity: 0.3, roughness: 0.4 });
  const spots: [number, number][] = [[3.1, 6], [8, 3.4], [11.6, 8]];
  const pins = spots.map(([x, z]) => { const g = new THREE.Group(); g.position.set(x, 1.9, z); k.add(g, ball, red, 0, 2.7, 0); k.add(g, stem, red, 0, 1.3, 0); group.add(g); return { g, x }; });
  const page = k.drawing(340, 460, (c) => {
    c.fillStyle = "#fff"; c.fillRect(0, 0, 340, 460); c.fillStyle = hex(C.navy); c.fillRect(0, 0, 340, 74); c.fillStyle = hex(C.gold); c.fillRect(rtl ? 180 : 28, 30, 132, 14);
    for (let i = 0; i < 3; i++) { const y = 108 + i * 112; const x = (a: number, w: number) => (rtl ? 340 - a - w : a); c.fillStyle = hex(C.red); c.beginPath(); c.arc(x(30, 26) + 13, y + 24, 15, 0, 7); c.fill(); c.fillStyle = hex(C.navySoft); c.fillRect(x(76, 196), y, 196, 14); c.fillStyle = "#c3cad6"; c.fillRect(x(76, 236), y + 26, 236, 10); c.fillRect(x(76, 150), y + 46, 150, 10); c.fillStyle = "#e2f0e9"; c.fillRect(x(76, 236), y + 66, 236, 22); }
  });
  const report = new THREE.Group(); report.position.set(13.6, 0, -0.3); group.add(report);
  const face = k.add(report, k.keep(new THREE.PlaneGeometry(3.7, 5)), k.keep(new THREE.MeshStandardMaterial({ map: page, roughness: 0.9 })), 0, 4.2, 0.07); face.castShadow = false;
  k.box(report, soft, -1.95, 1.6, -0.1, 3.9, 5.2, 0.15); k.box(report, gold, -0.1, 0, -0.1, 0.2, 1.7, 0.14);
  const thread = k.keep(new THREE.LineBasicMaterial({ color: C.goldDeep }));
  const links = spots.map(([x, z], i) => {
    const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(x, 4.6, z), new THREE.Vector3((x + 13) / 2, 7.4, z / 2), new THREE.Vector3(12.2, 5.5 - i * 1.2, -0.15));
    const geo = k.keep(new THREE.BufferGeometry().setFromPoints(curve.getPoints(40))); const l = new THREE.Line(geo, thread); l.frustumCulled = false; group.add(l); return geo;
  });
  return {
    group, tag: [3.1, 5.2, 6], done: 0.8,
    update(t) {
      walls(t); scanner.position.x = at(t); scanner.position.y = -4.6 * step(t, 0.6, 0.72); scanner.visible = t > 0.02 && t < 0.71;
      light.opacity = 0.3 * (1 - step(t, 0.55, 0.62));
      for (const f of furniture) { const s = rise(t, f.x + 0.6); f.g.scale.set(s, s, s); f.g.position.y = f.y * s + 0.03; }
      pins.forEach((p, i) => { const s = pop(t, 0.56 + i * 0.05, 0.68 + i * 0.05); p.g.visible = t > 0.56 + i * 0.05; p.g.scale.setScalar(Math.max(0.001, s)); });
      const r = pop(t, 0.66, 0.8); report.visible = t > 0.66; report.scale.setScalar(Math.max(0.001, r));
      links.forEach((g, i) => g.setDrawRange(0, Math.round(41 * step(t, 0.76 + i * 0.05, 0.88 + i * 0.05))));
    },
  };
}
/** A box standing on the middle of its base. */
function box3(k: Kit, g: THREE.Object3D, m: THREE.Material, w: number, h: number, d: number) { k.box(g, m, -w / 2, 0, -d / 2, w, h, d); }

/* ---------- 1. The materials ---------- */
function price(k: Kit): Station {
  const group = new THREE.Group();
  const LINE = 4;
  const drop = (t: number, from: number) => (1 - ease(part(t, from, from + 0.12))) * 9;
  const land = (o: THREE.Object3D, x: number, y: number, z: number, t: number, layer: number, first: number) => { const from = first + layer * 0.022; const up = drop(t, from); o.position.set(x, y + up, z); if (t <= from) o.scale.setScalar(0.0001); };
  const pallet = k.wood(C.oakLight);
  const xs = [0.7, 3.8, 6.9, 10, 13.1]; const [Z, W, D] = [2.6, 2.4, 5.6];
  for (const x of xs) { for (const z of [0, 2.5, 5]) k.box(group, pallet, x, 0, Z + z, W, 0.26, 0.6); k.box(group, pallet, x, 0.26, Z, W, 0.1, D); }
  const base = 0.36;
  const items = <T,>(n: number, f: (i: number) => T) => Array.from({ length: n }, (_, i) => f(i));
  // Steel bars
  const bar = k.keep(new THREE.CylinderGeometry(0.19, 0.19, 6.2, 12)); bar.rotateX(Math.PI / 2);
  const steel = k.many(group, bar, k.brass(0x8b97a8, 0.42), items(54, (i) => i), (o, i, t) => { const row = Math.floor(i / 6); land(o, xs[0]! + 0.25 + (i % 6) * 0.37 + (row % 2) * 0.1, base + 0.19 + row * 0.35, Z + D / 2, t, row, 0.02); });
  // Cement bags
  const bag = k.keep(new RoundedBoxGeometry(1.14, 0.5, 1.8, 3, 0.2));
  const bags = k.many(group, bag, k.mat(C.cement), items(36, (i) => i), (o, i, t) => { const row = Math.floor(i / 6); land(o, xs[1]! + 0.6 + (i % 2) * 1.2, base + 0.24 + row * 0.47, Z + 0.95 + Math.floor((i % 6) / 2) * 1.85, t, row, 0.06); o.rotation.y = ((i * 37) % 7 - 3) * 0.012; });
  // Blocks
  const block = k.keep(new RoundedBoxGeometry(1.14, 0.62, 1.32, 1, 0.03));
  const blocks = k.many(group, block, k.mat(C.block), items(40, (i) => i), (o, i, t) => { const row = Math.floor(i / 8); land(o, xs[2]! + 0.6 + (i % 2) * 1.2, base + 0.31 + row * 0.65, Z + 0.7 + Math.floor((i % 8) / 2) * 1.4, t, row, 0.1); });
  // Timber
  const plank = k.keep(new THREE.BoxGeometry(0.42, 0.24, 5.6));
  const timber = k.many(group, plank, k.wood(C.oak), items(60, (i) => i), (o, i, t) => { const row = Math.floor(i / 5); land(o, xs[4]! + 0.24 + (i % 5) * 0.48, base + 0.13 + row * 0.27, Z + D / 2, t, row, 0.14); });
  // Stone: marble above the budget line, then porcelain below it
  const veins = k.drawing(512, 512, (c) => { c.fillStyle = "#fbfaf7"; c.fillRect(0, 0, 512, 512); let s = 3; const n = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 16; i++) { c.strokeStyle = `rgba(90,104,126,${0.14 + n() * 0.3})`; c.lineWidth = 1 + n() * 5; c.beginPath(); let [x, y] = [n() * 512, -10]; c.moveTo(x, y); while (y < 520) { x += (n() - 0.35) * 70; y += 30 + n() * 40; c.lineTo(x, y); } c.stroke(); } });
  const slab = k.keep(new THREE.BoxGeometry(2.4, 0.42, 5.6));
  const marble = k.mat(C.marble, { map: veins, roughness: 0.1 });
  const over = k.mat(C.marble, { map: veins, roughness: 0.1, emissive: C.red, emissiveIntensity: 0 });
  const X = xs[3]! + W / 2;
  const leave = (n: number) => 0.6 + (14 - n) * 0.012;
  const stone = (m: THREE.Material, from: number, to: number) => k.many(group, slab, m, items(to - from, (i) => from + i), (o, n, t) => { land(o, X, base + 0.21 + n * 0.46, Z + D / 2, t, n, 0.12); const go = step(t, leave(n), leave(n) + 0.14); if (go > 0) { o.position.y += go * 7; o.position.z -= go * 7; o.rotation.x = -go * 0.8; o.scale.setScalar(Math.max(0.0001, 1 - go)); } });
  const low = stone(marble, 0, 8); const high = stone(over, 8, 15);
  const tile = k.keep(new THREE.BoxGeometry(2.4, 0.38, 5.6));
  const porcelain = k.many(group, tile, k.mat(C.porcelain, { roughness: 0.14 }), items(7, (i) => i), (o, n, t) => land(o, X, base + 0.2 + n * 0.42, Z + D / 2, t, n, 0.72));
  // The budget line
  const gold = k.keep(new THREE.MeshStandardMaterial({ color: C.gold, metalness: 0.1, roughness: 0.4, emissive: C.goldDeep, emissiveIntensity: 0.35 }));
  const frame = new THREE.Group(); group.add(frame);
  for (const z of [1.7, 9.1]) k.box(frame, gold, -0.2, -0.07, z, 16.4, 0.14, 0.14);
  for (const x of [-0.2, 16.06]) k.box(frame, gold, x, -0.07, 1.7, 0.14, 0.14, 7.5);
  const glass = k.keep(new THREE.MeshBasicMaterial({ color: 0xe9b95a, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false }));
  const pane = k.add(frame, k.keep(new THREE.PlaneGeometry(16.2, 7.3)), glass, 8, 0, 5.45, false); pane.rotation.x = -Math.PI / 2; pane.receiveShadow = false;
  for (const x of [-0.13, 16.13]) for (const z of [1.77, 9.17]) k.box(group, gold, x - 0.05, 0, z - 0.05, 0.1, 8, 0.1);
  return {
    group, tag: [X, 5, Z + D / 2], done: 0.84,
    update(t) {
      for (const f of [steel, bags, blocks, timber, low, high, porcelain]) f(t);
      frame.position.y = 8 - (8 - LINE) * step(t, 0.42, 0.58);
      over.emissiveIntensity = 0.55 * step(t, 0.52, 0.6);
    },
  };
}

/* ---------- 2. The parts ---------- */
const M = 3.2;
function parts(k: Kit): Station {
  const group = new THREE.Group();
  const TOP = 1.5;
  const soft = k.mat(C.navySoft); const gold = k.brass(C.gold);
  k.box(group, soft, -0.7, TOP - 0.7, 0, 17.4, 0.5, 11); for (const x of [0, 15.2]) for (const z of [0.6, 9.6]) k.box(group, soft, x, 0, z, 0.8, TOP - 0.6, 0.8);
  k.box(group, k.wood(C.oakLight), -0.1, TOP - 0.2, 0.55, 16.2, 0.2, 9.95);
  const holes = k.mat(0x4a3a28); const tones = { side: k.wood(C.oak), shelf: k.wood(0xe3c595), door: k.wood(0xd2a870), back: k.wood(0xeadfc8), base: k.mat(C.navy) };
  // Where each part lies on the board, in metres, in the order of WARDROBE.
  const nest: [number, number][] = [[2.57, 0.08], [1.33, 0.08], [1.95, 0.08], [3.82, 0.05], [3.82, 0.65], [1.33, 2.45], [3.82, 1.25], [3.82, 1.85], [3.82, 2.45], [0.05, 0.08], [0.69, 0.08]];
  const label = k.keep(new THREE.PlaneGeometry(0.95, 0.95)); label.rotateX(-Math.PI / 2);
  const code = k.keep(new THREE.MeshBasicMaterial({ map: qr(k) }));
  const turnX = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI / 2);
  const turnY = (a: number) => new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), a);
  const OPEN = 1.05;
  const order = { back: 0, side: 1, base: 2, shelf: 3, door: 4 };
  const outline: number[] = [];
  const pieces = WARDROBE.map(({ box: [x, y, z, w, h, d], tone }, i) => {
    const flat = tone === "side" ? [d, h, w] : tone === "shelf" ? [w, d, h] : [w, h, d];
    const [a, b, th] = [flat[0]! * 0.001 * M, flat[1]! * 0.001 * M, Math.max(0.06, flat[2]! * 0.001 * M)];
    const [nx, nz] = nest[i]!; const from = new THREE.Vector3(nx * M + a / 2, TOP + 0.012, 0.6 + nz * M + b / 2);
    k.box(group, holes, from.x - a / 2, TOP - 0.004, from.z - b / 2, a, 0.01, b, false);
    const [l, r, n, f] = [from.x - a / 2 - 0.03, from.x + a / 2 + 0.03, from.z - b / 2 - 0.03, from.z + b / 2 + 0.03]; const yy = TOP + 0.05;
    outline.push(l, yy, n, r, yy, n, r, yy, n, r, yy, f, r, yy, f, l, yy, f, l, yy, f, l, yy, n);
    const g = new THREE.Group(); group.add(g); const body = k.add(g, k.cube, tones[tone], 0, 0, 0); body.scale.set(a, th, b);
    const tag = new THREE.Mesh(label, code); tag.position.y = th / 2 + 0.012; g.add(tag);
    const to = new THREE.Vector3((x + w / 2 - 600) * 0.001 * M, (y + h / 2) * 0.001 * M, (288 - z - d / 2) * 0.001 * M); let turn = new THREE.Quaternion();
    if (tone === "side") turn = turnY(x > 600 ? Math.PI / 2 : -Math.PI / 2).multiply(turnX);
    else if (tone !== "shelf") turn = turnX.clone();
    if (tone === "door") { const left = x < 600; const angle = left ? -OPEN : OPEN; const hinge = new THREE.Vector3((left ? -0.6 : 0.6) * M, 0, to.z); to.sub(hinge).applyQuaternion(turnY(angle)).add(hinge); turn = turnY(angle).multiply(turnX); }
    to.add(new THREE.Vector3(8.2, TOP + 0.02, 5.4));
    return { g, tag, size: tone === "base" ? 0.24 : 1, body, from: from.setY(TOP + 0.03 - th / 2), to, turn, at: 0.36 + order[tone] * 0.075 + (i % 5) * 0.014, x: from.x };
  });
  const cutGeo = k.keep(new THREE.BufferGeometry()); cutGeo.setAttribute("position", new THREE.Float32BufferAttribute(outline, 3));
  const clip = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0);
  const cut = new THREE.LineSegments(cutGeo, k.keep(new THREE.LineBasicMaterial({ color: 0x3b2b19, clippingPlanes: [clip] }))); group.add(cut);
  // The cutting head
  const gantry = new THREE.Group(); group.add(gantry);
  for (const z of [-0.35, 10.95]) k.box(gantry, soft, -0.35, TOP - 0.4, z, 0.7, 2.7, 0.4); k.box(gantry, gold, -0.4, TOP + 1.9, -0.4, 0.8, 0.7, 11.8);
  const head = new THREE.Group(); gantry.add(head); k.box(head, soft, -0.55, TOP + 1.1, -0.5, 1.1, 1.7, 1); k.add(head, k.keep(new THREE.CylinderGeometry(0.16, 0.05, 1.1, 12)), gold, 0, TOP + 0.6, 0);
  const tag: V3 = [8.2, TOP + 3, 5.4];
  const same = new THREE.Quaternion(); const world = new THREE.Vector3();
  return {
    group, tag, done: 0.86,
    update(t) {
      const x = -0.5 + part(t, 0, 0.36) * 17.2; gantry.position.x = x; head.position.z = 5.5 + Math.sin(part(t, 0, 0.36) * 34) * 4.2;
      tag[1] = TOP + 2.6 + 5.1 * step(t, 0.36, 0.52);
      clip.constant = group.getWorldPosition(world).x + x;
      for (const p of pieces) {
        const e = step(t, p.at, p.at + 0.24);
        p.g.position.lerpVectors(p.from, p.to, e); p.g.position.y += Math.sin(Math.PI * e) * 3; p.g.quaternion.slerpQuaternions(same, p.turn, e);
        const s = x > p.x ? pop(clamp((x - p.x) / 2.4, 0, 1), 0, 1) : 0; p.tag.visible = s > 0; p.tag.scale.setScalar(Math.max(0.001, s * p.size)); p.body.castShadow = e > 0.01;
      }
    },
  };
}

/* ---------- 3. The payment ---------- */
function pay(k: Kit): Station {
  const group = new THREE.Group();
  const navy = k.brass(0x33486b, 0.36); const dark = k.brass(0x1d2c46, 0.3); const gold = k.brass(C.gold); const cream = k.mat(C.wall); const oak = k.wood(C.oak);
  // The vault: a hollow box, a front with a round opening, a door on a hinge
  const vault = new THREE.Group(); vault.position.set(0.8, 0, 0.6); group.add(vault);
  const [W, H, D] = [6.2, 6, 4.2];
  k.box(vault, navy, 0, 0, 0, W, H, 0.3); k.box(vault, navy, 0, 0, 0, 0.3, H, D); k.box(vault, navy, W - 0.3, 0, 0, 0.3, H, D); k.box(vault, navy, 0, 0, 0, W, 0.3, D); k.box(vault, navy, 0, H - 0.3, 0, W, 0.3, D);
  const shape = new THREE.Shape([[0, 0], [W, 0], [W, H], [0, H]].map(([x, y]) => new THREE.Vector2(x, y))); shape.holes.push(new THREE.Path().absarc(W / 2, H / 2, 2.15, 0, Math.PI * 2, true));
  k.add(vault, k.keep(new THREE.ExtrudeGeometry(shape, { depth: 0.35, bevelEnabled: false, curveSegments: 48 })), navy, 0, 0, D - 0.35);
  k.add(vault, k.keep(new THREE.TorusGeometry(2.2, 0.13, 12, 64)), gold, W / 2, H / 2, D);
  const hinge = new THREE.Group(); hinge.position.set(W / 2 - 2.2, H / 2, D + 0.1); vault.add(hinge);
  const disc = (r: number, h: number) => { const g = k.keep(new THREE.CylinderGeometry(r, r, h, 56)); g.rotateX(Math.PI / 2); return g; };
  k.add(hinge, disc(2.1, 0.45), dark, 2.2, 0, 0); k.add(hinge, k.keep(new THREE.TorusGeometry(1.75, 0.07, 10, 56)), gold, 2.2, 0, 0.24);
  const wheel = new THREE.Group(); wheel.position.set(2.2, 0, 0.45); hinge.add(wheel); k.add(wheel, k.keep(new THREE.TorusGeometry(0.8, 0.09, 10, 40)), gold, 0, 0, 0);
  for (let i = 0; i < 3; i++) { const b = k.add(wheel, k.cube, gold, 0, 0, 0); b.scale.set(1.6, 0.12, 0.12); b.rotation.z = (i * Math.PI) / 3; }
  // Coins: a pile inside, and a row that leaves
  const coin = k.keep(new THREE.CylinderGeometry(0.44, 0.44, 0.13, 32)); const shine = k.keep(new THREE.MeshStandardMaterial({ color: 0xf0bf62, metalness: 0.95, roughness: 0.22, emissive: 0x6a4a18, emissiveIntensity: 0.35 }));
  const pile = Array.from({ length: 84 }, (_, i) => { const col = i % 12; return [1 + (col % 6) * 0.84, 0.37 + Math.floor(i / 12) * 0.14 * (1 + ((col * 5) % 4) * 0.28), 1.6 + Math.floor(col / 6) * 1.05] as V3; });
  k.many(vault, coin, shine, pile, (o, [x, y, z]) => o.position.set(x, y, z))(0);
  // A quarter turn out of the vault, then along the track to the factory
  const road = new THREE.CatmullRomCurve3([[3.9, 0.6, 3.2], [3.9, 0.75, 5.4], [5.4, 0.12, 6.3], [9, 0.12, 6.4], [12.5, 0.12, 6.3], [14.6, 0.12, 5.6], [14.6, 0.12, 4]].map((p) => new THREE.Vector3(...(p as V3))));
  const way = (i: number, t: number) => part(t, 0.62 + i * 0.022, 0.86 + i * 0.022);
  const spot = new THREE.Vector3();
  const coins = k.many(group, coin, shine, Array.from({ length: 7 }, (_, i) => i), (o, i, t) => { const w = way(i, t); road.getPointAt(clamp(w, 0, 1), spot); o.position.copy(spot).setY(spot.y + 0.45); o.rotation.set(0, 0, 0); o.rotation.x = Math.PI / 2; o.rotation.z = -w * 22; if (w <= 0 || w >= 1) o.scale.setScalar(0.0001); });
  const track = k.add(group, k.keep(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[3.9, 0.04, 4.9], [5.4, 0.04, 6.3], [9, 0.04, 6.4], [12.5, 0.04, 6.3], [14.6, 0.04, 5.6], [14.6, 0.04, 4]].map((p) => new THREE.Vector3(...(p as V3)))), 60, 0.09, 8)), gold, 0, 0, 0, false); track.receiveShadow = false;
  // Two locks above the door
  const locks = [W / 2 - 2.5, W / 2 + 2.5].map((x) => { const m = k.mat(C.gold, { emissive: C.gold, emissiveIntensity: 0.15 }); k.add(vault, disc(0.42, 0.24), m, x, H - 0.65, D + 0.08); return m; });
  // Crates with codes, and the beam that reads them
  const code = k.keep(new THREE.MeshBasicMaterial({ map: qr(k) })); const label = k.keep(new THREE.PlaneGeometry(1.25, 1.25)); const bulb = k.keep(new THREE.SphereGeometry(0.2, 16, 12));
  const crates = [0.6, 3.5, 6.4].map((x, i) => {
    const g = new THREE.Group(); g.position.set(x, 0, 7.9); group.add(g); k.box(g, oak, 0, 0, 0, 2.3, 1.9, 2.1); for (const y of [0, 1.7]) k.box(g, k.wood(C.oakLight), -0.06, y, -0.06, 2.42, 0.22, 2.22);
    const tag = new THREE.Mesh(label, code); tag.position.set(1.15, 0.96, 2.17); g.add(tag);
    const m = k.mat(C.gold, { emissive: C.gold, emissiveIntensity: 0.2 }); k.add(g, bulb, m, 1.15, 2.25, 1.05); return { g, x, m, i };
  });
  const beamMat = k.keep(new THREE.MeshBasicMaterial({ color: 0xe9b95a, transparent: true, opacity: 0.4, side: THREE.DoubleSide, depthWrite: false }));
  const beam = k.add(group, k.keep(new THREE.PlaneGeometry(2.9, 3)), beamMat, 0, 1.5, 9, false); beam.rotation.y = Math.PI / 2; beam.receiveShadow = false;
  // The site quality check: a board with three lines that get ticked
  const board = new THREE.Group(); board.position.set(9.6, 0, 2.4); group.add(board); k.box(board, navy, -1.4, 0.9, -0.1, 2.8, 3.7, 0.16); k.box(board, gold, -0.08, 0, -0.1, 0.16, 1, 0.12); k.box(board, k.mat(C.paper), -1.25, 1.05, 0.05, 2.5, 3.4, 0.05, false); k.box(board, gold, -0.5, 4.4, 0, 1, 0.3, 0.2);
  const ink = k.mat(0xc3cad6); const green = k.mat(C.green, { emissive: C.green, emissiveIntensity: 0.25 });
  const ticks = [3.55, 2.65, 1.75].map((y) => { k.box(board, ink, -0.3, y, 0.1, 1.3, 0.16, 0.03, false); const g = new THREE.Group(); g.position.set(-0.75, y + 0.05, 0.14); board.add(g); const a = k.add(g, k.cube, green, -0.13, -0.04, 0, false); a.scale.set(0.3, 0.11, 0.06); a.rotation.z = -0.8; const b = k.add(g, k.cube, green, 0.12, 0.06, 0, false); b.scale.set(0.55, 0.11, 0.06); b.rotation.z = 0.9; return g; });
  // The factory
  const works = new THREE.Group(); works.position.set(12, 0, 0.6); group.add(works); k.box(works, cream, 0, 0, 0, 4.6, 2.8, 3.4);
  const tooth = k.keep(new THREE.ExtrudeGeometry(new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(1.53, 0), new THREE.Vector2(0, 1.1)]), { depth: 3.4, bevelEnabled: false }));
  for (let i = 0; i < 3; i++) k.add(works, tooth, navy, i * 1.53, 2.8, 0);
  k.box(works, cream, 3.7, 2.8, 0.3, 0.6, 3, 0.6); k.box(works, gold, 3.65, 5.6, 0.25, 0.7, 0.25, 0.7);
  const lit = k.mat(C.navy, { emissive: 0xffc861, emissiveIntensity: 0 }); k.box(works, lit, 1.75, 0, 3.32, 1.7, 1.7, 0.12, false); for (const x of [0.4, 3.75]) k.box(works, lit, x, 1.1, 3.36, 0.6, 0.8, 0.06, false);
  const from = new THREE.Color(C.gold); const to = new THREE.Color(C.green);
  const turnGreen = (m: THREE.MeshStandardMaterial, on: number) => { m.color.copy(from).lerp(to, on); m.emissive.copy(m.color); m.emissiveIntensity = 0.2 + 0.4 * on; };
  return {
    group, tag: [3.9, 6.6, 3], done: 0.8,
    update(t) {
      const sweep = 0.2 + part(t, 0.16, 0.4) * 8.8; beam.position.x = sweep; beamMat.opacity = 0.4 * step(t, 0.12, 0.17) * (1 - step(t, 0.39, 0.44)); beam.visible = beamMat.opacity > 0.01;
      for (const c of crates) { const come = step(t, c.i * 0.02, 0.14 + c.i * 0.02); c.g.position.x = c.x - (1 - come) * 9; c.g.scale.setScalar(Math.max(0.001, come)); turnGreen(c.m, sweep > c.x + 1.6 ? 1 : 0); }
      turnGreen(locks[0]!, step(t, 0.4, 0.44)); ticks.forEach((g, i) => g.scale.setScalar(Math.max(0.001, pop(t, 0.42 + i * 0.03, 0.47 + i * 0.03) * Number(t > 0.42 + i * 0.03)))); turnGreen(locks[1]!, step(t, 0.52, 0.56));
      wheel.rotation.z = -step(t, 0.52, 0.6) * Math.PI; hinge.rotation.y = -step(t, 0.58, 0.72) * 1.95;
      coins(t); lit.emissiveIntensity = 1.1 * step(t, 0.82, 0.92);
    },
  };
}

export function createLine(canvas: HTMLCanvasElement, options: { rtl: boolean; dark: boolean; onFrame: (f: LineFrame) => void }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = options.dark ? 1.1 : 1.16; renderer.localClippingEnabled = true;
  const k = kit(); const scene = new THREE.Scene(); const camera = new THREE.PerspectiveCamera(30, 1, 1, 200);
  const night = options.dark; k.keep(studio(renderer, scene, night ? 0.38 : 0.72));
  scene.add(new THREE.HemisphereLight(night ? 0x8fa8d6 : 0xfffaf0, night ? 0x241f28 : 0xd6cab0, night ? 0.6 : 1.1));
  if (night) { const rim = new THREE.DirectionalLight(0x86a8ee, 1.5); rim.position.set(20, 16, -30); scene.add(rim); }
  const sun = new THREE.DirectionalLight(night ? 0xffd6a2 : 0xfff0da, night ? 3.6 : 2.9); sun.castShadow = true; sun.shadow.mapSize.setScalar(window.innerWidth < 1024 ? 1024 : 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.04; sun.shadow.radius = 4;
  Object.assign(sun.shadow.camera, { left: -17, right: 17, top: 17, bottom: -17, near: 5, far: 70 }); scene.add(sun, sun.target);
  const shade = k.keep(new THREE.ShadowMaterial({ opacity: night ? 0.55 : 0.24, color: night ? 0x000000 : 0x3a2d14 })); const ground = new THREE.Mesh(k.keep(new THREE.PlaneGeometry(600, 120)), shade); ground.rotation.x = -Math.PI / 2; ground.position.y = -0.62; ground.receiveShadow = true; scene.add(ground);
  const way = options.rtl ? -1 : 1; const slab = k.keep(new RoundedBoxGeometry(19, 0.6, 13.4, 4, 0.22)); const plinth = k.mat(night ? 0x24344f : C.navy, { roughness: 0.34, metalness: 0.2 }); const gold = k.brass(C.gold);
  // The gold line that joins the stations
  k.box(scene, gold, Math.min(0, way * GAP * 3) - 20, -0.6, 5.35, GAP * 3 + 56, 0.07, 0.3, false);
  const stations = [scan(k, options.rtl), price(k), parts(k), pay(k)].map((s, i) => { s.group.position.x = way * GAP * i; k.add(s.group, slab, plinth, 8, -0.3, 5.5); scene.add(s.group); return s; });
  const times = stations.map(() => -1);

  let [width, height, wide] = [1, 1, false]; let [target, p] = [-1, -1]; let [raf, last, visible, dead, first] = [0, 0, false, false, true];
  const look = new THREE.Vector3(); const eye = new THREE.Vector3(); const v = new THREE.Vector3();
  const mix = THREE.MathUtils.lerp; const keep = pace(renderer);
  function apply() {
    // The camera rests while the text rests, then walks to the next station.
    const base = clamp(Math.floor(p), 0, 3); const walk = base < 3 ? ease(part(p - base, 0.56, 0.98)) : 0; const place = base + walk;
    const [a, b] = [VIEWS[base]!, VIEWS[Math.min(3, base + 1)]!];
    const drift = (clamp(p - Math.round(place), -0.5, 0.5) * 0.34);
    const turn = (mix(a.turn, b.turn, walk) + drift) * way; const up = mix(a.up, b.up, walk) + Math.sin(Math.PI * walk) * 0.1; const need = mix(a.width, b.width, walk) + Math.sin(Math.PI * walk) * 9;
    const across = (wide ? need / 0.51 : need * 1.14) ; const reach = Math.max(across / (width / height), wide ? 15 : 14.5) / (2 * Math.tan(Math.PI / 12));
    look.set(mix(a.look[0], b.look[0], walk) + way * GAP * place, mix(a.look[1], b.look[1], walk), mix(a.look[2], b.look[2], walk));
    eye.set(Math.sin(turn) * Math.cos(up), Math.sin(up), Math.cos(turn) * Math.cos(up)).multiplyScalar(reach).add(look);
    camera.position.copy(eye); camera.lookAt(look);
    sun.position.set(look.x - 12 * way, 26, 22); sun.target.position.set(look.x, 0, 5);
    stations.forEach((s, i) => { s.group.visible = Math.abs(place - i) < 0.97; const t = part(p - i, -0.3, 0.46); if (s.group.visible && t !== times[i]) { times[i] = t; s.group.updateMatrixWorld(); s.update(t); } });
    renderer.render(scene, camera);
    const n = clamp(Math.round(place), 0, 3); const s = stations[n]!; v.set(...s.tag).add(s.group.position).project(camera);
    options.onFrame({ station: n, near: 1 - clamp(Math.abs(place - n) * 6, 0, 1), done: times[n]! >= s.done, x: ((v.x + 1) / 2) * width, y: ((1 - v.y) / 2) * height });
  }
  // Draws only while something moves.
  function tick(now: number) {
    raf = 0; if (dead || !visible) { last = 0; return; }
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016; if (last) keep(dt); last = now; const gap = target - p;
    p = first || Math.abs(gap) < 0.0006 || Math.abs(gap) > 1.5 ? target : p + gap * (1 - Math.exp(-dt * 8)); first = false;
    apply(); if (p !== target) wake(); else last = 0;
  }
  function wake() { if (!raf && !dead) raf = requestAnimationFrame(tick); }
  return {
    resize(w: number, h: number, sideBySide: boolean) {
      if (!w || !h) return; [width, height, wide] = [w, h, sideBySide];
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, sideBySide ? 1.75 : 1.35)); renderer.setSize(w, h, false); camera.aspect = w / h;
      camera.setViewOffset(w, h, sideBySide ? w * 0.22 * -way : 0, sideBySide ? 0 : h * 0.205, w, h); camera.updateProjectionMatrix(); wake();
    },
    seek(value: number) { target = clamp(value, -1, 4); wake(); },
    /** Draws every station once, so the first real frame has nothing left to prepare. */
    async warm() { for (const at of [0, 1, 2, 3]) { if (dead) return; p = at; apply(); await new Promise((r) => setTimeout(r, 40)); } if (!dead) { p = target; apply(); } },
    setVisible(value: boolean) { visible = value; if (value) wake(); },
    dispose() { dead = true; cancelAnimationFrame(raf); k.trash.forEach((x) => x.dispose()); renderer.dispose(); },
  };
}
export type Line = ReturnType<typeof createLine>;
