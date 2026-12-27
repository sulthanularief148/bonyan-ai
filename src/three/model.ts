import * as THREE from "three";
import { pace, studio, surface } from "./studio";
import { buildWalls, NEW_EXIT, PLAN, ROOMS, WARDROBE, type RoomId } from "./plan";

const C = { wall: 0xf8f2e6, slab: 0xd3c8b2, room: 0xe2d9c6, wet: 0xcfdadd, core: 0xcdbf9f, gold: 0xc9a56c, stone: 0xd3d6da, red: 0xd2402f, amber: 0xe0a63a, green: 0x2f9d74, oak: 0xc89c66, oakDark: 0xa97b4a, navy: 0x1b2c47 };
const WALL_H = 3.1;
const wx = (x: number) => x - PLAN.w / 2;
const wz = (y: number) => y - PLAN.d / 2;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (v: number) => { const t = clamp(v); return t * t * (3 - 2 * t); };
const between = (v: number, a: number, b: number) => ease((v - a) / (b - a));

export type Anchor = "exit" | "ramp" | "wc" | "delivery";
export interface Frame { p: number; anchors: Record<Anchor, { x: number; y: number }>; scanned: number }
export interface ModelOptions { rtl: boolean; still: boolean; onFrame: (frame: Frame) => void }

/**
 * Story position p:
 *   0 the whole hotel   1 findings on the plan   1.3 to 1.6 findings are fixed   2 the delivery is proven
 */
const SHOTS: { p: number; eye: [number, number, number]; look: [number, number, number] }[] = [
  { p: 0, eye: [46, 33, 65], look: [0, 9.4, 0] },
  { p: 0.35, eye: [46, 33, 65], look: [0, 9.4, 0] },
  { p: 1, eye: [-5, 60, 33], look: [0, 0, 0.5] },
  { p: 1.12, eye: [-5, 60, 33], look: [0, 0, 0.5] },
  { p: 1.32, eye: [-22, 33, 37], look: [-7, 0, -2] },
  { p: 1.66, eye: [-30, 30, 32], look: [-7, 0, -2] },
  { p: 2, eye: [16, 17, 56], look: [0.5, 1.4, 9] },
  { p: 3, eye: [7, 16, 57], look: [0.5, 1.4, 9] },
];

export function createModel(canvas: HTMLCanvasElement, options: ModelOptions) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 1, 260);
  const trash: { dispose(): void }[] = [renderer];
  const mat = (color: number, extra: THREE.MeshStandardMaterialParameters = {}) => { const m = new THREE.MeshStandardMaterial({ color, roughness: 0.88, ...extra }); trash.push(m); return surface(m, "stone"); };
  const timber = (color: number, extra: THREE.MeshStandardMaterialParameters = {}) => { const m = new THREE.MeshStandardMaterial({ color, roughness: 0.5, ...extra }); trash.push(m); return surface(m, "wood"); };
  const cube = new THREE.BoxGeometry(1, 1, 1);
  trash.push(cube);
  const box = (parent: THREE.Object3D, m: THREE.Material, x: number, y: number, z: number, w: number, h: number, d: number, shadow = true) => {
    const b = new THREE.Mesh(cube, m);
    b.position.set(x + w / 2, y + h / 2, z + d / 2);
    b.scale.set(w, h, d);
    b.castShadow = shadow; b.receiveShadow = true;
    parent.add(b);
    return b;
  };

  trash.push(studio(renderer, scene, 0.2));
  // Evening: a low warm sun, a cool sky, and lamps that are on inside the rooms.
  scene.add(new THREE.HemisphereLight(0x8ea6d2, 0x2a2430, 0.5));
  const sun = new THREE.DirectionalLight(0xffcf95, 2.1);
  sun.position.set(-30, 30, 30);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(window.innerWidth < 1024 ? 1024 : 2048);
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.05; sun.shadow.radius = 4;
  Object.assign(sun.shadow.camera, { left: -36, right: 36, top: 34, bottom: -34, near: 5, far: 120 });
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0x7fa2e6, 0.9);
  rim.position.set(30, 14, -30);
  scene.add(rim);

  // Ground: only the shadow is visible, so the page colour shows through.
  const groundGeo = new THREE.PlaneGeometry(220, 220);
  const shadowMat = new THREE.ShadowMaterial({ opacity: 0.6 });
  const ground = new THREE.Mesh(groundGeo, shadowMat);
  ground.rotation.x = -Math.PI / 2; ground.position.y = -0.62; ground.receiveShadow = true;
  scene.add(ground); trash.push(groundGeo, shadowMat);
  const grid = new THREE.GridHelper(144, 24, C.gold, C.gold);
  grid.position.y = -0.61;
  (grid.material as THREE.LineBasicMaterial).transparent = true;
  (grid.material as THREE.LineBasicMaterial).opacity = 0.1;
  scene.add(grid); trash.push(grid.geometry, grid.material as THREE.Material);

  // Floors
  box(scene, mat(C.slab), wx(-0.9), -0.6, wz(-0.9), PLAN.w + 1.8, 0.55, PLAN.d + 1.8);
  const lobbyMat = mat(C.stone, { roughness: 0.16, metalness: 0.05 });
  for (const [x, y, power, reach] of [[21, 17, 60, 17], [12, 17, 26, 9], [30, 4, 42, 13], [7, 4, 36, 12], [18, 4, 20, 9], [36, 14, 20, 9]].slice(0, window.innerWidth < 1024 ? 2 : 6) as [number, number, number, number][]) { const lamp = new THREE.PointLight(0xffb56b, power, reach, 1.9); lamp.position.set(wx(x), 2.7, wz(y)); scene.add(lamp); }
  const floors: Partial<Record<RoomId, THREE.Material>> = { lobby: lobbyMat, reception: lobbyMat, wc: mat(C.wet), "stair-a": mat(C.core), "stair-b": mat(C.core), lifts: mat(C.core) };
  const roomMat = mat(C.room);
  for (const r of ROOMS) box(scene, floors[r.id] ?? roomMat, wx(r.x), -0.05, wz(r.y), r.w, 0.06, r.h, false);

  // Walls grow out of the drawing.
  const walls = new THREE.Group();
  scene.add(walls);
  const wallMat = mat(C.wall);
  for (const w of buildWalls()) box(walls, wallMat, wx(w.x), 0, wz(w.y), w.w, WALL_H, w.d);
  const exitWall = box(walls, wallMat, wx(NEW_EXIT.from), 0, wz(-0.21), NEW_EXIT.to - NEW_EXIT.from, WALL_H, 0.42);
  const goldMat = mat(C.gold, { roughness: 0.3, metalness: 0.85 });
  const exitDoor = new THREE.Group();
  exitDoor.position.set(wx(NEW_EXIT.from), 0, wz(0));
  box(exitDoor, goldMat, 0, 0, -0.06, NEW_EXIT.to - NEW_EXIT.from, 2.5, 0.12);
  walls.add(exitDoor);

  // A little furniture gives the model its scale.
  const wood = timber(C.oak);
  const furniture = new THREE.Group();
  scene.add(furniture);
  const disc = new THREE.CylinderGeometry(0.75, 0.75, 0.75, 24);
  trash.push(disc);
  const tables: [number, number][] = [];
  for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) tables.push([24.5 + i * 3, 2.6 + j * 3.2]);
  for (const [x, y] of tables) { const m = new THREE.Mesh(disc, wood); m.position.set(wx(x), 0.38, wz(y)); m.castShadow = m.receiveShadow = true; furniture.add(m); }
  for (let i = 0; i < 4; i++) box(furniture, wood, wx(1.8 + i * 2.3), 0, wz(2.2), 1.3, 0.7, 4.6);
  box(furniture, wood, wx(11), 0, wz(18.4), 3, 1.1, 0.8);
  for (const [x, y] of [[18, 20], [18, 16], [31, 20], [31, 16]] as const) box(furniture, goldMat, wx(x), 0, wz(y), 2.2, 0.6, 1.1);
  for (const [x, y] of [[0.5, 12], [36, 12]] as const) for (let i = 0; i < 9; i++) box(furniture, wallMat, wx(x + 0.5), 0, wz(y + 0.4 + i * 0.42), 1.6, 0.2 * (i + 1), 0.42);
  const treeGeo = new THREE.IcosahedronGeometry(1.5, 1); trash.push(treeGeo);
  const treeMat = mat(0x8fa08a, { flatShading: true });
  for (const [x, y, s] of [[-4.5, 27, 1], [-1, 30, 0.75], [44.5, 28, 0.9], [47, 23, 1.15], [46, 3, 0.95], [-5, 6, 0.85]] as const) {
    const m = new THREE.Mesh(treeGeo, treeMat); m.scale.setScalar(s); m.position.set(wx(x), 1.9 * s, wz(y)); m.castShadow = true; furniture.add(m);
    box(furniture, wood, wx(x) - 0.12, -0.6, wz(y) - 0.12, 0.24, 1.4 * s, 0.24);
  }

  // The seven floors that are still only a drawing.
  const points: number[] = [];
  const line = (a: [number, number, number], b: [number, number, number]) => points.push(...a, ...b);
  const [X1, X2, Z1, Z2] = [wx(0), wx(PLAN.w), wz(0), wz(PLAN.d)];
  for (let f = 1; f <= 7; f++) {
    const y = WALL_H + (f - 1) * 3.1 + 0.2;
    for (const h of [y, y + 0.35]) { line([X1, h, Z1], [X2, h, Z1]); line([X2, h, Z1], [X2, h, Z2]); line([X2, h, Z2], [X1, h, Z2]); line([X1, h, Z2], [X1, h, Z1]); }
    for (let i = 0; i <= 14; i++) { const x = X1 + (PLAN.w / 14) * i; line([x, y + 0.35, Z2], [x, y + 3.1, Z2]); line([x, y + 0.35, Z1], [x, y + 3.1, Z1]); }
    for (let i = 1; i < 8; i++) { const z = Z1 + (PLAN.d / 8) * i; line([X2, y + 0.35, z], [X2, y + 3.1, z]); line([X1, y + 0.35, z], [X1, y + 3.1, z]); }
  }
  const top = WALL_H + 7 * 3.1 + 0.2;
  line([X1, top, Z1], [X2, top, Z1]); line([X2, top, Z1], [X2, top, Z2]); line([X2, top, Z2], [X1, top, Z2]); line([X1, top, Z2], [X1, top, Z1]);
  const towerGeo = new THREE.BufferGeometry();
  towerGeo.setAttribute("position", new THREE.Float32BufferAttribute(points, 3));
  const towerMat = new THREE.LineBasicMaterial({ color: 0xdcbb85, transparent: true, opacity: 0.55, depthWrite: false });
  const tower = new THREE.LineSegments(towerGeo, towerMat);
  scene.add(tower); trash.push(towerGeo, towerMat);
  const lineTotal = points.length / 3;

  // Findings
  const pinGeo = new THREE.SphereGeometry(0.72, 24, 16); const stemGeo = new THREE.CylinderGeometry(0.07, 0.07, 3.4, 8);
  trash.push(pinGeo, stemGeo);
  const pins = ([["exit", 12.1, 1.4, C.red], ["ramp", 2.5, 14.4, C.red], ["wc", 7.5, 14.2, C.amber]] as const).map(([id, x, y, color]) => {
    const g = new THREE.Group(); const m = mat(color, { emissive: color, emissiveIntensity: 0.35, roughness: 0.4 });
    const head = new THREE.Mesh(pinGeo, m); head.position.y = 5.2; head.castShadow = true;
    const stem = new THREE.Mesh(stemGeo, m); stem.position.y = 3.2;
    g.add(head, stem); g.position.set(wx(x), 0, wz(y)); scene.add(g);
    return { id, g, m, from: new THREE.Color(color) };
  });
  const green = new THREE.Color(C.green);

  // Eight units arrive on site.
  const tones = { side: timber(C.oakDark), shelf: timber(0xe0c08f), door: timber(C.oak), back: timber(0xe9dfcb), base: mat(C.navy) };
  const lamps: { m: THREE.MeshStandardMaterial }[] = [];
  const delivery = new THREE.Group();
  const lampGeo = new THREE.SphereGeometry(0.26, 16, 12); trash.push(lampGeo);
  for (let i = 0; i < 8; i++) {
    const g = new THREE.Group(); g.position.set(-10.2 + i * 3, -0.6, 17 + (i % 2) * 0.5);
    for (const part of WARDROBE.filter((p) => p.tone !== "shelf")) { const [x, y, z, w, h, d] = part.box; const k = 0.00155; box(g, tones[part.tone], (x - 600) * k, y * k, (300 - z - d) * k, w * k, h * k, d * k); }
    box(g, tones.shelf, -0.93, 3.42, -0.46, 1.86, 0.03, 0.92);
    const m = mat(C.gold, { emissive: C.gold, emissiveIntensity: 0.25 }); const lamp = new THREE.Mesh(lampGeo, m); lamp.position.set(0, 4.2, 0); g.add(lamp); lamps.push({ m });
    delivery.add(g);
  }
  scene.add(delivery);

  const anchorPoints: Record<Anchor, THREE.Vector3> = {
    exit: new THREE.Vector3(wx(12.1), 5.2, wz(1.4)), ramp: new THREE.Vector3(wx(2.5), 5.2, wz(14.4)), wc: new THREE.Vector3(wx(7.5), 5.2, wz(14.2)),
    delivery: new THREE.Vector3(-10.2, 3.9, 17),
  };

  let [width, height, wide] = [1, 1, false];
  let [target, p, intro] = [0, 0, options.still ? 1 : 0];
  let [raf, last, visible, dead] = [0, 0, true, false];
  const keep = pace(renderer); let shadow = "";
  const eye = new THREE.Vector3(); const look = new THREE.Vector3(); const v = new THREE.Vector3();

  function apply() {
    let i = SHOTS.findIndex((s) => s.p >= p);
    if (i < 1) i = i === 0 ? 1 : SHOTS.length - 1;
    const [a, b] = [SHOTS[i - 1]!, SHOTS[i]!];
    const k = ease((p - a.p) / (b.p - a.p));
    eye.fromArray(a.eye).lerp(v.fromArray(b.eye), k);
    look.fromArray(a.look).lerp(v.fromArray(b.look), k);
    // Narrow screens stand further back so the whole model stays in view.
    const back = wide ? clamp(2.06 / (width / height), 1.05, 1.75) : clamp(2.02 - (width / height) * 0.62, 1, 1.9);
    // Two views need more room beside the text on wide screens: the delivery, and in Arabic the corner view.
    const corner = options.rtl && wide ? between(p, 1.12, 1.32) * (1 - between(p, 1.68, 1.95)) : 0;
    const long = wide ? 1 + (options.rtl ? 0.34 : 0.04) * between(p, 1.75, 2) + 0.2 * corner : 1;
    eye.x += 11 * corner; look.x += 11 * corner;
    camera.position.copy(eye).sub(look).multiplyScalar(back * long).add(look);
    if (intro < 1) camera.position.applyAxisAngle(THREE.Object3D.DEFAULT_UP, (1 - ease(intro)) * 0.5);
    camera.lookAt(look);

    walls.scale.y = Math.max(0.015, between(intro, 0.05, 0.6));
    furniture.scale.setScalar(Math.max(0.001, between(intro, 0.45, 0.75)));
    towerGeo.setDrawRange(0, Math.floor((lineTotal / 2) * between(intro, 0.4, 1)) * 2);
    towerMat.opacity = 0.55 * (1 - between(p, 0.3, 0.7));
    tower.visible = towerMat.opacity > 0.01;

    const show = between(p, 0.75, 1) * (1 - between(p, 1.7, 1.86));
    pins.forEach((pin, n) => {
      const done = between(p, 1.36 + n * 0.08, 1.42 + n * 0.08);
      pin.g.visible = show > 0.01; pin.g.scale.setScalar(show);
      pin.m.color.copy(pin.from).lerp(green, done); pin.m.emissive.copy(pin.m.color);
    });
    const exit = between(p, 1.32, 1.44);
    exitWall.scale.y = Math.max(0.001, WALL_H * (1 - exit)); exitWall.position.y = (WALL_H * (1 - exit)) / 2; exitWall.visible = exit < 0.99;
    exitDoor.visible = exit > 0.02; exitDoor.scale.y = Math.max(0.01, exit); exitDoor.rotation.y = exit * 1.1;

    const arrive = between(p, 1.74, 2.02);
    delivery.visible = arrive > 0.01; delivery.position.z = (1 - arrive) * 14; delivery.scale.setScalar(Math.max(0.001, arrive));
    const scanned = Math.round(between(p, 2.1, 2.62) * 8);
    lamps.forEach(({ m }, n) => { m.color.set(n < scanned ? C.green : C.gold); m.emissive.copy(m.color); m.emissiveIntensity = n < scanned ? 0.7 : 0.25; });

    // Shadows are drawn again only when something that casts one has moved.
    const state = `${Math.min(intro, 0.8).toFixed(3)} ${exit.toFixed(3)} ${arrive.toFixed(3)} ${show.toFixed(2)}`;
    if (state !== shadow) { shadow = state; renderer.shadowMap.needsUpdate = true; }
    renderer.render(scene, camera);
    const anchors = {} as Frame["anchors"];
    for (const id of Object.keys(anchorPoints) as Anchor[]) { v.copy(anchorPoints[id]).project(camera); anchors[id] = { x: ((v.x + 1) / 2) * width, y: ((1 - v.y) / 2) * height }; }
    options.onFrame({ p, anchors, scanned });
  }

  // Draws only while something moves.
  function tick(now: number) {
    raf = 0;
    if (dead || !visible) { last = 0; return; }
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
    if (last) keep(dt);
    last = now;
    if (intro < 1) intro = Math.min(1, intro + dt / 2.6);
    const gap = target - p;
    p = options.still || Math.abs(gap) < 0.0008 ? target : p + gap * (1 - Math.exp(-dt * 7));
    apply();
    if (intro < 1 || p !== target) wake(); else last = 0;
  }
  function wake() { if (!raf && !dead) raf = requestAnimationFrame(tick); }

  return {
    resize(w: number, h: number, sideBySide: boolean) {
      [width, height, wide] = [w, h, sideBySide];
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, sideBySide ? 1.75 : 1.35));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // The text sits on the start side, so the model moves to the other half.
      const shift = sideBySide ? w * 0.215 * (options.rtl ? 1 : -1) : 0;
      // On phones the canvas fills the screen and the text lies on its lower part, so the model moves up.
      camera.setViewOffset(w, h, shift, sideBySide ? 0 : h * 0.03, w, h);
      camera.updateProjectionMatrix();
      wake();
    },
    seek(value: number) { target = clamp(value, 0, 3); wake(); },
    /** Draws every part once, so the first real frame has nothing left to prepare. */
    async warm() { const back = [p, intro] as const; for (const at of [0.2, 1.5, 2.6]) { if (dead) return; [p, intro] = [at, 1]; apply(); await new Promise((r) => setTimeout(r, 40)); } if (!dead) { [p, intro] = back; apply(); } },
    setVisible(value: boolean) { visible = value; if (value) wake(); },
    dispose() { dead = true; cancelAnimationFrame(raf); trash.forEach((x) => x.dispose()); },
  };
}
export type Model = ReturnType<typeof createModel>;
