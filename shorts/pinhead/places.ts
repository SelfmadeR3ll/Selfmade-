// Pinhead Short · THE OTHER PLACES (P2 market, P3 dark hall, P4 inside the cube), each its own group at its own x offset. Metres.
import * as THREE from "three";
import { worldMat } from "../../kit/light";
import { paintedWood } from "../../kit/painted_wood";
import { buildCube, faceCanvas, tex } from "./cube";

export const OFFSET = { room: 0, market: 30, hall: 60, inside: 90 } as const;
const box = (w: number, h: number, d: number, mat: THREE.Material, p: [number, number, number]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(...p); m.castShadow = true; m.receiveShadow = true; return m; };
const flat = (w: number, h: number, mat: THREE.Material, rot: [number, number, number], p: [number, number, number]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.rotation.set(...rot); m.position.set(...p); m.receiveShadow = true; return m; };
/** a sign that belongs to the world (the only text allowed on screen) */
const sign = (text: string, w: number, h: number, bg: string, fg: string, p: [number, number, number], rotY = 0) => {
  const c = document.createElement("canvas"); c.width = 512; c.height = Math.round(512 * h / w); const g = c.getContext("2d")!;
  g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height); g.strokeStyle = fg; g.lineWidth = 10; g.strokeRect(10, 10, c.width - 20, c.height - 20);
  g.fillStyle = fg; g.font = `bold ${Math.round(c.height * 0.5)}px sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, c.width / 2, c.height / 2 + 4);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t })); m.position.set(...p); m.rotation.y = rotY; m.userData.noInk = true; return m;
};

export const buildMarket = () => {
  const g = new THREE.Group(), X = OFFSET.market;
  const stone = worldMat("#5a5f86"), wall = worldMat("#8b5a74"), wood = paintedWood({ base: "#8a5a34", metres: 1.4, width: 0.16, len: 0, grain: 1.2, variation: 0.09, box: true, rough: 0.7 });
  g.add(flat(10, 8, stone, [-Math.PI / 2, 0, 0], [X, 0, -2]));
  g.add(flat(10, 4.5, wall, [0, 0, 0], [X, 2.25, -3]));
  for (let i = -4; i <= 4; i++) g.add(box(0.5, 0.06, 0.5, worldMat(i % 2 ? "#6a6fa0" : "#4d5280"), [X + i * 1.1, 0.03, -1.9]));
  g.add(box(2.6, 0.08, 1.0, wood, [X, 0.9, 0.0]));                                            // counter top
  for (const s of [-1, 1]) g.add(box(0.1, 0.9, 0.9, wood, [X + s * 1.2, 0.45, 0]));
  g.add(box(2.6, 0.9, 0.06, wood, [X, 0.45, 0.45]));
  g.add(sign("ANTIQUES", 1.8, 0.45, "#2e2347", "#f0d27a", [X, 2.6, -2.9]));
  g.add(sign("NO REFUNDS", 0.8, 0.22, "#f0d27a", "#2e2347", [X + 0.85, 0.5, 0.49]));
  const awn = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.08, 1.8), worldMat("#c4453a")); awn.position.set(X, 3.0, -1.9); awn.rotation.x = 0.25; g.add(awn);
  for (const [dx, dz] of [[-2.6, -1.2], [2.4, -1.4], [-2.2, -2.2]] as [number, number][]) g.add(box(0.7, 0.7, 0.7, wood, [X + dx, 0.35, dz]));
  const cube = buildCube(0.4, 0.8); cube.position.set(X, 0.94, 0); g.add(cube);
  const lamp = new THREE.PointLight("#ffb050", 4, 8, 1.6); lamp.position.set(X + 1.9, 2.9, -0.8); g.add(lamp);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 12), new THREE.MeshBasicMaterial({ color: "#ffd27a" })); bulb.position.copy(lamp.position); bulb.userData.noInk = true; g.add(bulb);
  return { g, lamp: [X + 1.9, 2.9, -0.8] as [number, number, number] };
};

export const buildHall = () => {
  const g = new THREE.Group(), X = OFFSET.hall;
  const floor = worldMat("#4a3f86"), wall = worldMat("#5a4a9e"), col = worldMat("#7a68c0");
  g.add(flat(12, 12, floor, [-Math.PI / 2, 0, 0], [X, 0, -3]));
  g.add(flat(12, 6, wall, [0, 0, 0], [X, 3, -4.5]));
  for (const s of [-1, 1]) g.add(flat(12, 6, wall, [0, -s * Math.PI / 2, 0], [X + s * 5.5, 3, -3]));
  for (const s of [-1, 1]) for (const z of [-0.5, -3]) { const pc = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 5.6, 14), col); pc.position.set(X + s * 3.2, 2.8, z); pc.castShadow = true; g.add(pc); }
  g.add(sign("ROOM 4", 0.9, 0.3, "#1a1433", "#ff9a5a", [X + 2.6, 2.2, -4.45]));
  const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.4, 1.1, 18), worldMat("#6a5aa8")); ped.position.set(X, 0.55, -1.0); ped.castShadow = true; g.add(ped);
  const cube = buildCube(0.4, 1.3); cube.position.set(X, 1.1, -1.0); g.add(cube);
  const glow = new THREE.PointLight("#ff8a4a", 7, 12, 1.4); glow.position.set(X, 1.8, -0.7); g.add(glow);
  return { g, cube, glow, lamp: [X, 1.8, -0.7] as [number, number, number] };
};

/** chains: 7 thin links from the wall to the captain's chest + a hook at the end */
export const buildChains = (parent: THREE.Object3D) => {
  const X = OFFSET.hall, anchors: [number, number, number][] = [[-3, 3.2, -4], [3, 3.4, -4], [-5, 1.8, -2], [5, 2, -2], [-4, 0.2, -3.5], [4, 0.4, -3.5], [0, 4.8, -2.5]];
  const mat = worldMat("#9aa0c8", { shine: 0.8 }), hookM = worldMat("#d8dcf6", { shine: 0.9 }), list = anchors.map(() => {
    const grp = new THREE.Group(), rod = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1, 8), mat), hook = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.22, 8), hookM);
    rod.castShadow = true; grp.add(rod, hook); parent.add(grp); return { grp, rod, hook }; });
  /** k = how many chains (0..7, fractional = the last one is flying in), target = captain's chest (world), pull = 0-1 tension */
  return (k: number, target: THREE.Vector3, F: number) => list.forEach((c, i) => {
    const t = Math.max(0, Math.min(1, k - i)); c.grp.visible = t > 0.001; if (!c.grp.visible) return;
    const a = new THREE.Vector3(X + anchors[i][0] * 0.9, anchors[i][1], anchors[i][2]), off = new THREE.Vector3(Math.sin(F * 0.2 + i) * 0.04 + (i % 2 ? 0.1 : -0.1), (i % 3 - 1) * 0.12, 0.12);
    const tip = a.clone().lerp(target.clone().add(off), t), d = tip.clone().sub(a), len = Math.max(0.01, d.length());
    c.rod.scale.set(1, len, 1); c.rod.position.copy(a.clone().add(tip).multiplyScalar(0.5)); c.rod.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
    c.hook.position.copy(tip); c.hook.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize().negate()); c.rod.position.sub(new THREE.Vector3(0, 0, 0)); });
};

export const buildInside = () => {
  const g = new THREE.Group(), X = OFFSET.inside, plates: THREE.Mesh[] = [], gears: THREE.Mesh[] = [];
  const mazeMat = (seed: number, e: number) => new THREE.MeshStandardMaterial({ map: tex(faceCanvas(seed, false)), emissiveMap: tex(faceCanvas(seed, true)), emissive: new THREE.Color("#ffb83a"), emissiveIntensity: e, roughness: 0.5, metalness: 0.1 });
  const brass = worldMat("#c8962e", { shine: 0.8 }), dark = worldMat("#241a44");
  // floor = the inside of one face (big glowing maze); four tall walls = four more faces; a ceiling = the sixth
  g.add(flat(8, 8, mazeMat(11, 1.6), [-Math.PI / 2, 0, 0], [X, 0, 0]));
  g.add(flat(8, 8, mazeMat(17, 0.9), [Math.PI / 2, 0, 0], [X, 5, 0]));
  for (const [ry, p2] of [[0, [X, 2.5, -4]], [Math.PI, [X, 2.5, 4]], [Math.PI / 2, [X - 4, 2.5, 0]], [-Math.PI / 2, [X + 4, 2.5, 0]]] as [number, [number, number, number]][]) g.add(flat(8, 5, mazeMat(23 + Math.round(ry * 3), 1.1), [0, ry, 0], p2));
  // six sliding plates in dark channels, each with a numeral on top
  const NUM = ["I", "II", "III", "IV", "V", "VI"];
  for (let i = 0; i < 6; i++) { const z = -2.5 + i * 1.0;
    g.add(box(7, 0.04, 0.9, worldMat("#3a2a10", { emissive: "#7a5410", e: 0.8 }), [X, 0.02, z]));
    const pl = box(2.2, 0.4, 0.8, worldMat("#e0ac3a", { emissive: "#ffb83a", e: 0.4, shine: 0.6 }), [X, 0.24, z]); g.add(pl); plates.push(pl);
    const lab = sign(NUM[i], 0.7, 0.5, "#c8962e", "#2a1a08", [0, 0.206, 0]); lab.rotation.x = -Math.PI / 2; pl.add(lab); }
  // a ring of turning gears in the middle and two pillars
  for (let i = 0; i < 3; i++) { const t = new THREE.Mesh(new THREE.CylinderGeometry(0.7 - i * 0.15, 0.7 - i * 0.15, 0.16, 14), brass); t.position.set(X + (i - 1) * 1.8, 2.2 + (i % 2) * 0.5, -3.7); t.rotation.x = Math.PI / 2; t.castShadow = true; g.add(t); gears.push(t); }
  const l1 = new THREE.PointLight("#ffb83a", 26, 22, 1.2); l1.position.set(X, 3.4, 0); g.add(l1);
  const l2 = new THREE.PointLight("#ffd9a0", 9, 14, 1.4); l2.position.set(X + 1.5, 1.2, 2.5); g.add(l2);
  return { g, plates, gears, update: (F: number) => { plates.forEach((p, i) => { p.position.x = X + Math.sin(F * 0.06 + i * 1.1) * 2.2; }); gears.forEach((t, i) => { t.rotation.y = F * 0.07 * (i % 2 ? -1 : 1); }); } };
};
