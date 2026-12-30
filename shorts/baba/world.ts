// Baba Yaga Short · THE WORLD: a night forest path, a hut on chicken legs behind a fence of glowing skulls. Metres.
import * as THREE from "three";
import { palette, mountLight, worldMat } from "../../kit/light";
import { inkOutline, INK } from "../../kit/ink";
import { applySiteLight, type Lamp } from "../../kit/character/paint";
import { HUT, FENCE, D_SCALE } from "./layout";

const rnd = (s: number) => { const x = Math.sin(s * 127.1 + 31.7) * 43758.5453; return x - Math.floor(x); };
export const canvasTex = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")!); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const skyTex = () => canvasTex(1024, 512, (g) => { const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, "#0b1f22"); gr.addColorStop(0.55, "#1f4a44"); gr.addColorStop(1, "#7aa86a"); g.fillStyle = gr; g.fillRect(0, 0, 1024, 512);
  g.fillStyle = "rgba(255,255,255,0.7)"; for (let i = 0; i < 110; i++) { g.beginPath(); g.arc(rnd(i) * 1024, rnd(i + 5) * 320, 1 + rnd(i + 9) * 1.8, 0, 7); g.fill(); }
  const mg = g.createRadialGradient(300, 140, 4, 300, 140, 100); mg.addColorStop(0, "#fffbe0"); mg.addColorStop(0.2, "#f3edcf"); mg.addColorStop(0.21, "rgba(210,225,240,0.35)"); mg.addColorStop(1, "rgba(210,225,240,0)"); g.fillStyle = mg; g.fillRect(180, 20, 240, 240); });
const groundTex = () => canvasTex(512, 1024, (g) => { g.fillStyle = "#2c4a26"; g.fillRect(0, 0, 512, 1024); for (let i = 0; i < 260; i++) { const v = 30 + rnd(i) * 40; g.fillStyle = `rgba(${v},${v + 46},${v - 14},0.6)`; g.beginPath(); g.ellipse(rnd(i + 3) * 512, rnd(i + 4) * 1024, 6 + rnd(i + 5) * 22, 3 + rnd(i + 6) * 8, rnd(i), 0, 7); g.fill(); }
  g.fillStyle = "#5a4a38"; g.beginPath(); g.moveTo(150, 1024); g.lineTo(350, 1024); g.lineTo(285, 0); g.lineTo(225, 0); g.fill();
  for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(${80 + rnd(i) * 50},${68 + rnd(i + 1) * 40},${52 + rnd(i + 2) * 30},0.7)`; const y = rnd(i + 7) * 1024, w = 200 - y * 0.15; g.fillRect(256 - w / 2 + rnd(i + 8) * w, y, 10 + rnd(i + 9) * 18, 4); } });

const birchTex = () => canvasTex(128, 512, (g) => { g.fillStyle = "#d9d7c8"; g.fillRect(0, 0, 128, 512); for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(30,32,28,${0.45 + rnd(i) * 0.4})`; const y = rnd(i + 2) * 512, w = 20 + rnd(i + 3) * 70; g.fillRect(rnd(i + 4) * (128 - w), y, w, 3 + rnd(i + 5) * 6); } });
const logTex = () => canvasTex(256, 256, (g) => { g.fillStyle = "#5a4330"; g.fillRect(0, 0, 256, 256); for (let r = 0; r < 8; r++) { g.fillStyle = r % 2 ? "#6a5039" : "#4d3827"; g.fillRect(0, r * 32, 256, 28); g.fillStyle = "#2a1c12"; g.fillRect(0, r * 32 + 28, 256, 4); for (let k = 0; k < 6; k++) { g.fillStyle = "rgba(20,12,8,0.35)"; g.fillRect(rnd(r * 9 + k) * 256, r * 32 + 4, 2 + rnd(k) * 3, 20); } } });
const thatchTex = () => canvasTex(256, 256, (g) => { g.fillStyle = "#4a6a2e"; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 700; i++) { const x = rnd(i) * 256, y = rnd(i + 1) * 256; g.strokeStyle = ["#7a9b4a", "#34501f", "#8aa55a", "#5b4a2a"][i % 4]; g.lineWidth = 1 + rnd(i + 2) * 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd(i + 3) - 0.5) * 6, y + 14 + rnd(i + 4) * 22); g.stroke(); } });
const birch = (h: number, r: number, seed: number) => { const g = new THREE.Group(), t = birchTex(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, h / 3); const m = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.8, r, h, 10), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9, emissive: "#b9c4b8", emissiveMap: t, emissiveIntensity: 0.55 })); m.position.y = h / 2; m.rotation.z = (rnd(seed) - 0.5) * 0.05; g.add(m);
  for (let b = 0; b < 2; b++) { const br = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.04, 0.9, 5), worldMat("#2b2a24")); br.position.set(0, h * (0.45 + 0.17 * b), 0); br.rotation.z = (b % 2 ? 1 : -1) * (0.9 + rnd(seed + b) * 0.3); br.translateY(0.4); g.add(br); } return g; };
export const skull = () => { const g = new THREE.Group(); const bone = worldMat("#e0d9c0"), cr = new THREE.Mesh(new THREE.SphereGeometry(0.19, 14, 10), bone); cr.scale.set(1, 1.1, 1.05); const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.09, 0.14), bone); jaw.position.set(0, -0.16, 0.06);
  const eyeM = new THREE.MeshBasicMaterial({ color: "#9dff8a" }); for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), eyeM); e.position.set(s * 0.075, 0.02, 0.15); g.add(e); const gl = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), new THREE.MeshBasicMaterial({ color: "#9dff8a", transparent: true, opacity: 0.14, depthWrite: false })); gl.position.copy(e.position); g.add(gl); }
  g.add(cr, jaw); return g; };
const buildHut = () => { const g = new THREE.Group(), dark = worldMat("#2b1c12"), leg = worldMat("#8a6a42"), claw = worldMat("#c9b88a");
  const L = HUT.leg, lt = logTex(), legs: THREE.Group[] = []; lt.wrapS = lt.wrapT = THREE.RepeatWrapping;
  for (const s of [-1, 1]) { const hip = new THREE.Vector3(s * 0.6, L, 0.05), lgG = new THREE.Group(); lgG.position.copy(hip); g.add(lgG); legs.push(lgG); const up = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.13, L * 0.55, 8), leg); up.position.set(s * 0.6, L * 0.74, 0.05); up.rotation.z = s * 0.22; const lo = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, L * 0.6, 8), leg); lo.position.set(s * 0.72, L * 0.3, 0.14); lo.rotation.z = -s * 0.1; up.position.sub(hip); lo.position.sub(hip); lgG.add(up, lo);
    for (let k = -1; k <= 1; k++) { const toe = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.06, 0.55, 6), claw); toe.rotation.x = Math.PI / 2 - 0.15; toe.rotation.z = k * 0.5; toe.position.set(s * 0.72 + k * 0.18, 0.05, 0.38); toe.position.sub(hip); lgG.add(toe); } }
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.4, 1.8), new THREE.MeshStandardMaterial({ map: lt, roughness: 0.95 })); body.position.y = L + 0.75;
  const tt = thatchTex(); tt.wrapS = tt.wrapT = THREE.RepeatWrapping; tt.repeat.set(2, 2);
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.45, 2.5, 22, 1, true, Math.PI / 2, Math.PI), new THREE.MeshBasicMaterial({ map: tt, side: THREE.DoubleSide, color: "#a8c08a" })); roof.rotation.x = Math.PI / 2; roof.position.y = L + 1.45; roof.scale.set(1.15, 1, 0.8);
  for (const s of [-1, 1]) { const gab = new THREE.Mesh(new THREE.CircleGeometry(1.45, 22, 0, Math.PI), new THREE.MeshBasicMaterial({ map: tt, color: "#a8c08a" })); gab.position.set(0, L + 1.45, s * 1.25); gab.scale.set(1.15, 0.8, 1); if (s < 0) gab.rotation.y = Math.PI; g.add(gab); }
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.0, 0.06), new THREE.MeshBasicMaterial({ color: "#ffb347" })); door.position.set(0, L + 0.6, 0.92);
  const frame = new THREE.Mesh(new THREE.BoxGeometry(0.74, 1.12, 0.05), dark); frame.position.set(0, L + 0.6, 0.9);
  for (const s of [-1, 1]) { const w2 = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.34, 0.05), new THREE.MeshBasicMaterial({ color: "#ffd27a" })); w2.position.set(s * 0.72, L + 1.05, 0.92); g.add(w2); }
  g.add(body, roof, frame, door); g.userData.legs = legs; g.position.set(HUT.x, 0, HUT.z); return g; };
const buildFence = () => { const g = new THREE.Group(), wood = worldMat("#3a2a1c"), bone = worldMat("#d8d0b8");
  for (let i = -9; i <= 9; i++) { if (Math.abs(i) * 0.55 < FENCE.gate) continue; const x = i * 0.55 + (rnd(i + 7) - 0.5) * 0.25, z = FENCE.z + Math.abs(i) * 0.04 + (rnd(i + 8) - 0.5) * 0.3, h = 1.2 + rnd(i + 40) * 0.8, tilt = (rnd(i + 9) - 0.5) * 0.3;
    const grp = new THREE.Group(); grp.position.set(x, 0, z); grp.rotation.z = tilt; const p = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, h, 7), wood); p.position.y = h / 2; const sk = skull(); sk.position.y = h + 0.14; sk.scale.setScalar(1.1 + rnd(i) * 0.35); sk.rotation.y = (rnd(i + 3) - 0.5) * 0.9;
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.7, 5), bone); bar.position.y = h * 0.62; bar.rotation.z = Math.PI / 2 + (rnd(i + 11) - 0.5) * 0.5; grp.add(p, sk, bar); g.add(grp); }
  for (let i = 0; i < 7; i++) { const sk = skull(); sk.position.set(-2.8 + i * 0.95 + rnd(i) * 0.3, 0.13, -0.4 + rnd(i + 2) * 1.2); sk.rotation.set(-0.15, (rnd(i + 1) - 0.5) * 1.2, 0.15); sk.position.y = 0.2; sk.scale.setScalar(0.95); g.add(sk); const bn = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.55, 5), bone); bn.position.set(-2.5 + i * 0.9, 0.04, 0.2 + rnd(i + 5)); bn.rotation.set(Math.PI / 2, 0, rnd(i + 6) * 3); g.add(bn); }
  return g; };
const buildScene = () => {
  const g = new THREE.Group();
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(70, 34), new THREE.MeshBasicMaterial({ map: skyTex() })); sky.position.set(0, 10, -24); g.add(sky);
  const gt = groundTex(), ground = new THREE.Mesh(new THREE.PlaneGeometry(16, 28), new THREE.MeshStandardMaterial({ map: gt, roughness: 0.95 })); ground.rotation.x = -Math.PI / 2; ground.position.set(0, 0, -6); ground.receiveShadow = true; g.add(ground);
  for (let i = 0; i < 30; i++) { const side = i % 2 ? 1 : -1, t = birch(9 + rnd(i) * 3, 0.16 + rnd(i + 1) * 0.1, i); t.position.set(side * (2.4 + rnd(i + 2) * 3.8), 0, 3 - i * 0.8); g.add(t); }
  for (let i = 0; i < 14; i++) { const t = birch(11, 0.22, i + 60); t.position.set(-9 + i * 1.4, 0, -9 + rnd(i) * 2); g.add(t); }
  const hut = buildHut(); g.add(hut); g.add(buildFence());
  const lampHut = new THREE.PointLight("#ff9a48", 4.5, 6, 1.5); lampHut.position.set(HUT.x, HUT.leg + 0.9, HUT.z + 1.8); g.add(lampHut);
  const lampSk = new THREE.PointLight("#9dff8a", 9, 7, 1.5); lampSk.position.set(0, 1.4, FENCE.z + 0.6); g.add(lampSk);
  const mort = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.3, 0.5, 12), worldMat("#6b6f7a")); mort.position.set(1.7, 0.25, -0.6); const pest = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 1.6, 7), worldMat("#6b4a2a")); pest.position.set(1.85, 0.9, -0.6); pest.rotation.z = 0.35; g.add(mort, pest);
  const fogs: THREE.Mesh[] = []; for (let i = 0; i < 5; i++) { const f = new THREE.Mesh(new THREE.PlaneGeometry(40, 2.4), new THREE.MeshBasicMaterial({ color: "#b8d28a", transparent: true, opacity: 0.06 + 0.025 * i, depthWrite: false })); f.position.set(0, 0.6 + 0.1 * i, -5.5 - i * 2.2); g.add(f); fogs.push(f); }
  return { g, hut, lampHut, lampSk, fogs };
};
export type R = { x: number; z: number; y: number; vis: boolean; ry: number; gait: number; amp: number };
export type S = { flicker: number; riders: R[]; hutY: number; hutSway: number; hutRot: number; flare: number; hutGait: number; hutAmp: number };
export const S0: S = { flicker: 1, riders: [0, 1, 2].map(() => ({ x: 0, z: -9, y: 0, vis: false, ry: 0, gait: 0, amp: 0 })), hutY: 0, hutSway: 0, hutRot: 0, flare: 0, hutGait: 0, hutAmp: 0 };
export const mountWorld = (scene: THREE.Scene, gl: THREE.WebGLRenderer) => {
  gl.toneMapping = THREE.NeutralToneMapping; gl.toneMappingExposure = 1.0;
  const P = palette("#8fb4d8", "#3d5a80", "#ffb060");
  const L = mountLight(scene, gl, P, { sun: [-0.5, 0.8, 0.5], strength: 0.55, fill: 0.9, warm: "#a9c8f0", soft: 2.0, skyCol: "#8fb0d8", groundCol: "#2c4a3c", map: 2048 });
  const W = buildScene(); inkOutline(W.g, { width: 0.02, min: 3.0, max: 6.5 }); scene.add(W.g); scene.background = new THREE.Color("#0b1f22");
  const horses = ([["#f2f1ee", "#e3b84a", "#000000", "white"], ["#a9322a", "#ff7a1a", "#000000", "red"], ["#16171f", "#3a2a6a", "#1a2040", "black"]] as const).map(([c, m, e, kd]) => { const h = buildHorse(c, m, e, kd); inkOutline(h, { width: 0.02, min: 2.5, max: 5 }); h.visible = false; W.g.add(h); return h; });
  const flare = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.35), new THREE.MeshBasicMaterial({ color: "#ffe6a0", transparent: true, opacity: 0, depthWrite: false })); flare.position.set(0, HUT.leg + 0.65, 0.97); W.hut.add(flare);
  const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); scene.add(chars);
  return { L, chars, W,
    update: (F: number, cam: THREE.PerspectiveCamera, st: S = S0) => { L.fit(cam, 26, 10); INK.color.set("#0a1018"); const k = st.flicker * (1 + 0.08 * Math.sin(F * 0.6) + 0.05 * Math.sin(F * 1.7)); W.lampHut.intensity = 4.5 * k; W.lampSk.intensity = 7 * (0.9 + 0.1 * Math.sin(F * 0.4));
      st.riders.forEach((r, i) => { const h = horses[i]; h.visible = r.vis; h.position.set(r.x - 0.1, Math.max(0, r.y), r.z); h.rotation.y = r.ry + 0.15; (h.userData.head as THREE.Group).rotation.z = 0.08 + (0.1 + 0.2 * r.amp) * Math.sin(r.gait * 1.0 + 1.0); (h.userData.tail as THREE.Group).rotation.z = 0.1 + (0.1 + 0.2 * r.amp) * Math.sin(r.gait * 0.9 + 2.0); h.rotation.z = 0.05 * r.amp * Math.sin(r.gait * 2.0); (h.userData.legs as THREE.Group[]).forEach((lg, j) => { lg.rotation.z = r.amp * Math.sin(r.gait + (j % 2 ? Math.PI : 0) + (j > 1 ? Math.PI / 2 : 0)); }); });
      (W.hut.userData.legs as THREE.Group[]).forEach((lg, j) => { lg.rotation.x = st.hutAmp * Math.sin(st.hutGait + (j ? Math.PI : 0)); });
      W.hut.position.y = st.hutY; W.hut.rotation.z = st.hutSway; W.hut.rotation.y = st.hutRot; (flare.material as THREE.MeshBasicMaterial).opacity = st.flare; W.lampHut.intensity += 14 * st.flare; },
    siteLight: (group: THREE.Object3D) => { const q = group.worldToLocal(new THREE.Vector3(0, 1.8, FENCE.z + 0.8)); const lamps: Lamp[] = [{ pos: [q.x, q.y, q.z], color: "#cfe3b0", strength: 0.9, reach: 6 / D_SCALE }]; applySiteLight(group, { color: "#bcd4ff", ambient: "#7f9ac0", lamps }); },
  };
};

/** An original horse built from capsules, facing +x, with a rider-colour identity. Metres. */
export const buildHorse = (color: string, mane: string, glow = "#000000", kind: "plain" | "white" | "red" | "black" = "plain") => { const g = new THREE.Group(), m = worldMat(color), dk = worldMat(mane);
  if (glow !== "#000000") for (const mm of [m, dk]) (mm as THREE.MeshStandardMaterial).emissive?.set(glow);
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.36, 0.9, 6, 14), m); body.rotation.z = Math.PI / 2; body.position.y = 1.0; g.add(body);
  const neck = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.3, 6, 10), m); neck.position.set(0.82, 1.33, 0); neck.rotation.z = -0.8; g.add(neck);
  const hg = new THREE.Group(); hg.position.set(0.9, 1.42, 0); g.add(hg); const tg = new THREE.Group(); tg.position.set(-0.95, 1.0, 0); g.add(tg); g.userData.head = hg; g.userData.tail = tg;
  const head = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.36, 6, 10), m); head.position.set(0.22, 0.08, 0); head.rotation.z = -1.4; hg.add(head);
  for (const s of [-1, 1]) { const ear = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.15, 5), m); ear.position.set(0.1, 0.34, s * 0.08); hg.add(ear); }
  const eyeCol = kind === "black" ? "#7cc8ff" : kind === "white" ? "#ffd86a" : "#ffeeaa", eyeR = kind === "black" ? 0.05 : 0.035;
  for (const s of [-1, 1]) { const eye = new THREE.Mesh(new THREE.SphereGeometry(eyeR, 8, 8), new THREE.MeshBasicMaterial({ color: eyeCol, toneMapped: false })); eye.position.set(0.18, 0.14, s * 0.12); hg.add(eye); }
  const hl: THREE.Group[] = []; for (const [x, z] of [[0.55, 0.2], [0.55, -0.2], [-0.55, 0.2], [-0.55, -0.2]]) { const pv = new THREE.Group(); pv.position.set(x, 0.85, z); g.add(pv); hl.push(pv); const lg = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.06, 0.85, 8), m); lg.position.set(0, -0.42, 0); pv.add(lg); const hf = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.08, 8), dk); hf.position.set(0, -0.81, 0); pv.add(hf); }
  g.userData.legs = hl;
  const blanket = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.05, 0.78), worldMat(kind === "white" ? "#e3b84a" : kind === "red" ? "#f0b429" : kind === "black" ? "#6a3a9a" : "#888888")); blanket.position.set(0.0, 1.36, 0); g.add(blanket);
  const bridle = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.015, 6, 14), worldMat(kind === "plain" ? "#553" : "#e3b84a")); bridle.position.set(0.4, -0.02, 0); bridle.rotation.y = Math.PI / 2; bridle.rotation.x = 0.1; hg.add(bridle);
  const flame = kind === "red", star = kind === "black";
  const tuft = (px: number, py: number, rz: number, h: number, col: string | null) => { const c = new THREE.Mesh(new THREE.ConeGeometry(0.07, h, 6), col ? new THREE.MeshBasicMaterial({ color: col, toneMapped: false }) : dk); c.position.set(px, py, 0); c.rotation.z = rz; g.add(c); };
  for (let i = 0; i < 6; i++) { const t = -0.2 + i * 0.08, px = 0.82 + 0.72 * t - 0.14, py = 1.33 + 0.7 * t + 0.14; tuft(px, py, 0.7, 0.3 + 0.04 * (i % 2), flame ? (i % 2 ? "#ffcf3a" : "#ff7a1a") : null); if (star) { const st = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 6), new THREE.MeshBasicMaterial({ color: "#fff6c0", toneMapped: false })); st.position.set(px - 0.08, py + 0.1, 0); g.add(st); } }
  for (let i = 0; i < 3; i++) { const t = new THREE.Mesh(new THREE.CapsuleGeometry(0.06 - i * 0.01, 0.55 + 0.1 * i, 4, 8), flame ? new THREE.MeshBasicMaterial({ color: ["#ff7a1a", "#ffcf3a", "#ff4a1a"][i], toneMapped: false }) : dk); t.position.set(-0.03 - i * 0.04, -0.05 - 0.1 * i, (i - 1) * 0.07); t.rotation.z = 0.55 + 0.12 * i; tg.add(t); }
  if (star) for (let i = 0; i < 14; i++) { const a = i * 2.4, st = new THREE.Mesh(new THREE.SphereGeometry(0.025 + 0.012 * (i % 3), 6, 6), new THREE.MeshBasicMaterial({ color: i % 3 ? "#fff6c0" : "#9ad0ff", toneMapped: false })); st.position.set(0.9 * Math.sin(a) * 0.8, 0.85 + 0.35 * Math.cos(a * 1.7), (i % 2 ? 1 : -1) * 0.34); g.add(st); }
  if (kind === "white") { const aura = new THREE.Mesh(new THREE.SphereGeometry(1.1, 16, 12), new THREE.MeshBasicMaterial({ color: "#fff1b8", transparent: true, opacity: 0.1, depthWrite: false })); aura.position.set(0.1, 1.2, 0); aura.scale.set(1.3, 1, 0.7); g.add(aura); }
  return g; };
