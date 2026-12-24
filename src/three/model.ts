import * as THREE from "three";
import { buildWalls, NEW_EXIT, PLAN, ROOMS, WARDROBE, type RoomId } from "./plan";

const C = { wall: 0xf8f2e6, slab: 0xd3c8b2, room: 0xe2d9c6, wet: 0xcfdadd, core: 0xcdbf9f, gold: 0xc9a56c, carrara: 0xd3d6da, saudi: 0xecd8b0, red: 0xd2402f, amber: 0xe0a63a, green: 0x2f9d74, oak: 0xc89c66, oakDark: 0xa97b4a, navy: 0x1b2c47 };
const WALL_H = 3.1;
const wx = (x: number) => x - PLAN.w / 2;
const wz = (y: number) => y - PLAN.d / 2;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (v: number) => { const t = clamp(v); return t * t * (3 - 2 * t); };
const between = (v: number, a: number, b: number) => ease((v - a) / (b - a));

export type Anchor = "exit" | "ramp" | "wc" | "lobby" | "wardrobe" | "delivery";
export interface Frame { p: number; anchors: Record<Anchor, { x: number; y: number }>; scanned: number }
export interface ModelOptions { rtl: boolean; still: boolean; onFrame: (frame: Frame) => void }

/**
 * Story position p:
 *   0 the whole hotel   1 code check   2 price   3 factory   4 payment
 * Between whole numbers the camera travels; the action of a chapter happens around p + 0.25 to p + 0.6.
 */
const SHOTS: { p: number; eye: [number, number, number]; look: [number, number, number] }[] = [
  { p: 0, eye: [46, 33, 65], look: [0, 9.4, 0] },
  { p: 0.35, eye: [46, 33, 65], look: [0, 9.4, 0] },
  { p: 1, eye: [-5, 60, 33], look: [0, 0, 0.5] },
  { p: 1.6, eye: [-5, 60, 33], look: [0, 0, 0.5] },
  { p: 2, eye: [15, 29, 47], look: [3, 0, 3.5] },
  { p: 2.6, eye: [19, 29, 45], look: [3, 0, 3.5] },
  { p: 3, eye: [13, 25, 40], look: [0, 17, 4] },
  { p: 3.6, eye: [-12, 25, 40], look: [0, 17, 4] },
  { p: 4, eye: [16, 17, 56], look: [0.5, 1.4, 9] },
  { p: 5, eye: [16, 17, 56], look: [0.5, 1.4, 9] },
];

export function createModel(canvas: HTMLCanvasElement, options: ModelOptions) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.06;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 1, 260);
  const trash: { dispose(): void }[] = [renderer];
  const mat = (color: number, extra: THREE.MeshStandardMaterialParameters = {}) => { const m = new THREE.MeshStandardMaterial({ color, roughness: 0.88, ...extra }); trash.push(m); return m; };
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

  scene.add(new THREE.HemisphereLight(0xfff4e0, 0x3a4a66, 1.5));
  const sun = new THREE.DirectionalLight(0xfff5e6, 2.55);
  sun.position.set(-20, 42, 36);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.05; sun.shadow.radius = 4;
  Object.assign(sun.shadow.camera, { left: -36, right: 36, top: 34, bottom: -34, near: 5, far: 120 });
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0xc9a56c, 0.9);
  rim.position.set(30, 14, -30);
  scene.add(rim);

  // Ground: only the shadow is visible, so the page colour shows through.
  const groundGeo = new THREE.PlaneGeometry(220, 220);
  const shadowMat = new THREE.ShadowMaterial({ opacity: 0.38 });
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
  const lobbyMat = mat(C.carrara, { roughness: 0.42 });
  const floors: Partial<Record<RoomId, THREE.Material>> = { lobby: lobbyMat, reception: lobbyMat, wc: mat(C.wet), "stair-a": mat(C.core), "stair-b": mat(C.core), lifts: mat(C.core) };
  const roomMat = mat(C.room);
  for (const r of ROOMS) box(scene, floors[r.id] ?? roomMat, wx(r.x), -0.05, wz(r.y), r.w, 0.06, r.h, false);

  // Walls grow out of the drawing.
  const walls = new THREE.Group();
  scene.add(walls);
  const wallMat = mat(C.wall);
  for (const w of buildWalls()) box(walls, wallMat, wx(w.x), 0, wz(w.y), w.w, WALL_H, w.d);
  const exitWall = box(walls, wallMat, wx(NEW_EXIT.from), 0, wz(-0.21), NEW_EXIT.to - NEW_EXIT.from, WALL_H, 0.42);
  const goldMat = mat(C.gold, { roughness: 0.5, metalness: 0.25 });
  const exitDoor = new THREE.Group();
  exitDoor.position.set(wx(NEW_EXIT.from), 0, wz(0));
  box(exitDoor, goldMat, 0, 0, -0.06, NEW_EXIT.to - NEW_EXIT.from, 2.5, 0.12);
  walls.add(exitDoor);

  // A little furniture gives the model its scale.
  const wood = mat(C.oak);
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

  // Wardrobes: one large to take apart, eight small ones for the delivery.
  const tones = { side: mat(C.oakDark, { roughness: 0.6 }), shelf: mat(0xe0c08f, { roughness: 0.6 }), door: mat(C.oak, { roughness: 0.55 }), back: mat(0xe9dfcb), base: mat(C.navy) };
  const big = new THREE.Group();
  const S = 0.0042;
  const bigParts = WARDROBE.map((part) => {
    const [x, y, z, w, h, d] = part.box;
    const mesh = box(big, tones[part.tone], (x - 600) * S, y * S, (300 - z - d) * S, w * S, h * S, d * S);
    return { mesh, home: mesh.position.clone(), out: new THREE.Vector3(part.out[0], part.out[1], -part.out[2]) };
  });
  big.position.set(0, 13, 4);
  scene.add(big);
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
    lobby: new THREE.Vector3(wx(27), 0, wz(17)), wardrobe: new THREE.Vector3(0, 13 + 2220 * S, 4), delivery: new THREE.Vector3(-10.2, 3.9, 17),
  };
  const carrara = new THREE.Color(C.carrara); const saudi = new THREE.Color(C.saudi);

  let [width, height, wide] = [1, 1, false];
  let [target, p, intro] = [0, 0, options.still ? 1 : 0];
  let [raf, last, visible, dead] = [0, 0, true, false];
  const eye = new THREE.Vector3(); const look = new THREE.Vector3(); const v = new THREE.Vector3();

  function apply() {
    let i = SHOTS.findIndex((s) => s.p >= p);
    if (i < 1) i = i === 0 ? 1 : SHOTS.length - 1;
    const [a, b] = [SHOTS[i - 1]!, SHOTS[i]!];
    const k = ease((p - a.p) / (b.p - a.p));
    eye.fromArray(a.eye).lerp(v.fromArray(b.eye), k);
    look.fromArray(a.look).lerp(v.fromArray(b.look), k);
    // Narrow screens stand further back so the whole model stays in view.
    const near = between(p, 2.7, 3) * (1 - between(p, 3.65, 3.95));
    const back = wide ? THREE.MathUtils.lerp(clamp(2.06 / (width / height), 1.05, 1.75), clamp(1.7 / (width / height), 1.02, 1.5), near) : THREE.MathUtils.lerp(clamp(2.02 - (width / height) * 0.62, 1, 1.9), 1.05, near);
    // The price and payment views are lower and longer, so on wide screens they need more room beside the text.
    const long = wide ? 1 + 0.24 * between(p, 1.7, 2) * (1 - between(p, 2.7, 3)) + 0.16 * between(p, 3.7, 4) : 1;
    camera.position.copy(eye).sub(look).multiplyScalar(back * long).add(look);
    if (intro < 1) camera.position.applyAxisAngle(THREE.Object3D.DEFAULT_UP, (1 - ease(intro)) * 0.5);
    camera.lookAt(look);

    walls.scale.y = Math.max(0.015, between(intro, 0.05, 0.6));
    furniture.scale.setScalar(Math.max(0.001, between(intro, 0.45, 0.75)));
    towerGeo.setDrawRange(0, Math.floor((lineTotal / 2) * between(intro, 0.4, 1)) * 2);
    towerMat.opacity = 0.55 * (1 - between(p, 0.3, 0.7));
    tower.visible = towerMat.opacity > 0.01;

    const show = between(p, 0.75, 1) * (1 - between(p, 1.75, 1.95));
    pins.forEach((pin, n) => {
      const done = between(p, 1.22 + n * 0.12, 1.32 + n * 0.12);
      pin.g.visible = show > 0.01; pin.g.scale.setScalar(show);
      pin.m.color.copy(pin.from).lerp(green, done); pin.m.emissive.copy(pin.m.color);
    });
    const exit = between(p, 1.2, 1.34);
    exitWall.scale.y = Math.max(0.001, WALL_H * (1 - exit)); exitWall.position.y = (WALL_H * (1 - exit)) / 2; exitWall.visible = exit < 0.99;
    exitDoor.visible = exit > 0.02; exitDoor.scale.y = Math.max(0.01, exit); exitDoor.rotation.y = exit * 1.1;

    lobbyMat.color.copy(carrara).lerp(saudi, between(p, 2.2, 2.42));

    const rise = between(p, 2.62, 2.98) * (1 - between(p, 3.72, 3.98));
    big.visible = rise > 0.01; big.scale.setScalar(Math.max(0.001, rise));
    const apart = between(p, 3.02, 3.4);
    for (const part of bigParts) part.mesh.position.copy(part.home).addScaledVector(part.out, apart * 2.3);

    const arrive = between(p, 3.7, 4.02);
    delivery.visible = arrive > 0.01; delivery.position.z = (1 - arrive) * 14; delivery.scale.setScalar(Math.max(0.001, arrive));
    const scanned = Math.round(between(p, 4.1, 4.62) * 8);
    lamps.forEach(({ m }, n) => { m.color.set(n < scanned ? C.green : C.gold); m.emissive.copy(m.color); m.emissiveIntensity = n < scanned ? 0.7 : 0.25; });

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
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, sideBySide ? 1.75 : 1.5));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // The text sits on the start side, so the model moves to the other half.
      const shift = sideBySide ? w * 0.215 * (options.rtl ? 1 : -1) : 0;
      if (shift) camera.setViewOffset(w, h, shift, 0, w, h); else camera.clearViewOffset();
      camera.updateProjectionMatrix();
      wake();
    },
    seek(value: number) { target = clamp(value, 0, 5); wake(); },
    setVisible(value: boolean) { visible = value; if (value) wake(); },
    dispose() { dead = true; cancelAnimationFrame(raf); trash.forEach((x) => x.dispose()); },
  };
}
export type Model = ReturnType<typeof createModel>;
