// La Llorona Short · THE WORLD: a moonlit riverbank, weeping willows, reeds, a wooden pier, drifting lights. Metres.
import * as THREE from "three";
import { palette, mountLight, worldMat } from "../../kit/light";
import { inkOutline, INK } from "../../kit/ink";
import { applySiteLight, type Lamp } from "../../kit/character/paint";
import { D_SCALE } from "./layout";

export const rnd = (s: number) => { const x = Math.sin(s * 127.1 + 31.7) * 43758.5453; return x - Math.floor(x); };
export const canvasTex = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")!); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
export const skyTex = (top = "#070d1e", mid = "#16305a", low = "#5d7fae", moon = true) => canvasTex(1024, 512, (g) => { const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, top); gr.addColorStop(0.55, mid); gr.addColorStop(1, low); g.fillStyle = gr; g.fillRect(0, 0, 1024, 512);
  g.fillStyle = "rgba(255,255,255,0.75)"; for (let i = 0; i < (moon ? 120 : 30); i++) { g.beginPath(); g.arc(rnd(i) * 1024, rnd(i + 5) * 300, 1 + rnd(i + 9) * 1.8, 0, 7); g.fill(); }
  if (moon) { const mg = g.createRadialGradient(540, 230, 4, 540, 230, 130); mg.addColorStop(0, "#fffdf0"); mg.addColorStop(0.2, "#f6f1d8"); mg.addColorStop(0.21, "rgba(215,230,250,0.4)"); mg.addColorStop(1, "rgba(215,230,250,0)"); g.fillStyle = mg; g.fillRect(380, 90, 320, 280); }
  g.fillStyle = "#0b1524"; for (let i = 0; i < 40; i++) { const x = i * 28, h = 22 + rnd(i) * 40; g.beginPath(); g.moveTo(x - 14, 512); g.lineTo(x, 512 - 160 - h); g.lineTo(x + 14, 512); g.fill(); } });
export const waterTex = () => canvasTex(512, 512, (g) => { const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, "#0e2a4a"); gr.addColorStop(1, "#173e63"); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(210,230,255,${0.05 + rnd(i) * 0.12})`; g.fillRect(180 + (rnd(i + 2) - 0.5) * 110 * (0.3 + i / 90), i * 5.6, 10 + rnd(i + 3) * 60, 2.5); }
  for (let i = 0; i < 40; i++) { g.fillStyle = "rgba(255,255,255,0.05)"; g.fillRect(rnd(i + 11) * 512, rnd(i + 12) * 512, 30 + rnd(i) * 80, 2); } });
const grassTex = () => canvasTex(512, 512, (g) => { g.fillStyle = "#24442f"; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 300; i++) { const v = 34 + rnd(i) * 44; g.fillStyle = `rgba(${v},${v + 52},${v - 6},0.55)`; g.beginPath(); g.ellipse(rnd(i + 3) * 512, rnd(i + 4) * 512, 5 + rnd(i + 5) * 18, 2 + rnd(i + 6) * 6, rnd(i), 0, 7); g.fill(); } });
const dirtTex = () => canvasTex(512, 128, (g) => { g.fillStyle = "#5e4b38"; g.fillRect(0, 0, 512, 128); for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(${86 + rnd(i) * 50},${70 + rnd(i + 1) * 40},${52 + rnd(i + 2) * 30},0.7)`; g.fillRect(rnd(i + 3) * 512, rnd(i + 4) * 128, 8 + rnd(i + 5) * 22, 3); } });
const woodTex = () => canvasTex(256, 256, (g) => { g.fillStyle = "#5a4330"; g.fillRect(0, 0, 256, 256); for (let r = 0; r < 8; r++) { g.fillStyle = r % 2 ? "#6a5039" : "#4d3827"; g.fillRect(0, r * 32, 256, 28); g.fillStyle = "#2a1c12"; g.fillRect(0, r * 32 + 28, 256, 4); } });

/** A weeping willow: trunk, a flat crown, and many long hanging strands. */
export const willow = (h: number, seed: number) => { const g = new THREE.Group(), bark = worldMat("#3a2c22");
  const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.38, h * 0.55, 9), bark); tr.position.y = h * 0.275; tr.rotation.z = (rnd(seed) - 0.5) * 0.12; g.add(tr);
  for (let k = 0; k < 5; k++) { const cr = new THREE.Mesh(new THREE.SphereGeometry(h * (0.2 + 0.05 * rnd(seed + k)), 12, 8), new THREE.MeshStandardMaterial({ color: k % 2 ? "#4a8a52" : "#3f7a4a", emissive: "#1f4a2a", emissiveIntensity: 0.7, roughness: 1 })); cr.scale.set(1.1, 0.5, 1.1); const aa = k * 1.26 + seed; cr.position.set(Math.cos(aa) * h * 0.14 * (k ? 1 : 0), h * (0.64 + 0.03 * (k % 2)), Math.sin(aa) * h * 0.14 * (k ? 1 : 0)); g.add(cr); }
  for (let i = 0; i < 90; i++) { const a = (i / 90) * Math.PI * 2 + rnd(seed + i) * 0.2, R = h * (0.2 + rnd(seed + i + 1) * 0.18), L = h * (0.38 + rnd(seed + i + 2) * 0.22);
    const s = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.05, L, 4), new THREE.MeshStandardMaterial({ color: i % 3 ? "#5a9a5a" : "#437a4c", emissive: "#244a2c", emissiveIntensity: 0.6, roughness: 1 })); s.position.set(Math.cos(a) * R, h * 0.62 - L / 2 + 0.05, Math.sin(a) * R); s.rotation.z = Math.cos(a) * 0.1; s.rotation.x = Math.sin(a) * 0.1; g.add(s); }
  return g; };
export const reeds = (n: number, seed: number, spread = 1.6) => { const g = new THREE.Group(), m = worldMat("#4b6b3a"), dk = worldMat("#3a2a1c");
  for (let i = 0; i < n; i++) { const h = 0.9 + rnd(seed + i) * 0.9, r = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.02, h, 4), m); r.position.set((rnd(seed + i + 3) - 0.5) * spread, h / 2, (rnd(seed + i + 4) - 0.5) * 0.5); r.rotation.z = (rnd(seed + i + 5) - 0.5) * 0.35; g.add(r);
    if (i % 3 === 0) { const t = new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.18, 3, 6), dk); t.position.set(r.position.x + Math.sin(r.rotation.z) * -h / 2, h - 0.05, r.position.z); g.add(t); } }
  return g; };
export const pier = (len = 6) => { const g = new THREE.Group(), wt = woodTex(); wt.wrapS = wt.wrapT = THREE.RepeatWrapping; wt.repeat.set(1, len / 1.4);
  const deck = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.12, len), new THREE.MeshStandardMaterial({ map: wt, roughness: 0.95 })); deck.position.set(0, 0.38, -len / 2); g.add(deck);
  for (let i = 0; i <= len; i += 1.5) for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.4, 6), worldMat("#2d2018")); p.position.set(s * 0.7, 0.25, -i); g.add(p); } return g; };
export const lantern = (c = "#ffb050") => { const g = new THREE.Group(); const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 2.1, 6), worldMat("#2d2018")); post.position.y = 1.05; const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 5), worldMat("#2d2018")); arm.rotation.z = Math.PI / 2; arm.position.set(0.22, 2.05, 0);
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.34, 0.26), new THREE.MeshBasicMaterial({ color: c, toneMapped: false })); box.position.set(0.46, 1.86, 0); const cap = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.14, 4), worldMat("#2d2018")); cap.position.set(0.46, 2.1, 0); cap.rotation.y = Math.PI / 4;
  g.add(post, arm, box, cap); return g; };
export const orbs = (n: number, seed: number, w = 8, depth = 5, z0 = -4) => { const g = new THREE.Group(); for (let i = 0; i < n; i++) { const o = new THREE.Mesh(new THREE.SphereGeometry(0.07 + rnd(seed + i) * 0.06, 8, 8), new THREE.MeshBasicMaterial({ color: "#8fe9ff", toneMapped: false })); o.position.set((rnd(seed + i + 1) - 0.5) * w, 0.5 + rnd(seed + i + 2) * 1.7, z0 - rnd(seed + i + 3) * depth); g.add(o);
  const h = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 8), new THREE.MeshBasicMaterial({ color: "#8fe9ff", transparent: true, opacity: 0.16, depthWrite: false })); h.position.copy(o.position); g.add(h); } return g; };
export const shoes = () => { const g = new THREE.Group(); for (const s of [-1, 1]) { const sole = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.025, 0.24), worldMat("#f2e6cc")); sole.position.set(s * 0.12, 0.013, 0); const up = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: "#e0342c", roughness: 0.5, emissive: "#6a0f0c", emissiveIntensity: 0.5 })); up.scale.set(1.0, 0.8, 1.55); up.position.set(s * 0.12, 0.026, -0.02); const strap = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.015, 0.025), worldMat("#f2e6cc")); strap.position.set(s * 0.12, 0.085, 0.0); const bt = new THREE.Mesh(new THREE.SphereGeometry(0.014, 6, 6), worldMat("#f6d27a")); bt.position.set(s * 0.12 + 0.05, 0.085, 0); g.add(sole, up, strap, bt); g.rotation.y = 0.2; } return g; };
export const ripples = (n: number, x: number, z: number, r0 = 0.3) => { const g = new THREE.Group(); for (let i = 0; i < n; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(r0 + i * 0.34, 0.012, 4, 40), new THREE.MeshBasicMaterial({ color: "#cfe6ff", transparent: true, opacity: 0.5 - i * 0.1, depthWrite: false })); t.rotation.x = Math.PI / 2; t.position.set(x, 0.03, z); g.add(t); } return g; };
export const glowTex = () => canvasTex(256, 256, (g) => { const r = g.createRadialGradient(128, 128, 6, 128, 128, 126); r.addColorStop(0, "rgba(220,240,255,0.55)"); r.addColorStop(0.5, "rgba(170,210,255,0.22)"); r.addColorStop(1, "rgba(150,200,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 256, 256); });
let GT: THREE.Texture | null = null;
export const aura = (r = 1.1, _c = "", o = 1) => { GT = GT ?? glowTex(); const a = new THREE.Mesh(new THREE.PlaneGeometry(r * 3.0, r * 4.2), new THREE.MeshBasicMaterial({ map: GT, transparent: true, opacity: o, depthWrite: false, toneMapped: false })); return a; };
export const adobe = (c = "#b8946e") => { const g = new THREE.Group(); const body = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.3, 2.2), worldMat(c)); body.position.y = 1.15; const door = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.5, 0.06), new THREE.MeshBasicMaterial({ color: "#ffb050", toneMapped: false })); door.position.set(0, 0.8, 1.12);
  const fr = new THREE.Mesh(new THREE.BoxGeometry(0.96, 1.62, 0.05), worldMat("#2d2018")); fr.position.set(0, 0.84, 1.1); for (let i = 0; i < 5; i++) { const v = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.5, 8), worldMat("#4a3322")); v.rotation.x = Math.PI / 2; v.position.set(-1.2 + i * 0.6, 2.2, 1.35); g.add(v); }
  const win = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.05), new THREE.MeshBasicMaterial({ color: "#ffd27a", toneMapped: false })); win.position.set(1.05, 1.4, 1.12); g.add(body, fr, door, win); return g; };

const buildScene = () => {
  const g = new THREE.Group();
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(70, 34), new THREE.MeshBasicMaterial({ map: skyTex() })); sky.position.set(0, 10, -26); g.add(sky);
  const gr = grassTex(); gr.wrapS = gr.wrapT = THREE.RepeatWrapping; gr.repeat.set(5, 3);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(40, 16), new THREE.MeshStandardMaterial({ map: gr, roughness: 0.95 })); ground.rotation.x = -Math.PI / 2; ground.position.set(0, 0, 6); ground.receiveShadow = true; g.add(ground);
  const wt = waterTex(), water = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), new THREE.MeshStandardMaterial({ map: wt, roughness: 0.25, metalness: 0.1, emissive: "#0c2036", emissiveIntensity: 0.6 })); water.rotation.x = -Math.PI / 2; water.position.set(0, -0.06, -17); g.add(water);
  const path = new THREE.Mesh(new THREE.PlaneGeometry(40, 2.4), new THREE.MeshStandardMaterial({ map: dirtTex(), roughness: 1 })); path.rotation.x = -Math.PI / 2; path.position.set(0, 0.012, 2.8); g.add(path);
  const lip = new THREE.Mesh(new THREE.BoxGeometry(40, 0.18, 0.5), worldMat("#3a3022")); lip.position.set(0, 0.02, -2.1); g.add(lip);
  for (const [x, h, z, s] of [[-5.4, 7.2, -0.6, 1], [5.8, 6.6, -1.0, 2], [-9.5, 7.6, -3.0, 3], [10, 7, -3.4, 4], [-2.2, 6.0, -9.0, 5], [4.5, 6.4, -11.0, 6]] as const) { const w = willow(h, s); w.position.set(x, 0, z); g.add(w); }
  for (const [x, z, s] of [[-3.2, -1.6, 1], [3.0, -1.7, 7], [-7.5, -1.8, 13], [7.8, -1.9, 19], [0.4, -1.9, 25]] as const) { const r = reeds(14, s, 2.4); r.position.set(x, 0, z); g.add(r); }
  const lamp = lantern(); lamp.position.set(-4.4, 0, 3.6); g.add(lamp);
  const lampL = new THREE.PointLight("#ffa050", 5, 7, 1.5); lampL.position.set(-3.9, 1.9, 3.8); g.add(lampL);
  const fogs: THREE.Mesh[] = []; for (let i = 0; i < 5; i++) { const f = new THREE.Mesh(new THREE.PlaneGeometry(44, 2.2), new THREE.MeshBasicMaterial({ color: "#a9c4e8", transparent: true, opacity: 0.05 + 0.02 * i, depthWrite: false })); f.position.set(0, 0.5 + 0.12 * i, -4 - i * 2.6); g.add(f); fogs.push(f); }
  return { g, lampL, fogs, water };
};
export type S = { flicker: number };
export const S0: S = { flicker: 1 };
export const mountWorld = (scene: THREE.Scene, gl: THREE.WebGLRenderer) => {
  gl.toneMapping = THREE.NeutralToneMapping; gl.toneMappingExposure = 1.0;
  const P = palette("#9ec0ea", "#3d5a80", "#ffb060");
  const L = mountLight(scene, gl, P, { sun: [-0.5, 0.8, 0.5], strength: 0.6, fill: 0.95, warm: "#b5d0f5", soft: 2.0, skyCol: "#8fb0d8", groundCol: "#2c4a3c", map: 2048 });
  const W = buildScene(); inkOutline(W.g, { width: 0.02, min: 3.0, max: 6.5 }); scene.add(W.g); scene.background = new THREE.Color("#070d1e");
  const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); scene.add(chars);
  return { L, chars, W,
    update: (F: number, cam: THREE.PerspectiveCamera, st: S = S0) => { L.fit(cam, 26, 10); INK.color.set("#0a1018"); W.lampL.intensity = 5 * st.flicker * (1 + 0.07 * Math.sin(F * 0.6) + 0.04 * Math.sin(F * 1.7)); W.fogs.forEach((f, i) => { f.position.x = 1.2 * Math.sin(F * 0.01 + i); }); },
    siteLight: (group: THREE.Object3D) => { const q = group.worldToLocal(new THREE.Vector3(-3.9, 1.9, 3.8)); const lamps: Lamp[] = [{ pos: [q.x, q.y, q.z], color: "#ffc080", strength: 0.7, reach: 7 / D_SCALE }]; applySiteLight(group, { color: "#c4dcff", ambient: "#7f9ac0", lamps }); },
  };
};
