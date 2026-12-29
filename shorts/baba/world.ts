// Baba Yaga Short · THE WORLD: a night forest path, a hut on chicken legs behind a fence of glowing skulls. Metres.
import * as THREE from "three";
import { palette, mountLight, worldMat } from "../../kit/light";
import { inkOutline, INK } from "../../kit/ink";
import { applySiteLight, type Lamp } from "../../kit/character/paint";
import { HUT, FENCE, D_SCALE } from "./layout";

const rnd = (s: number) => { const x = Math.sin(s * 127.1 + 31.7) * 43758.5453; return x - Math.floor(x); };
export const canvasTex = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")!); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const skyTex = () => canvasTex(1024, 512, (g) => { const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, "#0a1230"); gr.addColorStop(0.6, "#233a66"); gr.addColorStop(1, "#5f86a8"); g.fillStyle = gr; g.fillRect(0, 0, 1024, 512);
  g.fillStyle = "rgba(255,255,255,0.7)"; for (let i = 0; i < 110; i++) { g.beginPath(); g.arc(rnd(i) * 1024, rnd(i + 5) * 320, 1 + rnd(i + 9) * 1.8, 0, 7); g.fill(); }
  const mg = g.createRadialGradient(300, 140, 4, 300, 140, 100); mg.addColorStop(0, "#fffbe0"); mg.addColorStop(0.2, "#f3edcf"); mg.addColorStop(0.21, "rgba(210,225,240,0.35)"); mg.addColorStop(1, "rgba(210,225,240,0)"); g.fillStyle = mg; g.fillRect(180, 20, 240, 240); });
const groundTex = () => canvasTex(512, 1024, (g) => { g.fillStyle = "#1f3a2b"; g.fillRect(0, 0, 512, 1024); for (let i = 0; i < 260; i++) { const v = 30 + rnd(i) * 40; g.fillStyle = `rgba(${v - 8},${v + 20},${v},0.55)`; g.beginPath(); g.ellipse(rnd(i + 3) * 512, rnd(i + 4) * 1024, 6 + rnd(i + 5) * 22, 3 + rnd(i + 6) * 8, rnd(i), 0, 7); g.fill(); }
  g.fillStyle = "#6a5a46"; g.beginPath(); g.moveTo(150, 1024); g.lineTo(350, 1024); g.lineTo(285, 0); g.lineTo(225, 0); g.fill();
  for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(${80 + rnd(i) * 50},${68 + rnd(i + 1) * 40},${52 + rnd(i + 2) * 30},0.7)`; const y = rnd(i + 7) * 1024, w = 200 - y * 0.15; g.fillRect(256 - w / 2 + rnd(i + 8) * w, y, 10 + rnd(i + 9) * 18, 4); } });

const pine = (h: number, r: number, c: string) => { const g = new THREE.Group(), m = worldMat(c); for (let k = 0; k < 4; k++) { const cone = new THREE.Mesh(new THREE.ConeGeometry(r * (1 - k * 0.2), h * 0.4, 9), m); cone.position.y = h * 0.28 + k * h * 0.17; g.add(cone); } const t = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, h * 0.3, 7), worldMat("#2a1d14")); t.position.y = h * 0.15; g.add(t); return g; };
const skull = () => { const g = new THREE.Group(); const bone = worldMat("#e9e4d0"), cr = new THREE.Mesh(new THREE.SphereGeometry(0.19, 14, 10), bone); cr.scale.set(1, 1.1, 1.05); const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.09, 0.14), bone); jaw.position.set(0, -0.16, 0.06);
  const eyeM = new THREE.MeshBasicMaterial({ color: "#8dffa6" }); for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), eyeM); e.position.set(s * 0.075, 0.02, 0.15); g.add(e); const gl = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 8), new THREE.MeshBasicMaterial({ color: "#8dffa6", transparent: true, opacity: 0.18, depthWrite: false })); gl.position.copy(e.position); g.add(gl); }
  g.add(cr, jaw); return g; };
const buildHut = () => { const g = new THREE.Group(), wood = worldMat("#4a3526"), dark = worldMat("#2b1c12"), leg = worldMat("#c9a45a");
  const L = HUT.leg;
  for (const s of [-1, 1]) { const up = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, L * 0.55, 8), leg); up.position.set(s * 0.55, L * 0.72, 0.05); up.rotation.z = s * 0.15; const lo = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, L * 0.55, 8), leg); lo.position.set(s * 0.62, L * 0.28, 0.12); lo.rotation.z = -s * 0.12; g.add(up, lo);
    for (let k = -1; k <= 1; k++) { const toe = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 0.4, 6), leg); toe.rotation.x = Math.PI / 2; toe.rotation.z = k * 0.45; toe.position.set(s * 0.62 + k * 0.14, 0.04, 0.32); g.add(toe); } }
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.4, 1.8), wood); body.position.y = L + 0.75;
  const roof = new THREE.Mesh(new THREE.ConeGeometry(1.75, 1.1, 4), worldMat("#3a2a3a")); roof.rotation.y = Math.PI / 4; roof.scale.set(1.18, 1, 1.05); roof.position.y = L + 1.95;
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.0, 0.06), new THREE.MeshBasicMaterial({ color: "#ffb347" })); door.position.set(0, L + 0.6, 0.92);
  const frame = new THREE.Mesh(new THREE.BoxGeometry(0.74, 1.12, 0.05), dark); frame.position.set(0, L + 0.6, 0.9);
  for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.34, 0.05), new THREE.MeshBasicMaterial({ color: "#ffd27a" })); w.position.set(s * 0.72, L + 1.05, 0.92); g.add(w); }
  const sk = skull(); sk.position.set(0, L + 2.5, 0); sk.scale.setScalar(1.1);
  g.add(body, roof, frame, door, sk); g.position.set(HUT.x, 0, HUT.z); return g; };
const buildFence = () => { const g = new THREE.Group(), wood = worldMat("#3a2a1c");
  for (let i = -9; i <= 9; i++) { if (Math.abs(i) * 0.55 < FENCE.gate) continue; const x = i * 0.55, z = FENCE.z + Math.abs(i) * 0.04, h = 1.5 + rnd(i + 40) * 0.5;
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, h, 7), wood); p.position.set(x, h / 2, z); const sk = skull(); sk.position.set(x, h + 0.14, z); sk.scale.setScalar(1.25 + rnd(i) * 0.35); sk.rotation.y = (rnd(i + 3) - 0.5) * 0.7; g.add(p, sk); }
  return g; };
const buildScene = () => {
  const g = new THREE.Group();
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(70, 34), new THREE.MeshBasicMaterial({ map: skyTex() })); sky.position.set(0, 10, -24); g.add(sky);
  const gt = groundTex(), ground = new THREE.Mesh(new THREE.PlaneGeometry(16, 28), new THREE.MeshStandardMaterial({ map: gt, roughness: 0.95 })); ground.rotation.x = -Math.PI / 2; ground.position.set(0, 0, -6); ground.receiveShadow = true; g.add(ground);
  for (let i = 0; i < 26; i++) { const side = i % 2 ? 1 : -1, t = pine(5 + rnd(i) * 3, 1.1 + rnd(i + 1) * 0.5, i % 3 ? "#143524" : "#1a4230"); t.position.set(side * (2.6 + rnd(i + 2) * 3.6), 0, 2.5 - i * 0.95); g.add(t); }
  for (let i = 0; i < 9; i++) { const t = pine(7 + rnd(i + 30) * 2, 1.6, "#0f2a1d"); t.position.set(-8 + i * 2, 0, -9.5); g.add(t); }
  const hut = buildHut(); g.add(hut); g.add(buildFence());
  const lampHut = new THREE.PointLight("#ff9a48", 8, 8, 1.4); lampHut.position.set(HUT.x, HUT.leg + 0.9, HUT.z + 1.8); g.add(lampHut);
  const lampSk = new THREE.PointLight("#7dffa0", 9, 7, 1.5); lampSk.position.set(0, 1.4, FENCE.z + 0.6); g.add(lampSk);
  const mort = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.3, 0.5, 12), worldMat("#6b6f7a")); mort.position.set(1.7, 0.25, -0.6); const pest = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 1.6, 7), worldMat("#6b4a2a")); pest.position.set(1.85, 0.9, -0.6); pest.rotation.z = 0.35; g.add(mort, pest);
  const fogs: THREE.Mesh[] = []; for (let i = 0; i < 5; i++) { const f = new THREE.Mesh(new THREE.PlaneGeometry(40, 2.4), new THREE.MeshBasicMaterial({ color: "#9fc3b2", transparent: true, opacity: 0.05 + 0.02 * i, depthWrite: false })); f.position.set(0, 0.6 + 0.1 * i, -5.5 - i * 2.2); g.add(f); fogs.push(f); }
  return { g, hut, lampHut, lampSk, fogs };
};
export type S = { flicker: number };
export const S0: S = { flicker: 1 };
export const mountWorld = (scene: THREE.Scene, gl: THREE.WebGLRenderer) => {
  gl.toneMapping = THREE.NeutralToneMapping; gl.toneMappingExposure = 1.0;
  const P = palette("#8fb4d8", "#3d5a80", "#ffb060");
  const L = mountLight(scene, gl, P, { sun: [-0.5, 0.8, 0.5], strength: 0.55, fill: 0.9, warm: "#a9c8f0", soft: 2.0, skyCol: "#8fb0d8", groundCol: "#2c4a3c", map: 2048 });
  const W = buildScene(); inkOutline(W.g, { width: 0.02, min: 3.0, max: 6.5 }); scene.add(W.g); scene.background = new THREE.Color("#0a1230");
  const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); scene.add(chars);
  return { L, chars, W,
    update: (F: number, cam: THREE.PerspectiveCamera, st: S = S0) => { L.fit(cam, 26, 10); INK.color.set("#0a1018"); const k = st.flicker * (1 + 0.08 * Math.sin(F * 0.6) + 0.05 * Math.sin(F * 1.7)); W.lampHut.intensity = 8 * k; W.lampSk.intensity = 7 * (0.9 + 0.1 * Math.sin(F * 0.4)); },
    siteLight: (group: THREE.Object3D) => { const q = group.worldToLocal(new THREE.Vector3(0, 1.8, FENCE.z + 0.8)); const lamps: Lamp[] = [{ pos: [q.x, q.y, q.z], color: "#ffb060", strength: 1.1, reach: 6 / D_SCALE }]; applySiteLight(group, { color: "#bcd4ff", ambient: "#7f9ac0", lamps }); },
  };
};
