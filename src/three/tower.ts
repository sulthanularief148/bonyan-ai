import * as THREE from "three";

const STOREYS = 9;
const [W, D, H] = [15, 9, 3.1];
const C = { wall: 0xf1e7d3, slab: 0xd3c8b2, concrete: 0xb5ab98, glass: 0x223a5c, light: 0xffd48a, gold: 0xc9a56c, line: 0xe3c58f, tree: 0x8fa08a, trunk: 0x9a6b36 };
const clamp = THREE.MathUtils.clamp;
const between = (p: number, a: number, b: number) => clamp((p - a) / (b - a), 0, 1);
const ease = (t: number) => t * t * (3 - 2 * t);

/** Nine storeys: first a drawing, then a frame that a crane builds, then a finished building with its lights on. */
export function createTower(canvas: HTMLCanvasElement, options: { rtl: boolean; still: boolean }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 1, 320);
  const trash: { dispose(): void }[] = [renderer];
  const mat = (color: number, extra: THREE.MeshStandardMaterialParameters = {}) => { const m = new THREE.MeshStandardMaterial({ color, roughness: 0.88, ...extra }); trash.push(m); return m; };
  const cube = new THREE.BoxGeometry(1, 1, 1);
  trash.push(cube);
  /** A box standing on y, centred on x and z. */
  const box = (parent: THREE.Object3D, m: THREE.Material, x: number, y: number, z: number, w: number, h: number, d: number) => {
    const b = new THREE.Mesh(cube, m);
    b.position.set(x, y + h / 2, z); b.scale.set(w, h, d); b.castShadow = b.receiveShadow = true;
    parent.add(b);
    return b;
  };
  const lines = (parent: THREE.Object3D, points: number[], opacity: number) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(points, 3));
    const m = new THREE.LineBasicMaterial({ color: C.line, transparent: true, opacity, depthWrite: false });
    const l = new THREE.LineSegments(g, m);
    parent.add(l); trash.push(g, m);
    return { l, g, m, count: points.length / 3 };
  };

  scene.add(new THREE.HemisphereLight(0xfff4e0, 0x3a4a66, 1.35));
  const sun = new THREE.DirectionalLight(0xfff5e6, 2.4);
  sun.position.set(-26, 44, 34); sun.target.position.set(0, 12, 0);
  sun.castShadow = true; sun.shadow.mapSize.setScalar(window.innerWidth < 1024 ? 1024 : 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.05;
  Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 34, bottom: -26, near: 5, far: 130 });
  scene.add(sun, sun.target);
  const rim = new THREE.DirectionalLight(C.gold, 1.1);
  rim.position.set(30, 14, -30); scene.add(rim);

  const groundGeo = new THREE.PlaneGeometry(240, 240); const groundMat = new THREE.ShadowMaterial({ opacity: 0.38 });
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.rotation.x = -Math.PI / 2; ground.position.y = -0.52; ground.receiveShadow = true; scene.add(ground); trash.push(groundGeo, groundMat);
  const grid = new THREE.GridHelper(160, 40, C.gold, C.gold); const gridMat = grid.material as THREE.LineBasicMaterial;
  grid.position.y = -0.51; gridMat.transparent = true; gridMat.opacity = 0.1; scene.add(grid); trash.push(grid.geometry, gridMat);

  const [wall, slab, concrete, glass, gold, trunk] = [mat(C.wall), mat(C.slab), mat(C.concrete), mat(C.glass, { roughness: 0.25, metalness: 0.3 }), mat(C.gold, { roughness: 0.5, metalness: 0.25 }), mat(C.trunk)];
  box(scene, slab, 0, -0.5, 0, W + 5, 0.5, D + 5);
  const treeGeo = new THREE.IcosahedronGeometry(1.4, 1); const leaf = mat(C.tree, { flatShading: true }); trash.push(treeGeo);
  for (const [x, z, s] of [[-12, 8, 1], [-9, 10.5, 0.75], [3, 11, 0.85], [12.5, 9.5, 1.1], [-13, -4, 0.9]] as const) {
    const t = new THREE.Mesh(treeGeo, leaf); t.scale.setScalar(s); t.position.set(x, 1.9 * s, z); t.castShadow = true; scene.add(t);
    box(scene, trunk, x, -0.5, z, 0.22, 1.3 * s, 0.22);
  }

  // Each storey has three states: outline, frame with its deck, and finished facade.
  const [bx, bz] = [6, 4];
  const storeys = Array.from({ length: STOREYS }, (_, k) => {
    const g = new THREE.Group(); g.position.y = k * H; scene.add(g);
    const p: number[] = []; const [x, z] = [W / 2, D / 2];
    for (const y of [0.02, H - 0.3, H]) p.push(-x, y, z, x, y, z, x, y, z, x, y, -z, x, y, -z, -x, y, -z, -x, y, -z, -x, y, z);
    for (let i = 0; i <= bx; i++) for (const s of [-1, 1]) p.push(-x + (W / bx) * i, 0, s * z, -x + (W / bx) * i, H - 0.3, s * z);
    for (let i = 1; i < bz; i++) for (const s of [-1, 1]) p.push(s * x, 0, -z + (D / bz) * i, s * x, H - 0.3, -z + (D / bz) * i);
    const outline = lines(g, p, 0.8);

    const frame = new THREE.Group(); g.add(frame);
    for (let i = 0; i <= 4; i++) for (const s of [-1, 0, 1]) box(frame, concrete, -W / 2 + 0.6 + ((W - 1.2) / 4) * i, 0, s * (D / 2 - 0.6), 0.45, H - 0.3, 0.45);
    box(frame, concrete, -1.8, 0, 0, 3.4, H - 0.3, 2.6);
    const deck = box(g, slab, 0, H - 0.3, 0, W + 0.5, 0.3, D + 0.5);

    const facade = new THREE.Group(); g.add(facade);
    box(facade, glass, 0, 0, 0, W - 0.5, H - 0.3, D - 0.5); box(facade, wall, 0, 0, 0, W, 0.75, D);
    for (let i = 0; i <= bx; i++) for (const s of [-1, 1]) box(facade, wall, -W / 2 + 0.25 + ((W - 0.5) / bx) * i, 0, s * (D / 2 - 0.2), 0.5, H - 0.3, 0.4);
    for (let i = 1; i < bz; i++) for (const s of [-1, 1]) box(facade, wall, s * (W / 2 - 0.2), 0, -D / 2 + (D / bz) * i, 0.4, H - 0.3, 0.5);
    const lamp = mat(C.light, { emissive: C.light, emissiveIntensity: 0 });
    for (let i = 0; i < bx; i++) if ((i * 5 + k * 3) % 7 < 4) box(facade, lamp, -W / 2 + 0.25 + ((W - 0.5) / bx) * (i + 0.5), 0.8, D / 2 - 0.27, 1.85, H - 1.2, 0.08);
    for (let i = 0; i < bz; i++) if ((i * 3 + k * 2) % 5 < 3) for (const s of [-1, 1]) box(facade, lamp, s * (W / 2 - 0.27), 0.8, -D / 2 + (D / bz) * (i + 0.5), 0.08, H - 1.2, 1.6);
    return { g, outline, frame, deck, facade, lamp };
  });

  // The crane brings each deck.
  const crane = new THREE.Group(); crane.position.set(W / 2 + 3.4, 0, -D / 2 - 0.5); scene.add(crane);
  const mast = STOREYS * H + 6; const jib = 19;
  for (const x of [-0.55, 0.55]) for (const z of [-0.55, 0.55]) box(crane, gold, x, -0.5, z, 0.16, mast + 0.5, 0.16);
  const braces: number[] = [];
  for (let y = 0; y < mast - 1; y += 1.5) for (const [a, b, c, d] of [[-1, 1, 1, 1], [1, 1, 1, -1], [1, -1, -1, -1], [-1, -1, -1, 1]] as const) braces.push(a * 0.55, y, b * 0.55, c * 0.55, y + 1.5, d * 0.55);
  lines(crane, braces, 0.9);
  const arm = new THREE.Group(); arm.position.y = mast; crane.add(arm);
  box(arm, gold, -jib / 2 + 3.2, 0, 0, jib + 6.4, 0.22, 0.5); box(arm, gold, 0, 0, 0, 1.2, 1.7, 1.2); box(arm, gold, 0, 1.7, 0, 0.2, 2.4, 0.2); box(arm, concrete, 5.6, -1.1, 0, 1.6, 1.4, 1);
  lines(arm, [0, 4.1, 0, -jib + 2, 0.2, 0, 0, 4.1, 0, -jib / 2, 0.2, 0, 0, 4.1, 0, 5.8, 0.2, 0], 0.9);
  const trolley = new THREE.Group(); arm.add(trolley); box(trolley, gold, 0, -0.35, 0, 0.9, 0.3, 0.8);
  const cable = box(trolley, gold, 0, 0, 0, 0.06, 1, 0.06);
  const load = new THREE.Group(); trolley.add(load); box(load, wall, 0, -0.3, 0, 5, 0.3, 3);
  lines(load, [0, 1.6, 0, -2.4, 0, -1.4, 0, 1.6, 0, 2.4, 0, -1.4, 0, 1.6, 0, -2.4, 0, 1.4, 0, 1.6, 0, 2.4, 0, 1.4], 0.9);

  let [width, height, wide] = [1, 1, false];
  let [target, p] = [0, 0];
  let [raf, last, visible, dead] = [0, 0, true, false];
  const look = new THREE.Vector3();

  /** p from 0 to 1: the drawing appears, storeys rise one by one, facades follow two storeys behind, then the view opens. */
  function apply() {
    const drawn = between(p, 0, 0.14);
    const q = between(p, 0.16, 0.78) * STOREYS;
    const c = between(p, 0.3, 0.88) * STOREYS;
    storeys.forEach((s, k) => {
      const t = q - k;
      const [land, grow, dress] = [between(t, 0, 0.42), ease(between(t, 0.38, 0.95)), ease(between(c - k, 0, 0.9))];
      s.outline.g.setDrawRange(0, Math.floor((s.outline.count / 2) * between(drawn * (STOREYS + 2) - k, 0, 2)) * 2);
      s.outline.m.opacity = 0.8 * (1 - between(t, 0.4, 0.9)); s.outline.l.visible = s.outline.m.opacity > 0.01;
      s.frame.visible = grow > 0.01 && dress < 0.99; s.frame.scale.y = Math.max(0.01, grow);
      // The deck lands on the storey below and is lifted by the columns that grow under it.
      s.deck.visible = land > 0.96; s.deck.position.y = 0.15 + (H - 0.3) * grow;
      s.facade.visible = dress > 0.01; s.facade.scale.y = Math.max(0.01, dress);
      s.lamp.emissiveIntensity = 0.95 * between(c - k, 0.8, 1.1);
    });
    const floor = clamp(Math.floor(q), 0, STOREYS - 1);
    const t = q - floor;
    const working = q > 0.001 && q < STOREYS;
    const carrying = working && t < 0.43;
    arm.rotation.y = -0.42 + Math.sin(p * 16) * 0.1;
    trolley.position.x = -10.4 + Math.cos(p * 12) * 1;
    const down = mast - floor * H - 0.6 - (1 - ease(between(t, 0, 0.42))) * 7;
    const cableEnd = Math.max(2, carrying ? down - 1.6 : working ? THREE.MathUtils.lerp(down - 1.6, 3, between(t, 0.45, 0.95)) : 3);
    cable.scale.y = cableEnd; cable.position.y = -cableEnd / 2 - 0.3; load.position.y = -cableEnd - 1.6; load.visible = carrying;

    // Street level first, then up with the work, then back for the whole building.
    const [climb, end] = [ease(between(p, 0.12, 0.3)), ease(between(p, 0.72, 0.98))];
    const top = q * H;
    look.set(0, THREE.MathUtils.lerp(THREE.MathUtils.lerp(13, Math.max(4.5, top - 1), climb), 15.5, end), 0);
    const turn = THREE.MathUtils.lerp(0.8, -0.52, ease(p)) * (options.rtl ? -1 : 1);
    const fit = wide ? clamp(1.6 / (width / height), 0.95, 1.5) : clamp(1.15 / (width / height), 1, 1.6);
    const far = THREE.MathUtils.lerp(THREE.MathUtils.lerp(72, 47, climb), 78, end) * fit;
    const rise = THREE.MathUtils.lerp(THREE.MathUtils.lerp(-9.5, 9, climb), 7, end);
    camera.position.set(Math.sin(turn) * far, look.y + rise, Math.cos(turn) * far);
    camera.lookAt(look);
    renderer.render(scene, camera);
  }
  function tick(now: number) {
    raf = 0;
    if (dead || !visible) { last = 0; return; }
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
    last = now;
    const gap = target - p;
    p = options.still || Math.abs(gap) < 0.0002 ? target : p + gap * (1 - Math.exp(-dt * 7));
    apply();
    if (p !== target) wake(); else last = 0;
  }
  function wake() { if (!raf && !dead) raf = requestAnimationFrame(tick); }

  return {
    resize(w: number, h: number, sideBySide: boolean) {
      [width, height, wide] = [w, h, sideBySide];
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, sideBySide ? 1.75 : 1.5));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      const shift = sideBySide ? w * 0.225 * (options.rtl ? 1 : -1) : 0;
      if (shift) camera.setViewOffset(w, h, shift, 0, w, h); else camera.clearViewOffset();
      camera.updateProjectionMatrix();
      wake();
    },
    seek(value: number) { target = clamp(value, 0, 1); wake(); },
    setVisible(value: boolean) { visible = value; if (value) wake(); },
    dispose() { dead = true; cancelAnimationFrame(raf); trash.forEach((x) => x.dispose()); },
  };
}
export type Tower = ReturnType<typeof createTower>;
