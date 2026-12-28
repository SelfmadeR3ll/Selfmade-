// Bloody Mary Short · THE WORLD: a dark sleepover bathroom. Metres. One place: tiled walls, a sink with a candle, a tall mirror that is a window into a second, dim room.
import * as THREE from "three";
import { palette, mountLight, worldMat } from "../../kit/light";
import { inkOutline, INK } from "../../kit/ink";
import { applySiteLight, inkMat, paintMat, type Lamp } from "../../kit/character/paint";
import { ROOM, MIRROR, D_SCALE } from "./layout";

const box = (w: number, h: number, d: number, mat: THREE.Material, p: [number, number, number]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(...p); m.castShadow = true; m.receiveShadow = true; return m; };
export const canvasTex = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")!); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const rnd = (s: number) => { const x = Math.sin(s * 127.1 + 31.7) * 43758.5453; return x - Math.floor(x); };

/** tiled wall with a transparent hole where the mirror is (alphaTest): the glass is a window into a second room behind it */
const wallTex = () => canvasTex(1600, 1100, (g) => {
  g.fillStyle = "#7f93b0"; g.fillRect(0, 0, 1600, 1100);
  for (let r = 0; r < 14; r++) for (let c = 0; c < 20; c++) { g.fillStyle = (r + c) % 2 ? "#8ba0be" : "#7b8fad"; g.fillRect(c * 80 + 2, r * 80 + 2, 76, 76); }
  for (let i = 0; i < 60; i++) { g.fillStyle = "rgba(20,30,60,0.10)"; g.beginPath(); g.ellipse(rnd(i) * 1600, rnd(i + 3) * 1100, 40 + rnd(i + 5) * 80, 20 + rnd(i + 7) * 50, 0, 0, 7); g.fill(); }
  const px = (m: number) => (m + ROOM.w / 2) / ROOM.w * 1600, py = (m: number) => (1 - m / ROOM.h) * 1100, x0 = px(MIRROR.x - MIRROR.w / 2), x1 = px(MIRROR.x + MIRROR.w / 2), y0 = py(MIRROR.y1), y1 = py(MIRROR.y0);
  g.clearRect(x0, y0, x1 - x0, y1 - y0);
  g.strokeStyle = "#2a2230"; g.lineWidth = 34; g.strokeRect(x0 - 17, y0 - 17, x1 - x0 + 34, y1 - y0 + 34);
  g.strokeStyle = "#c9a45a"; g.lineWidth = 8; g.strokeRect(x0 - 3, y0 - 3, x1 - x0 + 6, y1 - y0 + 6);
});
const floorTex = () => canvasTex(512, 512, (g) => { for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { g.fillStyle = (r + c) % 2 ? "#d8dee8" : "#2e3446"; g.fillRect(c * 128, r * 128, 128, 128); } g.fillStyle = "rgba(10,14,30,0.25)"; for (let i = 0; i < 30; i++) g.fillRect(rnd(i) * 512, rnd(i + 2) * 512, 40, 4); });
const glassTex = () => canvasTex(256, 512, (g) => { const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, "#1a2848"); gr.addColorStop(1, "#33466f"); g.fillStyle = gr; g.fillRect(0, 0, 256, 512);
  for (let r = 0; r < 12; r++) for (let c = 0; c < 6; c++) { g.fillStyle = (r + c) % 2 ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.06)"; g.fillRect(c * 43, r * 43, 43, 43); } });

const buildCandle = () => { const g = new THREE.Group(), wax = worldMat("#f4ead0"), flame = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.12, 10), new THREE.MeshBasicMaterial({ color: "#ffb347" })), core = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.08, 10), new THREE.MeshBasicMaterial({ color: "#fff1b8" }));
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.2, 14), wax); body.position.y = 0.1; flame.position.y = 0.26; core.position.y = 0.245;
  const holder = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.05, 0.03, 14), worldMat("#c9a45a", { shine: 0.7 })); holder.position.y = -0.01;
  const glow = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 12), new THREE.MeshBasicMaterial({ color: "#ffb060", transparent: true, opacity: 0.0, depthWrite: false })); glow.position.y = 0.26;
  const light = new THREE.PointLight("#ff9a48", 16, 7.5, 1.3); light.position.y = 0.3; g.add(body, flame, core, holder, glow, light); return { g, flame, light, glow }; };

const buildRoom = () => {
  const g = new THREE.Group(), z0 = ROOM.back;
  const wt = wallTex(), wall = new THREE.Mesh(new THREE.PlaneGeometry(ROOM.w, ROOM.h), new THREE.MeshStandardMaterial({ map: wt, transparent: true, alphaTest: 0.5, roughness: 0.85 })); wall.position.set(0, ROOM.h / 2, z0); g.add(wall);
  const ft = floorTex(); ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(5, 5);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(ROOM.w + 2, 14), new THREE.MeshStandardMaterial({ map: ft, roughness: 0.55 })); floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, z0 + 7); floor.receiveShadow = true; g.add(floor);
  for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(12, ROOM.h), new THREE.MeshStandardMaterial({ color: "#6a7fa0", roughness: 0.9 })); w.rotation.y = -s * Math.PI / 2; w.position.set(s * ROOM.w / 2, ROOM.h / 2, z0 + 6); g.add(w); }
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(ROOM.w, 12), new THREE.MeshStandardMaterial({ color: "#222b48", side: THREE.DoubleSide })); ceil.rotation.x = Math.PI / 2; ceil.position.set(0, ROOM.h, z0 + 6); g.add(ceil);
  // the sink on the left, with the candle's twin shelf
  g.add(box(0.8, 0.12, 0.5, worldMat("#e8edf5"), [-1.4, 0.92, z0 + 0.3]), box(0.14, 0.9, 0.14, worldMat("#e8edf5"), [-1.4, 0.45, z0 + 0.3]));
  const basin = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.2, 0.1, 22), worldMat("#cfd8e6")); basin.position.set(-1.4, 0.98, z0 + 0.3); g.add(basin);
  const tapA = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.22, 8), worldMat("#c9a45a", { shine: 0.8 })); tapA.position.set(-1.4, 1.08, z0 + 0.12); g.add(tapA);
  // the mirror room behind the glass: a dim copy of the bathroom
  const mr = new THREE.Group(), gt = glassTex(); mr.position.set(0, 0, z0);
  const mw = (w: number, h: number, p: [number, number, number], r: [number, number, number], c: string) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: c, map: gt, side: THREE.DoubleSide })); m.position.set(...p); m.rotation.set(...r); return m; };
  const dz = -MIRROR.depth, cy = (MIRROR.y0 + MIRROR.y1) / 2, hh = MIRROR.y1 - MIRROR.y0;
  mr.add(mw(MIRROR.w + 0.4, hh + 0.4, [MIRROR.x, cy, dz], [0, 0, 0], "#7d93c4"), mw(MIRROR.depth, hh + 0.4, [MIRROR.x - MIRROR.w / 2, cy, dz / 2], [0, Math.PI / 2, 0], "#4a5d8a"), mw(MIRROR.depth, hh + 0.4, [MIRROR.x + MIRROR.w / 2, cy, dz / 2], [0, Math.PI / 2, 0], "#4a5d8a"), mw(MIRROR.w, MIRROR.depth, [MIRROR.x, MIRROR.y1, dz / 2], [Math.PI / 2, 0, 0], "#2a3552"));
  const mfl = new THREE.Mesh(new THREE.PlaneGeometry(MIRROR.w, MIRROR.depth), new THREE.MeshStandardMaterial({ map: ft, roughness: 0.4, side: THREE.DoubleSide })); mfl.rotation.x = -Math.PI / 2; mfl.position.set(MIRROR.x, MIRROR.y0, dz / 2); mr.add(mfl);
  const rl = new THREE.PointLight("#ff3a3a", 0, 6, 1.5); rl.position.set(MIRROR.x, 1.5, MIRROR.depth * -0.2); mr.add(rl); g.add(mr);
  const fog = new THREE.Mesh(new THREE.PlaneGeometry(MIRROR.w, hh), new THREE.MeshBasicMaterial({ color: "#d8e4ff", transparent: true, opacity: 0.0, depthWrite: false })); fog.position.set(MIRROR.x, cy, z0 + 0.02); g.add(fog);
  // cracked glass over the mirror + a row of candles on the floor below it (folklore ritual look, original drawing)
  const crack = new THREE.Mesh(new THREE.PlaneGeometry(MIRROR.w, hh), new THREE.MeshBasicMaterial({ map: canvasTex(512, 700, (c) => { c.strokeStyle = "rgba(235,242,255,0.85)"; c.lineWidth = 3; const cx = 330, cy = 250; for (let i = 0; i < 11; i++) { const a = i * 0.57 + 0.2; let x = cx, y = cy; c.beginPath(); c.moveTo(x, y); for (let s = 0; s < 6; s++) { x += Math.cos(a + (rnd(i * 9 + s) - 0.5) * 0.5) * (50 + rnd(i + s) * 60); y += Math.sin(a + (rnd(i * 7 + s) - 0.5) * 0.5) * (50 + rnd(i + s) * 60); c.lineTo(x, y); } c.stroke(); } c.lineWidth = 2; for (let r = 1; r < 4; r++) { c.beginPath(); for (let i = 0; i <= 11; i++) { const a = i * 0.57 + 0.2, d = r * 55 + rnd(i + r) * 14; c.lineTo(cx + Math.cos(a) * d, cy + Math.sin(a) * d); } c.stroke(); } }), transparent: true, depthWrite: false })); crack.position.set(MIRROR.x, cy, z0 + 0.03); g.add(crack);
  for (let i = 0; i < 9; i++) { const x = -0.95 + i * 0.24, hgt = 0.12 + rnd(i) * 0.16, cd = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, hgt, 10), worldMat("#f4ead0")); cd.position.set(x, hgt / 2, z0 + 0.3 + (i % 2) * 0.12); const fl = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.07, 8), new THREE.MeshBasicMaterial({ color: "#ffb347" })); fl.position.set(x, hgt + 0.04, cd.position.z); g.add(cd, fl); }
  const rowLight = new THREE.PointLight("#ff8a3c", 6, 5, 1.4); rowLight.position.set(0, 0.45, z0 + 0.6); g.add(rowLight);
  const door = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 2.1), new THREE.MeshBasicMaterial({ color: "#ffe9b8", transparent: true, opacity: 0.9 })); door.position.set(ROOM.w / 2 - 0.02, 1.05, z0 + 3.0); door.rotation.y = -Math.PI / 2; door.visible = false; g.add(door);
  return { g, mr, fog, door, rl, mirrorLamp: [0, 1.6, z0 - 0.4] as [number, number, number], zBack: z0 + dz };
};
export type S = { candleAt: [number, number, number]; fog: number; flicker: number; dread?: number; hand?: { vis: boolean; x: number; y: number; k: number; splay: number } };
export const S0: S = { candleAt: [0.5, 1.0, -0.4], fog: 0, flicker: 1 };
export const mountWorld = (scene: THREE.Scene, gl: THREE.WebGLRenderer) => {
  gl.toneMapping = THREE.NeutralToneMapping; gl.toneMappingExposure = 1.0;
  const P = palette("#a9bff0", "#5a6fb0", "#ffb060");
  const L = mountLight(scene, gl, P, { sun: [-0.3, 0.8, 0.6], strength: 0.3, fill: 0.85, warm: "#bcd0ff", soft: 2.0, skyCol: "#9fb4e6", groundCol: "#4a5a88", map: 2048 });
  const room = buildRoom(), candle = buildCandle();
  room.g.traverse((o) => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).receiveShadow = true; }); inkOutline(room.g, { width: 0.02, min: 3.2, max: 7 }); inkOutline(candle.g, { width: 0.02, min: 3, max: 6 });
  scene.add(room.g, candle.g); scene.background = new THREE.Color("#141a30");
  const hand = new THREE.Group(), hm = worldMat("#d4cdd6"); const palm = new THREE.Mesh(new THREE.SphereGeometry(0.09, 14, 10), hm); palm.scale.set(1, 1.15, 0.4); hand.add(palm); const fingers: THREE.Mesh[] = [];
  for (let i = 0; i < 5; i++) { const f = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.02, 0.16, 8), hm); f.userData.a = (i - 2) * 0.32; f.userData.i = i; hand.add(f); fingers.push(f); }
  inkOutline(hand, { width: 0.02, min: 3, max: 6 }); hand.visible = false; hand.position.z = ROOM.back + 0.07; scene.add(hand);
  const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); scene.add(chars);
  const refl = new THREE.Group(); refl.scale.setScalar(0.42); refl.position.set(MIRROR.x, MIRROR.y0, room.zBack + 0.6); scene.add(refl);
  return { L, chars, refl, room, candle,
    update: (F: number, cam: THREE.PerspectiveCamera, st: S = S0) => { L.fit(cam, 26, 10); INK.color.set("#0c1020"); candle.g.position.set(...st.candleAt);
      const k = st.flicker * (1 + 0.1 * Math.sin(F * 0.7) + 0.06 * Math.sin(F * 1.9)); candle.flame.scale.set(1, k, 1); candle.light.intensity = 16 * k; (room.fog.material as THREE.MeshBasicMaterial).opacity = st.fog; room.rl.intensity = 9 * (st.dread ?? 0); const h = st.hand; hand.visible = !!h?.vis; if (h) { hand.position.x = h.x; hand.position.y = h.y; hand.scale.setScalar(h.k); fingers.forEach((f) => { const a = f.userData.a * (0.6 + 0.9 * h.splay) + (f.userData.i === 0 ? -0.5 : 0); f.position.set(Math.sin(a) * 0.15, 0.07 + Math.cos(a) * 0.1, 0); f.rotation.z = -a; }); } },
    siteLight: (group: THREE.Object3D, boost = 1) => { const q = group.worldToLocal(new THREE.Vector3(...candle.g.position.toArray().map((v, i) => (i === 1 ? v + 0.3 : v)) as [number, number, number]));
      const lamps: Lamp[] = [{ pos: [q.x, q.y, q.z], color: "#ff9a48", strength: 1.3 * boost, reach: 5 / D_SCALE }]; applySiteLight(group, { color: "#c4d4ff", ambient: "#7f8fb8", lamps }); },
  };
};
export { inkMat, paintMat };
