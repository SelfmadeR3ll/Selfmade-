// Medusa Short · THE WORLD: the Gorgons' sea cave at the edge of the world. Metres. One place: a wide cave mouth on a dusk sea, a ledge where three sisters sleep, a polished bronze shield.
import * as THREE from "three";
import { palette, mountLight, worldMat } from "../../kit/light";
import { inkOutline, INK } from "../../kit/ink";
import { applySiteLight, inkMat, paintMat, type Lamp } from "../../kit/character/paint";
import { CAVE, D_SCALE } from "./layout";
import { addSnakes } from "./heads";

const box = (w: number, h: number, d: number, mat: THREE.Material, p: [number, number, number]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(...p); m.castShadow = true; m.receiveShadow = true; return m; };
export const canvasTex = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")!); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const rnd = (s: number) => { const x = Math.sin(s * 127.1 + 31.7) * 43758.5453; return x - Math.floor(x); };
const ROCK = "#6b5f78", ROCK2 = "#574c66", SAND = "#c9a876", BRONZE = "#c98a3e", GREEN = "#6fc48a";

/** the back wall: dark rock with a big arch that opens on a dusk sea (orange sky, a low sun, teal water), stalactites hanging from the top */
const backPicture = () => canvasTex(1600, 1100, (g) => {
  g.fillStyle = ROCK; g.fillRect(0, 0, 1600, 1100);
  for (let i = 0; i < 420; i++) { const x = rnd(i) * 1600, y = rnd(i + 900) * 1100, r = 18 + rnd(i + 5) * 60; g.fillStyle = rnd(i + 2) > 0.5 ? ROCK2 : "#7b6e89"; g.beginPath(); g.ellipse(x, y, r, r * 0.6, rnd(i) * 3, 0, 7); g.fill(); }
  g.save(); g.beginPath(); g.moveTo(180, 1100); g.lineTo(180, 520); g.bezierCurveTo(180, 120, 1420, 120, 1420, 520); g.lineTo(1420, 1100); g.closePath(); g.clip();
  const sky = g.createLinearGradient(0, 120, 0, 720); sky.addColorStop(0, "#3a3170"); sky.addColorStop(0.45, "#d8607a"); sky.addColorStop(0.8, "#ffb347"); sky.addColorStop(1, "#ffe08a"); g.fillStyle = sky; g.fillRect(0, 0, 1600, 760);
  g.fillStyle = "#fff4c0"; g.beginPath(); g.arc(800, 700, 120, 0, 7); g.fill(); g.fillStyle = "rgba(255,244,192,0.35)"; g.beginPath(); g.arc(800, 700, 210, 0, 7); g.fill();
  const sea = g.createLinearGradient(0, 700, 0, 1100); sea.addColorStop(0, "#2fa3a8"); sea.addColorStop(1, "#1b5f7a"); g.fillStyle = sea; g.fillRect(0, 700, 1600, 400);
  g.strokeStyle = "rgba(255,244,192,0.7)"; g.lineWidth = 6; for (let i = 0; i < 12; i++) { const y = 720 + i * 26, w = 150 - i * 8; g.beginPath(); g.moveTo(800 - w, y); g.lineTo(800 + w, y); g.stroke(); }
  g.fillStyle = "#3b3560"; g.beginPath(); g.moveTo(180, 700); g.lineTo(380, 640); g.lineTo(520, 700); g.fill(); g.beginPath(); g.moveTo(1050, 700); g.lineTo(1250, 620); g.lineTo(1420, 700); g.fill();
  g.restore(); g.strokeStyle = "#3a3048"; g.lineWidth = 18; g.beginPath(); g.moveTo(180, 1100); g.lineTo(180, 520); g.bezierCurveTo(180, 120, 1420, 120, 1420, 520); g.lineTo(1420, 1100); g.stroke();
  for (let i = 0; i < 26; i++) { const x = 40 + i * 62 + rnd(i) * 20, h = 60 + rnd(i + 3) * 150; g.fillStyle = ROCK2; g.beginPath(); g.moveTo(x - 24, 0); g.lineTo(x, h); g.lineTo(x + 24, 0); g.fill(); g.strokeStyle = "#3a3048"; g.lineWidth = 5; g.stroke(); }
});
const floorTex = () => canvasTex(512, 512, (g) => { g.fillStyle = "#8d7d88"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 90; i++) { g.fillStyle = rnd(i) > 0.5 ? "#9a8a94" : "#7b6c78"; g.beginPath(); g.ellipse(rnd(i + 1) * 512, rnd(i + 2) * 512, 16 + rnd(i + 3) * 40, 10 + rnd(i + 4) * 24, rnd(i) * 3, 0, 7); g.fill(); }
  g.fillStyle = SAND; for (let i = 0; i < 40; i++) { g.beginPath(); g.ellipse(rnd(i + 7) * 512, rnd(i + 9) * 512, 8 + rnd(i) * 20, 5 + rnd(i) * 10, 0, 0, 7); g.fill(); } });
const wallTex = () => canvasTex(512, 512, (g) => { g.fillStyle = ROCK2; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 70; i++) { g.fillStyle = rnd(i) > 0.5 ? ROCK : "#7b6e89"; g.beginPath(); g.ellipse(rnd(i + 1) * 512, rnd(i + 2) * 512, 20 + rnd(i + 3) * 50, 12 + rnd(i + 4) * 30, rnd(i) * 3, 0, 7); g.fill(); } });

/** the polished bronze shield: a bronze rim, a bright mirror face that shows Medusa's reflection (a small green face with a crown of snakes) */
export const shieldFace = (showMedusa: boolean) => canvasTex(512, 512, (g) => {
  g.fillStyle = "#7a4a1c"; g.beginPath(); g.arc(256, 256, 256, 0, 7); g.fill();
  const m = g.createRadialGradient(190, 170, 20, 256, 256, 230); m.addColorStop(0, "#fff0c8"); m.addColorStop(0.6, "#e9b45c"); m.addColorStop(1, "#b9792e"); g.fillStyle = m; g.beginPath(); g.arc(256, 256, 226, 0, 7); g.fill();
  g.strokeStyle = "#7a4a1c"; g.lineWidth = 10; g.beginPath(); g.arc(256, 256, 232, 0, 7); g.stroke();
  if (showMedusa) {
    g.fillStyle = "#17361f"; g.beginPath(); g.ellipse(256, 280, 120, 130, 0, 0, 7); g.fill();
    g.strokeStyle = "#2f7a52"; g.lineWidth = 16; g.lineCap = "round"; for (let i = 0; i < 9; i++) { const a = -Math.PI + (i / 8) * Math.PI, x = 256 + Math.cos(a) * 110, y = 240 + Math.sin(a) * 100; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * 60 + (i % 2 ? 24 : -24), y + Math.sin(a) * 60 - 20, x + Math.cos(a) * 85 + (i % 2 ? -30 : 30), y + Math.sin(a) * 85 - 55); g.stroke(); }
    g.fillStyle = GREEN; g.beginPath(); g.ellipse(256, 290, 84, 96, 0, 0, 7); g.fill();
    g.strokeStyle = "#17361f"; g.lineWidth = 8; g.beginPath(); g.moveTo(205, 275); g.quadraticCurveTo(222, 290, 240, 275); g.moveTo(272, 275); g.quadraticCurveTo(290, 290, 307, 275); g.moveTo(228, 340); g.lineTo(284, 340); g.stroke();
    g.fillStyle = "rgba(255,255,255,0.28)"; g.beginPath(); g.ellipse(180, 150, 70, 36, -0.7, 0, 7); g.fill();
  } else { g.fillStyle = "rgba(255,255,255,0.3)"; g.beginPath(); g.ellipse(180, 150, 70, 36, -0.7, 0, 7); g.fill(); }
});
export const buildShield = (showMedusa: boolean) => {
  const g = new THREE.Group(), face = new THREE.Mesh(new THREE.CircleGeometry(0.4, 40), new THREE.MeshBasicMaterial({ map: shieldFace(showMedusa) }));
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.41, 0.41, 0.03, 40), worldMat("#7a4a1c")); rim.rotation.x = Math.PI / 2; rim.position.z = -0.02;
  const shell = new THREE.Mesh(new THREE.CircleGeometry(0.4, 40), new THREE.MeshBasicMaterial({ color: INK.color })); shell.scale.setScalar(1.1); shell.position.z = -0.03;
  face.position.z = 0.0; g.add(shell, rim, face); return g;
};

const buildLedge = () => { const g = new THREE.Group(), rock = worldMat("#7b6e89"), gold = worldMat("#e3b13c", { shine: 0.7 });
  g.add(box(6.4, 0.34, 2.0, rock, [0, 0.17, -3.1]));
  for (let i = 0; i < 26; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.025, 12), gold); c.position.set(-2.6 + rnd(i) * 5.2, 0.355 + rnd(i + 3) * 0.04, -3.9 + rnd(i + 5) * 1.5); c.rotation.x = rnd(i + 9) * 0.4; g.add(c); }
  return g; };
const buildCave = () => {
  const g = new THREE.Group(), z0 = CAVE.back;
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(CAVE.w + 1, CAVE.h + 0.4), new THREE.MeshBasicMaterial({ map: backPicture() })); wall.position.set(0, CAVE.h / 2 - 0.05, z0); g.add(wall);
  const ft = floorTex(); ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(4, 4);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(CAVE.w + 2, 14), new THREE.MeshStandardMaterial({ map: ft, roughness: 0.9 })); floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, z0 + 7); floor.receiveShadow = true; g.add(floor);
  const wt = wallTex(); wt.wrapS = wt.wrapT = THREE.RepeatWrapping; wt.repeat.set(2, 1);
  for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(12, CAVE.h), new THREE.MeshBasicMaterial({ map: wt, color: "#d8d0e0" })); w.rotation.y = -s * Math.PI / 2; w.position.set(s * CAVE.w / 2, CAVE.h / 2, z0 + 6); g.add(w); }
  const ceilT = canvasTex(256, 512, (g) => { const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, "#241a3c"); gr.addColorStop(1, "#6a4f7e"); g.fillStyle = gr; g.fillRect(0, 0, 256, 512); for (let i = 0; i < 30; i++) { g.fillStyle = "rgba(255,190,120,0.10)"; g.beginPath(); g.ellipse(rnd(i) * 256, 300 + rnd(i + 4) * 200, 40, 14, 0, 0, 7); g.fill(); } }); const ceil = new THREE.Mesh(new THREE.PlaneGeometry(CAVE.w, 12), new THREE.MeshBasicMaterial({ map: ceilT, side: THREE.DoubleSide })); ceil.rotation.x = Math.PI / 2; ceil.position.set(0, CAVE.h, z0 + 6); g.add(ceil);
  g.add(buildLedge());
  for (const [x, z, s] of [[-3.1, -1.4, 1], [3.0, -1.0, 1.2], [-2.6, -4.6, 0.8]] as [number, number, number][]) { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(0.5 * s, 0), worldMat(rnd(x) > 0.5 ? ROCK : ROCK2)); r.position.set(x, 0.3 * s, z); r.scale.y = 0.7; r.castShadow = true; g.add(r); }
  const glowL = new THREE.PointLight("#ffb060", 5, 11, 1.4); glowL.position.set(0, 2.2, z0 + 1.2); g.add(glowL);
  const torch = new THREE.PointLight("#6fd08a", 1.4, 6, 1.6); torch.position.set(-0.6, 1.6, -2.2); g.add(torch);
  return { g, lamp: [0, 2.0, -1.5] as [number, number, number] };
};

const ball = (r: number, c: string, p: [number, number, number], sc: [number, number, number] = [1, 1, 1]) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), worldMat(c)); m.position.set(...p); m.scale.set(...sc); return m; };
/** props that move: blade, winged horse, Medusa's head, sack, puff of smoke, Athena's shield */
const buildProps = () => {
  const blade = new THREE.Group(); const bl = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.95, 0.025), worldMat("#e6e9ee", { shine: 0.9 })); bl.position.y = 0.55; const gd = box(0.26, 0.05, 0.05, worldMat("#e3b13c"), [0, 0.06, 0]), hd = box(0.05, 0.18, 0.05, worldMat("#6b3f1f"), [0, -0.04, 0]); blade.add(bl, gd, hd);
  const peg = new THREE.Group(), white = "#fbf6ea"; peg.add(ball(0.5, white, [0, 0, 0], [1.2, 0.55, 0.5]), ball(0.24, white, [0.7, 0.35, 0], [1.4, 0.9, 0.8]), ball(0.2, white, [0.98, 0.52, 0], [1.4, 0.8, 0.8]));
  for (const [lx, lz] of [[-0.45, 0.2], [-0.45, -0.2], [0.45, 0.2], [0.45, -0.2]]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.04, 0.55, 8), worldMat(white)); l.position.set(lx, -0.45, lz); peg.add(l); }
  const mane = ball(0.18, "#8fd0ff", [0.55, 0.52, 0], [1.3, 1.2, 0.6]); peg.add(mane);
  const wings = [-1, 1].map((s) => { const w = new THREE.Group(); const wm = ball(0.5, "#ffffff", [0.05, 0.5, 0], [0.32, 0.95, 0.07]); w.add(wm); w.position.set(-0.05, 0.25, s * 0.2); peg.add(w); return w; });
  peg.scale.setScalar(1.1);
  const head = new THREE.Group(); head.add(ball(0.26, GREEN, [0, 0, 0], [1, 1.1, 1]));
  const eyes = [-1, 1].map((s) => { const e = ball(0.06, "#1a1230", [s * 0.1, 0.04, 0.23], [1.2, 0.4, 0.3]); head.add(e); return e; });
  const glowEyes = [-1, 1].map((s) => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), new THREE.MeshBasicMaterial({ color: "#ffe14a" })); e.position.set(s * 0.1, 0.04, 0.25); e.visible = false; head.add(e); return e; });
  const hs = new THREE.Group(); hs.userData.joints = { head: new THREE.Vector3(0, 0.05, 0) }; addSnakes(hs, 8, 5, 0.6, 0); head.add(hs);
  const sack = new THREE.Group(); sack.add(ball(0.3, "#8a6a42", [0, 0, 0], [1, 1.15, 1]), ball(0.1, "#6b4a28", [0, 0.34, 0], [1, 0.8, 1])); const sackGlow = new THREE.Mesh(new THREE.SphereGeometry(0.46, 16, 12), new THREE.MeshBasicMaterial({ color: "#8dff9a", transparent: true, opacity: 0, depthWrite: false })); sack.add(sackGlow);
  const puff = new THREE.Group(); for (let i = 0; i < 6; i++) puff.add(ball(0.22, "#f1ecf7", [Math.cos(i * 1.05) * 0.3, Math.sin(i * 2.1) * 0.22, Math.sin(i * 1.05) * 0.2]));
  const shield2 = buildShield(true);
  return { blade, peg, wings, head, glowEyes, hs, sack, sackGlow, puff, shield2, eyes };
};
export type P3 = [number, number, number];
export type S = { shield: { at: P3; vis: boolean }; blade: { at: P3; rot: number; vis: boolean }; peg: { at: P3; vis: boolean; flap: number }; head: { at: P3; vis: boolean; glow: boolean; k: number }; sack: { at: P3; vis: boolean; glow: number }; puff: { at: P3; k: number }; shield2: { at: P3; vis: boolean } };
export const S0: S = { shield: { at: [0.03, 1.0, 1.15], vis: true }, blade: { at: [0, 0, 0], rot: 0, vis: false }, peg: { at: [0, 0, 0], vis: false, flap: 0 }, head: { at: [0, 0, 0], vis: false, glow: false, k: 1 }, sack: { at: [0, 0, 0], vis: false, glow: 0 }, puff: { at: [0, 0, 0], k: 0 }, shield2: { at: [0, 0, 0], vis: false } };
export const mountWorld = (scene: THREE.Scene, gl: THREE.WebGLRenderer) => {
  gl.toneMapping = THREE.NeutralToneMapping; gl.toneMappingExposure = 1.0;
  const P = palette("#f6d7b4", "#e08a58", "#ffb050");
  const L = mountLight(scene, gl, P, { sun: [-0.35, 0.7, 0.6], strength: 1.45, fill: 1.5, warm: "#ffd2a0", soft: 2.0, skyCol: "#ffd9b0", groundCol: "#7a6a8a", map: 2048 });
  const cave = buildCave();
  cave.g.traverse((o) => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).receiveShadow = true; }); inkOutline(cave.g, { width: 0.02, min: 3.2, max: 7 });
  scene.add(cave.g); scene.background = new THREE.Color("#2c2548");
  const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); scene.add(chars);
  const shield = buildShield(true); scene.add(shield); const pr = buildProps(); inkOutline(pr.blade, { width: 0.02, min: 3, max: 6 }); inkOutline(pr.peg, { width: 0.02, min: 3, max: 6 }); inkOutline(pr.head, { width: 0.02, min: 3, max: 6 }); inkOutline(pr.sack, { width: 0.02, min: 3, max: 6 });
  scene.add(pr.blade, pr.peg, pr.head, pr.sack, pr.puff, pr.shield2);
  return { L, chars, cave, shield,
    update: (F: number, cam: THREE.PerspectiveCamera, st: S = S0) => { L.fit(cam, 26, 10); INK.color.set("#1a1230"); shield.position.set(...st.shield.at); shield.visible = st.shield.vis; void F;
      pr.blade.visible = st.blade.vis; pr.blade.position.set(...st.blade.at); pr.blade.rotation.z = st.blade.rot;
      pr.peg.visible = st.peg.vis; pr.peg.position.set(...st.peg.at); pr.peg.rotation.z = 0.35; for (const [i, w2] of pr.wings.entries()) w2.rotation.x = (i ? 1 : -1) * (0.35 + 0.5 * Math.sin(st.peg.flap));
      pr.head.visible = st.head.vis; pr.head.position.set(...st.head.at); pr.head.scale.setScalar(st.head.k); pr.glowEyes.forEach((e) => { e.visible = st.head.glow; }); pr.eyes.forEach((e) => { e.visible = !st.head.glow; });
      pr.sack.visible = st.sack.vis; pr.sack.position.set(...st.sack.at); (pr.sackGlow.material as THREE.MeshBasicMaterial).opacity = st.sack.glow;
      pr.puff.visible = st.puff.k > 0 && st.puff.k < 1; pr.puff.position.set(...st.puff.at); pr.puff.scale.setScalar(0.4 + 1.6 * st.puff.k); pr.puff.children.forEach((c) => { ((c as THREE.Mesh).material as THREE.MeshStandardMaterial).transparent = true; ((c as THREE.Mesh).material as THREE.MeshStandardMaterial).opacity = Math.max(0, 1 - st.puff.k); });
      pr.shield2.visible = st.shield2.vis; pr.shield2.position.set(...st.shield2.at); },
    siteLight: (group: THREE.Object3D, boost = 1) => { const q = group.worldToLocal(new THREE.Vector3(...cave.lamp));
      const qb = group.worldToLocal(new THREE.Vector3(0, 1.7, -4.6)), lamps: Lamp[] = [{ pos: [q.x, q.y, q.z], color: "#ffb050", strength: 1.1 * boost, reach: 7 / D_SCALE }, { pos: [qb.x, qb.y, qb.z], color: "#ff8a40", strength: 1.3 * boost, reach: 9 / D_SCALE }]; applySiteLight(group, { color: "#ffe2c0", ambient: "#a08a9a", lamps }); },
  };
};
export { inkMat, paintMat };
