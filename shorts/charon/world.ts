// Charon Short · THE WORLD: a foggy night riverbank. Metres. Near bank (stones, reeds, a lantern post), black river, a long boat, a pale far shore.
import * as THREE from "three";
import { palette, mountLight, worldMat } from "../../kit/light";
import { inkOutline, INK } from "../../kit/ink";
import { applySiteLight, type Lamp } from "../../kit/character/paint";
import { RIVER, BOAT, D_SCALE } from "./layout";

const rnd = (s: number) => { const x = Math.sin(s * 127.1 + 31.7) * 43758.5453; return x - Math.floor(x); };
export const canvasTex = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")!); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const skyTex = () => canvasTex(1024, 512, (g) => { const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, "#0b1430"); gr.addColorStop(0.55, "#1d3a58"); gr.addColorStop(1, "#5d8c96"); g.fillStyle = gr; g.fillRect(0, 0, 1024, 512);
  g.fillStyle = "rgba(255,255,255,0.6)"; for (let i = 0; i < 90; i++) { g.beginPath(); g.arc(rnd(i) * 1024, rnd(i + 5) * 300, 1 + rnd(i + 9) * 1.8, 0, 7); g.fill(); }
  const mg = g.createRadialGradient(700, 150, 4, 700, 150, 90); mg.addColorStop(0, "#fff8dc"); mg.addColorStop(0.18, "#f1ead0"); mg.addColorStop(0.19, "rgba(200,225,235,0.35)"); mg.addColorStop(1, "rgba(200,225,235,0)"); g.fillStyle = mg; g.fillRect(560, 10, 280, 280); });
const shoreTex = () => canvasTex(1024, 256, (g) => { g.clearRect(0, 0, 1024, 256); g.fillStyle = "#0f1a28"; g.beginPath(); g.moveTo(0, 256); for (let x = 0; x <= 1024; x += 16) g.lineTo(x, 150 + Math.sin(x * 0.011) * 30 + rnd(x) * 18); g.lineTo(1024, 256); g.fill();
  g.strokeStyle = "#0a121c"; g.lineWidth = 5; for (let i = 0; i < 14; i++) { const x = 40 + i * 70 + rnd(i) * 30, y = 175 + Math.sin(x * 0.011) * 20; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd(i + 3) - 0.5) * 12, y - 70 - rnd(i + 5) * 40); for (let b = 0; b < 4; b++) { const yy = y - 20 - b * 22; g.moveTo(x, yy); g.lineTo(x + (b % 2 ? 22 : -22), yy - 16); } g.stroke(); } });
const waterTex = () => canvasTex(512, 512, (g) => { const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, "#5a8c98"); gr.addColorStop(0.4, "#1d3f55"); gr.addColorStop(1, "#0b1726"); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = "rgba(200,230,240,0.22)"; g.lineWidth = 3; for (let i = 0; i < 70; i++) { const x = rnd(i) * 512, y = 40 + rnd(i + 4) * 470, l = 20 + rnd(i + 8) * 60; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l / 2, y - 5, x + l, y); g.stroke(); }
  const m = g.createLinearGradient(330, 0, 400, 0); m.addColorStop(0, "rgba(255,250,220,0)"); m.addColorStop(0.5, "rgba(255,250,220,0.35)"); m.addColorStop(1, "rgba(255,250,220,0)"); g.fillStyle = m; g.fillRect(330, 0, 70, 512); });
const bankTex = () => canvasTex(512, 512, (g) => { g.fillStyle = "#3a4250"; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 90; i++) { const v = 40 + rnd(i) * 40; g.fillStyle = `rgba(${v},${v + 6},${v + 18},0.9)`; g.beginPath(); g.ellipse(rnd(i + 6) * 512, rnd(i + 7) * 512, 10 + rnd(i + 8) * 26, 6 + rnd(i + 9) * 14, rnd(i), 0, 7); g.fill(); }
  g.fillStyle = "rgba(10,20,40,0.2)"; for (let i = 0; i < 30; i++) g.fillRect(rnd(i + 11) * 512, rnd(i + 13) * 512, 24, 3); });

const buildLantern = () => { const g = new THREE.Group(), iron = worldMat("#1b1c24");
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 2.3, 10), iron); post.position.y = 1.15; const arm = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.05, 0.05), iron); arm.position.set(0.3, 2.28, 0);
  const cage = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.34, 0.24), new THREE.MeshBasicMaterial({ color: "#ffb347" })); cage.position.set(0.6, 2.05, 0);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.14, 4), iron); cap.position.set(0.6, 2.3, 0); cap.rotation.y = Math.PI / 4;
  const glow = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 12), new THREE.MeshBasicMaterial({ color: "#ffb060", transparent: true, opacity: 0.1, depthWrite: false })); glow.position.copy(cage.position);
  const light = new THREE.PointLight("#ff9a48", 9, 7, 1.4); light.position.set(0.6, 2.0, 0.3); g.add(post, arm, cage, cap, glow, light); return { g, light }; };
const buildBoat = () => { const g = new THREE.Group(), wood = worldMat("#4b3526"), dark = worldMat("#241913");
  const hull = new THREE.Mesh(new THREE.BoxGeometry(BOAT.len, 0.6, BOAT.w), wood); hull.position.y = 0.25; const bow = new THREE.Mesh(new THREE.ConeGeometry(BOAT.w / 2, 0.8, 4), wood); bow.rotation.z = -Math.PI / 2; bow.rotation.x = Math.PI / 4; bow.scale.set(1, 1, 0.45); bow.position.set(BOAT.len / 2 + 0.3, 0.3, 0); bow.scale.set(1.5, 1, 0.8);
  const stern = bow.clone(); stern.position.x = -BOAT.len / 2 - 0.3; stern.rotation.z = Math.PI / 2;
  const rim = new THREE.Mesh(new THREE.BoxGeometry(BOAT.len, 0.1, BOAT.w + 0.1), dark); rim.position.y = 0.58;
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 3.4, 8), dark); pole.position.set(-0.35, 1.45, 0.45); pole.rotation.z = 0.12; pole.rotation.x = -0.1;
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), new THREE.MeshBasicMaterial({ color: "#9fe8d2" })); lamp.position.set(BOAT.len / 2 + 0.55, 0.9, 0);
  const lamp2 = new THREE.PointLight("#7fe3c8", 5, 4, 1.5); lamp2.position.copy(lamp.position);
  g.add(hull, bow, stern, rim, pole, lamp, lamp2); g.position.set(BOAT.x, 0.0, BOAT.z); g.rotation.y = 0.04; g.userData.pole = pole; return g; };
const buildScene = () => {
  const g = new THREE.Group();
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), new THREE.MeshBasicMaterial({ map: skyTex() })); sky.position.set(0, 9, -17); g.add(sky);
  const shore = new THREE.Mesh(new THREE.PlaneGeometry(40, 8), new THREE.MeshBasicMaterial({ map: shoreTex(), transparent: true })); shore.position.set(0, 2.4, -13.5); g.add(shore);
  const wt = waterTex(), water = new THREE.Mesh(new THREE.PlaneGeometry(40, 16), new THREE.MeshStandardMaterial({ map: wt, roughness: 0.25, metalness: 0.0 })); water.rotation.x = -Math.PI / 2; water.position.set(0, 0, RIVER.bank - 8); water.receiveShadow = true; g.add(water);
  const bt = bankTex(); bt.wrapS = bt.wrapT = THREE.RepeatWrapping; bt.repeat.set(3, 3);
  const bank = new THREE.Mesh(new THREE.PlaneGeometry(14, 5), new THREE.MeshStandardMaterial({ map: bt, roughness: 0.95 })); bank.rotation.x = -Math.PI / 2; bank.position.set(0, 0.02, RIVER.bank + 2.5); bank.receiveShadow = true; g.add(bank);
  const lip = new THREE.Mesh(new THREE.BoxGeometry(14, 0.12, 0.35), worldMat("#2d2d36")); lip.position.set(0, 0.04, RIVER.bank); g.add(lip);
  for (let i = 0; i < 16; i++) { const s = new THREE.Mesh(new THREE.DodecahedronGeometry(0.12 + rnd(i) * 0.16, 0), worldMat(i % 2 ? "#5a5a66" : "#43434e")); s.position.set(-4 + rnd(i + 3) * 8, 0.08, RIVER.bank + 0.4 + rnd(i + 5) * 3.6); s.scale.y = 0.6; g.add(s); }
  for (let i = 0; i < 16; i++) { const r = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.55 + rnd(i) * 0.4, 5), worldMat("#2a4a3f")); r.position.set(i % 2 ? -3.8 + rnd(i + 20) * 2.6 : 1.9 + rnd(i + 20) * 1.8, 0.28, RIVER.bank + 0.15 + rnd(i + 21) * 0.6); r.rotation.z = (rnd(i + 22) - 0.5) * 0.4; g.add(r); }
  const lan = buildLantern(); lan.g.position.set(-1.05, 0, RIVER.bank + 0.9); g.add(lan.g);
  const boat = buildBoat(); g.add(boat);
  // layers of fog: pale translucent planes between the camera and the far shore
  const fogs: THREE.Mesh[] = []; for (let i = 0; i < 5; i++) { const f = new THREE.Mesh(new THREE.PlaneGeometry(40, 3.4), new THREE.MeshBasicMaterial({ color: "#a9c7d0", transparent: true, opacity: 0.06 + 0.025 * i, depthWrite: false })); f.position.set(0, 0.8 + 0.1 * i, -5.5 - i * 2.2); g.add(f); fogs.push(f); }
  return { g, lan, boat, fogs };
};
export type S = { flicker: number; boat?: { x: number; z: number }; poleRot?: number; coin?: { vis: boolean; x: number; y: number; z: number; spin: number }; chain?: { vis: boolean; x: number; y: number; z: number } };
export const S0: S = { flicker: 1 };
export const mountWorld = (scene: THREE.Scene, gl: THREE.WebGLRenderer) => {
  gl.toneMapping = THREE.NeutralToneMapping; gl.toneMappingExposure = 1.0;
  const P = palette("#8fb4d8", "#3d5a80", "#ffb060");
  const L = mountLight(scene, gl, P, { sun: [-0.4, 0.8, 0.5], strength: 0.55, fill: 0.9, warm: "#a9c8f0", soft: 2.0, skyCol: "#8fb0d8", groundCol: "#33465e", map: 2048 });
  const W = buildScene(); inkOutline(W.g, { width: 0.02, min: 3.2, max: 7 }); scene.add(W.g); scene.background = new THREE.Color("#0b1430");
  const coin = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.025, 20), new THREE.MeshBasicMaterial({ color: "#ffd23a" })); coin.visible = false; inkOutline(coin, { width: 0.02, min: 2.5, max: 5 }); scene.add(coin);
  const chain = new THREE.Group(); for (let i = 0; i < 9; i++) { const l = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.014, 6, 12), worldMat("#2a2c36")); l.position.y = -i * 0.085; l.rotation.y = i % 2 ? Math.PI / 2 : 0; chain.add(l); } chain.visible = false; scene.add(chain);
  const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); scene.add(chars);
  return { L, chars, W,
    update: (F: number, cam: THREE.PerspectiveCamera, st: S = S0) => { L.fit(cam, 26, 10); INK.color.set("#0a1018"); const k = st.flicker * (1 + 0.08 * Math.sin(F * 0.6) + 0.05 * Math.sin(F * 1.7)); W.lan.light.intensity = 9 * k; W.boat.position.y = 0.03 * Math.sin(F * 0.05); if (st.boat) { W.boat.position.x = st.boat.x; W.boat.position.z = st.boat.z; } (W.boat.userData.pole as THREE.Mesh).rotation.z = 0.12 + (st.poleRot ?? 0); const c = st.coin; coin.visible = !!c?.vis; if (c) { coin.position.set(c.x, c.y, c.z); coin.rotation.set(Math.PI / 2 * 0.3, c.spin, Math.PI / 2); } const ch = st.chain; chain.visible = !!ch?.vis; if (ch) chain.position.set(ch.x, ch.y, ch.z); },
    siteLight: (group: THREE.Object3D) => { const q = group.worldToLocal(new THREE.Vector3(-1.0, 2.0, RIVER.bank + 1.2)); const lamps: Lamp[] = [{ pos: [q.x, q.y, q.z], color: "#ff9a48", strength: 1.2, reach: 6 / D_SCALE }]; applySiteLight(group, { color: "#bcd4ff", ambient: "#7f9ac0", lamps }); },
  };
};
