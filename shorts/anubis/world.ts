// Anubis Short · THE WORLD: the Hall of Two Truths. Metres. One place, one golden scale, 3 x 14 = 42 painted judges on the back wall.
import * as THREE from "three";
import { palette, mountLight, worldMat } from "../../kit/light";
import { inkOutline, INK } from "../../kit/ink";
import { applySiteLight, inkMat, paintMat, type Lamp } from "../../kit/character/paint";
import { HALL, SCALE, D_SCALE } from "./layout";

const box = (w: number, h: number, d: number, mat: THREE.Material, p: [number, number, number]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(...p); m.castShadow = true; m.receiveShadow = true; return m; };
const canvasTex = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")!); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const GOLD = "#e3b13c", SAND = "#d9b27a", LAPIS = "#2b4aa0", TURQ = "#2fb5a9", RED = "#c8442f";

/** the back wall: a lapis band of gold stars on top, a sand wall with glyph strips, and three rows of fourteen seated judges (= 42) */
const wallPicture = () => canvasTex(2048, 920, (g) => {
  g.fillStyle = SAND; g.fillRect(0, 0, 2048, 920);
  const band = g.createLinearGradient(0, 0, 0, 120); band.addColorStop(0, "#233f8e"); band.addColorStop(1, LAPIS); g.fillStyle = band; g.fillRect(0, 0, 2048, 120);
  g.fillStyle = GOLD; for (let i = 0; i < 40; i++) { const x = 26 + i * 51, y = 60; g.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 7 : 16, a = k * Math.PI / 5 - Math.PI / 2; g.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)); } g.closePath(); g.fill(); }
  g.fillStyle = GOLD; g.fillRect(0, 120, 2048, 10); g.fillStyle = RED; g.fillRect(0, 130, 2048, 8); g.fillStyle = TURQ; g.fillRect(0, 138, 2048, 8);
  const heads = ["jackal", "falcon", "ibis", "plain", "crown", "ram", "lion"], cols = ["#2fb5a9", "#c8442f", "#e3b13c", "#f4ead0", "#2b4aa0", "#8a5a34"];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 14; c++) {
    const cx = 80 + c * 140 + (r % 2 ? 0 : 0), by = 330 + r * 210, h = heads[(c * 3 + r * 5) % heads.length], col = cols[(c + r * 2) % cols.length];
    g.fillStyle = "#6e4a2a"; g.fillRect(cx - 54, by + 12, 108, 14);                                                                 // the bench
    g.fillStyle = col; g.beginPath(); g.moveTo(cx - 40, by + 14); g.lineTo(cx - 30, by - 62); g.lineTo(cx + 30, by - 62); g.lineTo(cx + 40, by + 14); g.closePath(); g.fill();   // robe
    g.fillStyle = GOLD; g.fillRect(cx - 28, by - 62, 56, 12);                                                                       // collar
    g.fillStyle = h === "plain" || h === "crown" ? "#b37a4c" : h === "jackal" ? "#2b2833" : h === "falcon" ? "#6e4a2a" : h === "ibis" ? "#f4ead0" : h === "ram" ? "#e8d8b0" : "#c99a5a";
    g.beginPath(); g.ellipse(cx, by - 92, 22, 26, 0, 0, 7); g.fill();                                                                // head
    g.beginPath();
    if (h === "jackal") { g.moveTo(cx - 20, by - 106); g.lineTo(cx - 14, by - 150); g.lineTo(cx - 4, by - 112); g.moveTo(cx + 20, by - 106); g.lineTo(cx + 14, by - 150); g.lineTo(cx + 4, by - 112); }
    else if (h === "falcon" || h === "ibis") { g.moveTo(cx + 6, by - 90); g.lineTo(cx + 40, by - 84); g.lineTo(cx + 8, by - 76); }
    else if (h === "crown") { g.moveTo(cx - 14, by - 112); g.lineTo(cx, by - 160); g.lineTo(cx + 14, by - 112); }
    else if (h === "ram") { g.arc(cx - 26, by - 94, 14, 0, 7); g.moveTo(cx + 40, by - 94); g.arc(cx + 26, by - 94, 14, 0, 7); }
    g.fill();
    g.fillStyle = "#15131c"; g.fillRect(cx - 9, by - 96, 4, 5); g.fillRect(cx + 5, by - 96, 4, 5);                                      // eyes
  }
  g.strokeStyle = "#7a5a34"; g.lineWidth = 6; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(0, 245 + i * 210 - 8); g.lineTo(2048, 245 + i * 210 - 8); g.stroke(); }
  g.fillStyle = "#8a6038"; for (let i = 0; i < 70; i++) { const x = 20 + i * 29, y = 872; g.fillRect(x, y, 10, 14); g.fillRect(x + 12, y + 4, 8, 6); }   // glyph strip along the foot
});
const floorTex = () => canvasTex(512, 512, (g) => { g.fillStyle = "#c79b5f"; g.fillRect(0, 0, 512, 512);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { g.fillStyle = (r + c) % 2 ? "#cfa468" : "#bd9154"; g.fillRect(c * 128 + 3, r * 128 + 3, 122, 122); } });
const columnTex = () => canvasTex(256, 512, (g) => { g.fillStyle = "#ead9b2"; g.fillRect(0, 0, 256, 512);
  for (const [y, h, c] of [[0, 46, LAPIS], [46, 10, GOLD], [440, 10, GOLD], [450, 62, LAPIS]] as [number, number, string][]) { g.fillStyle = c; g.fillRect(0, y, 256, h); }
  g.fillStyle = "#b9894e"; for (let i = 0; i < 6; i++) for (let k = 0; k < 6; k++) { g.fillRect(14 + i * 40, 80 + k * 58, 12, 20); g.fillRect(30 + i * 40, 96 + k * 58, 6, 12); } });

const heartGeo = () => { const s = new THREE.Shape(); s.moveTo(0, -0.5); s.bezierCurveTo(-0.9, 0.1, -0.5, 0.9, 0, 0.45); s.bezierCurveTo(0.5, 0.9, 0.9, 0.1, 0, -0.5);
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.3, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.08, bevelSegments: 3 }); g.center(); return g; };

const buildScale = () => {
  const g = new THREE.Group(), X = SCALE.x, Z = SCALE.z, gold = worldMat(GOLD, { shine: 0.8 }), dark = worldMat("#8a6a22");
  g.add(box(0.9, 0.14, 0.9, worldMat("#e8d6a8"), [X, 0.07, Z]), box(0.7, 0.14, 0.7, worldMat("#d8c18a"), [X, 0.21, Z]));            // plinth
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, SCALE.pillarH, 20), gold); post.position.set(X, 0.28 + SCALE.pillarH / 2, Z); g.add(post);
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.1, 20, 20), gold); ball.position.set(X, 0.28 + SCALE.pillarH + 0.05, Z); g.add(ball);
  const beam = new THREE.Group(); beam.position.set(X, SCALE.beamY, Z); g.add(beam);
  beam.add(box(SCALE.arm * 2 + 0.16, 0.07, 0.07, gold, [0, 0, 0]));
  const pans: THREE.Group[] = [];
  for (const sx of [-1, 1]) {
    const pan = new THREE.Group(); pan.position.set(sx * SCALE.arm, -0.82, 0);
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.2, 0.07, 28), gold); pan.add(bowl);
    for (const a of [0, 1, 2]) { const ang = a * 2.094, ch = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.84, 5), dark); ch.position.set(Math.cos(ang) * 0.26 * 0.5, 0.42, Math.sin(ang) * 0.26 * 0.5); ch.rotation.z = -Math.cos(ang) * 0.3; ch.rotation.x = Math.sin(ang) * 0.3; pan.add(ch); }
    beam.add(pan); pans.push(pan);
  }
  const heart = new THREE.Mesh(heartGeo(), new THREE.MeshStandardMaterial({ color: "#d4282f", roughness: 0.45, metalness: 0.05 })); heart.scale.setScalar(0.3); heart.position.set(0, 0.17, 0); heart.rotation.z = 0.0; pans[0].add(heart);
  const fe = new THREE.Group(); fe.position.set(0, 0.04, 0);
  const vane = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), new THREE.MeshStandardMaterial({ color: "#fbf6ea", roughness: 0.8 })); vane.scale.set(0.06, 0.3, 0.012); vane.position.y = 0.34; fe.add(vane);
  const quill = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.72, 6), worldMat("#bba97d")); quill.position.y = 0.3; fe.add(quill); fe.rotation.z = -0.12; pans[1].add(fe);
  const panWorld = (a: number): [number, number, number] => [X + (-SCALE.arm) * Math.cos(a) + 0.82 * Math.sin(a), SCALE.beamY + (-SCALE.arm) * Math.sin(a) - 0.82 * Math.cos(a), Z];
  return { g, beam, pans, heart, panWorld, tilt: (a: number) => { beam.rotation.z = a; for (const p of pans) p.rotation.z = -a; }, lamp: [X, 1.6, Z + 0.3] as [number, number, number] };
};
const buildAmmit = (X: number, Z: number) => {
  const g = new THREE.Group(), tan = worldMat("#c98a3e"), hide = worldMat("#7d5b46"), croc = worldMat("#4f8a4a"), mane = worldMat("#6b3f1f"), teeth = new THREE.MeshBasicMaterial({ color: "#fbf6ea" });
  const body = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 14), tan); body.scale.set(0.5, 0.3, 0.26); body.position.set(0, 0.42, 0);
  const rump = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 14), hide); rump.scale.set(0.3, 0.3, 0.3); rump.position.set(0.46, 0.38, 0);
  const ma = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), mane); ma.scale.set(0.2, 0.26, 0.24); ma.position.set(-0.36, 0.52, 0);
  const snout = box(0.5, 0.12, 0.17, croc, [-0.74, 0.58, 0]); snout.rotation.z = 0.05;
  const jawPivot = new THREE.Group(); jawPivot.position.set(-0.5, 0.5, 0); const jaw = box(0.46, 0.06, 0.15, croc, [-0.22, 0, 0]); jawPivot.add(jaw);
  const brow = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 10), croc); brow.scale.set(0.14, 0.1, 0.16); brow.position.set(-0.5, 0.65, 0);
  const eye = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 8), new THREE.MeshBasicMaterial({ color: "#ffd24a" })); eye.position.set(-0.5, 0.7, 0.12);
  const eye2 = eye.clone(); eye2.position.z = -0.12;
  g.add(body, rump, ma, snout, jawPivot, brow, eye, eye2);
  for (let i = 0; i < 6; i++) { const t = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.06, 5), teeth); t.position.set(-0.55 - i * 0.07, 0.52, i % 2 ? 0.05 : -0.05); t.rotation.z = Math.PI; g.add(t); }
  for (let i = 0; i < 5; i++) { const t = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.06, 5), teeth); t.position.set(-0.08 - i * 0.07, 0.035, i % 2 ? 0.05 : -0.05); jawPivot.add(t); }
  for (const [lx, lz] of [[-0.25, 0.12], [-0.25, -0.12], [0.5, 0.14], [0.5, -0.14]]) g.add(box(0.1, 0.34, 0.1, tan, [lx, 0.17, lz]));
  const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.05, 0.5, 8), hide); tail.position.set(0.82, 0.42, 0); tail.rotation.z = 1.1; g.add(tail);
  g.position.set(X, 0, Z); g.scale.setScalar(0.72); return { g, jawPivot };
};
const buildBrazier = (x: number, z: number) => { const g = new THREE.Group(), met = worldMat("#4a3a22");
  g.add(box(0.5, 0.06, 0.5, met, [x, 0.03, z]));
  const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 1.1, 10), met); leg.position.set(x, 0.62, z);
  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.14, 0.2, 18), worldMat(GOLD, { shine: 0.6 })); bowl.position.set(x, 1.2, z);
  const fl = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.42, 10), new THREE.MeshBasicMaterial({ color: "#ffb347" })); fl.position.set(x, 1.5, z);
  const fi = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.3, 10), new THREE.MeshBasicMaterial({ color: "#fff1b8" })); fi.position.set(x, 1.47, z);
  const light = new THREE.PointLight("#ffa040", 3.2, 7, 1.5); light.position.set(x, 1.6, z + 0.5);
  g.add(leg, bowl, fl, fi, light); return { g, fl, fi, light }; };

const buildHall = () => {
  const g = new THREE.Group(), z0 = HALL.back;
  const wallMat = new THREE.MeshBasicMaterial({ map: wallPicture() });
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(HALL.w, HALL.h), wallMat); wall.position.set(0, HALL.h / 2 - 0.05, z0); g.add(wall);
  const ft = floorTex(); ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(5, 5);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(HALL.w + 2, 12), new THREE.MeshStandardMaterial({ map: ft, roughness: 0.85 })); floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, z0 + 6); floor.receiveShadow = true; g.add(floor);
  for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(10, HALL.h), new THREE.MeshBasicMaterial({ color: "#c79b5f" })); w.rotation.y = -s * Math.PI / 2; w.position.set(s * HALL.w / 2, HALL.h / 2, z0 + 5); g.add(w); }
  const cTex = canvasTex(1024, 1024, (c) => { const gr = c.createLinearGradient(0, 0, 0, 1024); gr.addColorStop(0, "#172a66"); gr.addColorStop(1, "#2b4aa0"); c.fillStyle = gr; c.fillRect(0, 0, 1024, 1024); c.fillStyle = GOLD;
    for (let i = 0; i < 90; i++) { const x = (i * 331) % 1024, y = (i * 577) % 1024; c.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 6 : 15, a = k * Math.PI / 5 - Math.PI / 2; c.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)); } c.closePath(); c.fill(); }
    c.fillRect(0, 500, 1024, 24); c.fillStyle = TURQ; c.fillRect(0, 524, 1024, 10); c.fillStyle = RED; c.fillRect(0, 490, 1024, 10); });
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(HALL.w, 10), new THREE.MeshBasicMaterial({ map: cTex, side: THREE.DoubleSide })); ceil.rotation.x = Math.PI / 2; ceil.position.set(0, HALL.h, z0 + 5); g.add(ceil);
  g.add(box(HALL.w, 0.18, 2.2, worldMat("#b78a4e"), [0, 0.09, z0 + 1.1]));                                                                     // the judges' step along the wall
  const ct = columnTex(); for (const x of [-2.15, 2.15]) for (const z of [-3.5]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.3, HALL.h, 20), new THREE.MeshStandardMaterial({ map: ct, roughness: 0.8 })); c.position.set(x, HALL.h / 2, z); c.castShadow = true; g.add(c);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.34, 20), worldMat(TURQ)); cap.rotation.x = Math.PI; cap.position.set(x, HALL.h - 0.17, z); g.add(cap); }
  const sc = buildScale(); g.add(sc.g);
  const am = buildAmmit(0.55, -0.9); g.add(am.g);
  const b1 = buildBrazier(-1.45, -3.7), b2 = buildBrazier(1.45, -3.7); g.add(b1.g, b2.g);
  const free = new THREE.Mesh(heartGeo(), new THREE.MeshStandardMaterial({ color: "#e0303a", roughness: 0.4, emissive: "#5a0a10" })); free.visible = false; g.add(free);
  const glow = new THREE.Mesh(new THREE.SphereGeometry(0.34, 20, 16), new THREE.MeshBasicMaterial({ color: "#ffd36a", transparent: true, opacity: 0, depthWrite: false })); g.add(glow);
  const lec = new THREE.Group(); lec.add(box(0.5, 0.06, 0.4, worldMat("#8a5a34"), [0, 0.98, 0]), box(0.08, 0.95, 0.08, worldMat("#8a5a34"), [0, 0.48, 0]), box(0.42, 0.01, 0.3, new THREE.MeshBasicMaterial({ color: "#f4ead0" }), [0, 1.025, 0.02])); lec.position.set(1.45, 0, -2.75); g.add(lec);
  return { g, sc, b1, b2, lamp: sc.lamp, am, free, glow };
};

export type S = { tilt: number; heart: "pan" | "free" | "none"; heartAt: [number, number, number]; beatRate: number; glow: number; ammitX: number; jaw: number; ammitLift: number };
export const S0: S = { tilt: 0.06, heart: "pan", heartAt: [0, 0, 0], beatRate: 0.2, glow: 0, ammitX: 0.55, jaw: 0, ammitLift: 0 };
export const mountWorld = (scene: THREE.Scene, gl: THREE.WebGLRenderer) => {
  gl.toneMapping = THREE.NeutralToneMapping; gl.toneMappingExposure = 1.0;
  const P = palette("#f6e6c0", "#e3a24a", "#ffb050");
  const L = mountLight(scene, gl, P, { sun: [-0.35, 0.7, 0.6], strength: 1.5, fill: 1.4, warm: "#ffd9a0", soft: 2.0, skyCol: "#ffe2b0", groundCol: "#8a6a3a", map: 2048 });
  const hall = buildHall();
  hall.g.traverse((o) => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).receiveShadow = true; }); inkOutline(hall.g, { width: 0.02, min: 3.2, max: 7 });
  scene.add(hall.g); scene.background = new THREE.Color("#233a78");
  const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); scene.add(chars);
  return { L, chars, hall,
    update: (F: number, cam: THREE.PerspectiveCamera, st: S = S0) => { L.fit(cam, 26, 10); INK.color.set("#1a1230"); hall.sc.tilt(st.tilt);
      for (const b of [hall.b1, hall.b2]) { const k = 1 + 0.08 * Math.sin(F * 0.6 + b.g.position.x) + 0.05 * Math.sin(F * 1.7); b.fl.scale.set(1, k, 1); b.light.intensity = 3.2 * k; }
      const beat = 1 + 0.14 * Math.pow(Math.max(0, Math.sin(F * st.beatRate)), 3), rest = hall.sc.panWorld(st.tilt);
      hall.sc.heart.visible = st.heart === "pan"; hall.sc.heart.scale.setScalar(0.3 * (st.heart === "pan" ? beat : 1));
      hall.free.visible = st.heart === "free"; if (st.heart === "free") { hall.free.position.set(...st.heartAt); hall.free.scale.setScalar(0.3 * beat); hall.free.rotation.y = 0.5 * Math.sin(F * 0.1); }
      hall.glow.position.set(rest[0], rest[1] + 0.17, rest[2]); (hall.glow.material as THREE.MeshBasicMaterial).opacity = st.glow * (0.55 + 0.45 * Math.sin(F * 0.5)); hall.glow.scale.setScalar(1 + 0.2 * Math.sin(F * 0.5));
      hall.am.g.position.x = st.ammitX; hall.am.jawPivot.rotation.z = st.jaw; hall.am.g.position.y = st.ammitLift; },
    siteLight: (group: THREE.Object3D, boost = 1) => { const q = group.worldToLocal(new THREE.Vector3(...hall.lamp));
      const lamps: Lamp[] = [{ pos: [q.x, q.y, q.z], color: "#ffb050", strength: 1.2 * boost, reach: 6 / D_SCALE }]; applySiteLight(group, { color: "#ffe8c0", ambient: "#a88c68", lamps }); },
  };
};
export { inkMat, paintMat };
export const heartRest = (a: number): [number, number, number] => { const p: [number, number, number] = [SCALE.x + (-SCALE.arm) * Math.cos(a) + 0.82 * Math.sin(a), SCALE.beamY + (-SCALE.arm) * Math.sin(a) - 0.82 * Math.cos(a) + 0.17, SCALE.z]; return p; };
