// Dracula Short · THE WORLD: P1 the hall behind the front door, P2 the doorstep outside. Metres.
import * as THREE from "three";
import { palette, mountLight, worldMat } from "../../kit/light";
import { paintedWood } from "../../kit/painted_wood";
import { inkOutline, INK } from "../../kit/ink";
import { applySiteLight, type Lamp } from "../../kit/character/paint";
import { OFFSET, DOOR, HALL, D_SCALE, type Place } from "./layout";

const box = (w: number, h: number, d: number, mat: THREE.Material, p: [number, number, number]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(...p); m.castShadow = true; m.receiveShadow = true; return m; };
const plane = (w: number, h: number, mat: THREE.Material, repeatM: number) => { const g = new THREE.PlaneGeometry(w, h), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (w / repeatM), uv.getY(i) * (h / repeatM)); const m = new THREE.Mesh(g, mat); m.receiveShadow = true; return m; };
const canvasTex = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")!); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
const basic = (map: THREE.Texture, transparent = false) => new THREE.MeshBasicMaterial({ map, transparent, depthWrite: !transparent });

/** the night seen through the door glass, with the waiting figure on the step (a picture, as the glass shows it) */
const glassPicture = () => canvasTex(256, 512, (g) => {
  const sky = g.createLinearGradient(0, 0, 0, 512); sky.addColorStop(0, "#2c3f86"); sky.addColorStop(1, "#4a5fae"); g.fillStyle = sky; g.fillRect(0, 0, 256, 512);
  g.fillStyle = "#e9ecff"; g.beginPath(); g.arc(205, 70, 26, 0, 7); g.fill();
  g.fillStyle = "#0e0c15"; g.beginPath(); g.moveTo(70, 512); g.lineTo(84, 300); g.quadraticCurveTo(128, 262, 172, 300); g.lineTo(186, 512); g.closePath(); g.fill();          // coat
  g.fillStyle = "#a8262e"; g.beginPath(); g.moveTo(104, 292); g.lineTo(128, 330); g.lineTo(152, 292); g.lineTo(140, 270); g.lineTo(116, 270); g.closePath(); g.fill();          // collar
  g.fillStyle = "#d3d6e4"; g.beginPath(); g.ellipse(128, 236, 32, 40, 0, 0, 7); g.fill();                                                                                  // face
  g.fillStyle = "#0c0a10"; g.beginPath(); g.ellipse(128, 206, 34, 20, 0, Math.PI, 0); g.fill();                                                                            // slicked hair
  g.fillStyle = "#15131c"; g.beginPath(); g.arc(116, 238, 4, 0, 7); g.arc(140, 238, 4, 0, 7); g.fill();
  g.strokeStyle = "#15131c"; g.lineWidth = 3; g.beginPath(); g.arc(128, 246, 14, 0.25, Math.PI - 0.25); g.stroke(); });
const bricks = () => canvasTex(512, 512, (g) => { g.fillStyle = "#5b3a33"; g.fillRect(0, 0, 512, 512);
  for (let r = 0; r < 16; r++) for (let c = -1; c < 8; c++) { const x = c * 64 + (r % 2 ? 32 : 0), y = r * 32, k = 0.9 + 0.2 * ((r * 7 + c * 13) % 5) / 5; g.fillStyle = `rgb(${Math.round(142 * k)},${Math.round(84 * k)},${Math.round(70 * k)})`; g.fillRect(x + 2, y + 2, 60, 28); } });
const fogTex = () => canvasTex(256, 256, (g) => { const r = g.createRadialGradient(128, 128, 0, 128, 128, 128); r.addColorStop(0, "rgba(190,205,255,0.55)"); r.addColorStop(1, "rgba(190,205,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 256, 256); });

/** the front door: a fixed frame and a leaf hinged on the right (rotates about y). `inside` picks the glass picture (hall) or the warm glow (doorstep). */
const buildDoor = (X: number, inside: boolean) => {
  const g = new THREE.Group(), wood = paintedWood({ base: "#5b3a26", metres: 1.1, width: 0.14, len: 0, vertical: true, grain: 0.7, variation: 0.08, box: false, rough: 0.6 }), trim = worldMat("#e8d6b0"), brass = worldMat("#d9a93e", { shine: 0.8 });
  const z = DOOR.z, hx = DOOR.w / 2;
  for (const sx of [-1, 1]) g.add(box(0.1, DOOR.h + 0.1, 0.14, trim, [X + sx * (DOOR.w / 2 + 0.05), (DOOR.h + 0.1) / 2, z]));
  g.add(box(DOOR.w + 0.3, 0.1, 0.14, trim, [X, DOOR.h + 0.05, z]));
  const pivot = new THREE.Group(), leaf = new THREE.Group(); pivot.position.set(X + hx, 0, z); leaf.position.set(-hx, 0, -z); pivot.add(leaf); g.add(pivot);
  const L = (m: THREE.Object3D) => { leaf.add(m); return m; };
  L(box(DOOR.w, DOOR.h, 0.07, wood, [0, DOOR.h / 2, z])); L(box(0.7, 0.7, 0.02, worldMat("#4a2e1d"), [0, 0.5, z + 0.045]));
  const pane = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.95), inside ? basic(glassPicture()) : new THREE.MeshBasicMaterial({ color: "#ffc875" })); pane.position.set(0, 1.55, z + 0.045); L(pane);
  for (const [dx, dy, w, h] of [[0, 0.5, 0.56, 0.04], [0, -0.5, 0.56, 0.04], [-0.27, 0, 0.04, 1.0], [0.27, 0, 0.04, 1.0], [0, 0, 0.5, 0.025], [0, 0, 0.025, 0.95]] as number[][]) L(box(w, h, 0.035, trim, [dx, 1.55 + dy, z + 0.05]));
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.05, 14, 14), brass); knob.position.set(-0.38, 1.0, z + 0.1); L(knob); L(box(0.1, 0.2, 0.02, brass, [-0.38, 1.0, z + 0.05]));
  // the glow that outlines the doorway when the rule is spoken (4 bars + a sheet, all unlit gold)
  const gm = new THREE.MeshBasicMaterial({ color: "#ffd27a", transparent: true, opacity: 0, depthWrite: false }), sheet = new THREE.MeshBasicMaterial({ color: "#ffe9a8", transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
  const bars: THREE.Mesh[] = [[0, DOOR.h + 0.02, DOOR.w + 0.3, 0.07], [0, 0.02, DOOR.w + 0.3, 0.07], [-DOOR.w / 2 - 0.1, DOOR.h / 2, 0.07, DOOR.h], [DOOR.w / 2 + 0.1, DOOR.h / 2, 0.07, DOOR.h]].map(([dx, dy, w, h]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.05), gm); m.position.set(X + dx, dy, z + 0.12); g.add(m); return m; });
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(DOOR.w + 0.1, DOOR.h), sheet); sh.position.set(X, DOOR.h / 2, z + 0.14); g.add(sh);
  return { g, pivot, setGlow: (k: number) => { gm.opacity = 0.95 * k; sheet.opacity = 0.14 * k; void bars; } };
};

/** the night as the doorway shows it when the door is open (a painted backdrop on a porch) */
const nightPicture = () => canvasTex(512, 512, (g) => {
  const sky = g.createLinearGradient(0, 0, 0, 512); sky.addColorStop(0, "#1a2a68"); sky.addColorStop(1, "#4a5fae"); g.fillStyle = sky; g.fillRect(0, 0, 512, 512);
  const halo = g.createRadialGradient(380, 110, 10, 380, 110, 120); halo.addColorStop(0, "rgba(235,240,255,0.9)"); halo.addColorStop(1, "rgba(235,240,255,0)"); g.fillStyle = halo; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "#f1f3ff"; g.beginPath(); g.arc(380, 110, 34, 0, 7); g.fill();
  g.fillStyle = "#1f1e36"; g.fillRect(70, 160, 18, 352); g.fillRect(40, 220, 80, 8); g.fillRect(88, 280, 70, 7); g.fillRect(52, 330, 36, 6);
  for (let i = 0; i < 12; i++) g.fillRect(i * 46 + 10, 420, 8, 92); g.fillRect(0, 440, 512, 6);
  const fog = g.createLinearGradient(0, 380, 0, 512); fog.addColorStop(0, "rgba(190,205,255,0)"); fog.addColorStop(1, "rgba(190,205,255,0.7)"); g.fillStyle = fog; g.fillRect(0, 380, 512, 132); });

const buildHall = () => {
  const g = new THREE.Group(), X = OFFSET.hall, z0 = HALL.back;
  const floor = plane(HALL.w, 7, paintedWood({ base: "#6a4a30", metres: 1.8, width: 0.2, len: 1.2, grain: 1.2, variation: 0.1, box: false, nails: true, rough: 0.7 }), 1.8); floor.rotation.x = -Math.PI / 2; floor.position.set(X, 0, z0 + 3.5); g.add(floor);
  const wallM = worldMat("#2f6068"), wain = paintedWood({ base: "#4a3426", metres: 1.2, width: 0.18, len: 0, vertical: true, grain: 0.6, variation: 0.08, box: false, rough: 0.7 });
  const pw = HALL.w / 2 - (DOOR.w / 2 + 0.1), pc = DOOR.w / 2 + 0.1 + pw / 2;
  for (const sx of [-1, 1]) { const bk = plane(pw, HALL.h, wallM, 100); bk.position.set(X + sx * pc, HALL.h / 2, z0); g.add(bk);
    const wn = plane(pw, 1.1, wain, 1.2); wn.position.set(X + sx * pc, 0.55, z0 + 0.01); g.add(wn); g.add(box(pw, 0.07, 0.1, worldMat("#e8d6b0"), [X + sx * pc, 1.12, z0 + 0.05])); }
  const top = plane(DOOR.w + 0.2, HALL.h - DOOR.h - 0.1, wallM, 100); top.position.set(X, DOOR.h + 0.1 + (HALL.h - DOOR.h - 0.1) / 2, z0); g.add(top);
  const bd = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 4.4), new THREE.MeshBasicMaterial({ map: nightPicture() })); bd.position.set(X, 1.9, z0 - 1.5); g.add(bd);
  g.add(box(1.5, 0.06, 1.4, worldMat("#6c7298"), [X, -0.03, z0 - 0.7]));                                                                    // the porch stone
  for (const s of [-1, 1]) { const w = plane(7, HALL.h, wallM, 100); w.rotation.y = -s * Math.PI / 2; w.position.set(X + s * HALL.w / 2, HALL.h / 2, z0 + 3.5); g.add(w); }
  const door = buildDoor(X, true); g.add(door.g);
  g.add(box(0.95, 0.03, 0.55, worldMat("#2e2347"), [X, 0.015, z0 + 0.45]));                                                              // door mat
  g.add(box(2.0, 0.04, 1.1, worldMat("#6e3a3a"), [X, 0.02, z0 + 1.7]), box(1.8, 0.045, 0.9, worldMat("#9a5a40"), [X, 0.022, z0 + 1.7])); // rug
  const ceil = plane(HALL.w, 7, new THREE.MeshBasicMaterial({ color: "#2a5c66", side: THREE.DoubleSide }), 100); ceil.rotation.x = Math.PI / 2; ceil.position.set(X, HALL.h, z0 + 3.5); g.add(ceil);
  // side table + oil lamp (the warm light source you can see)
  const tm = paintedWood({ base: "#8a5a34", metres: 1.4, width: 0.16, len: 0, grain: 1.2, variation: 0.09, box: true, rough: 0.7 }), tx = X + 1.15, tz = z0 + 0.45;
  g.add(box(0.6, 0.05, 0.45, tm, [tx, 0.8, tz]), box(0.06, 0.78, 0.06, tm, [tx - 0.24, 0.39, tz - 0.17]), box(0.06, 0.78, 0.06, tm, [tx + 0.24, 0.39, tz - 0.17]), box(0.06, 0.78, 0.06, tm, [tx - 0.24, 0.39, tz + 0.17]), box(0.06, 0.78, 0.06, tm, [tx + 0.24, 0.39, tz + 0.17]));
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.16, 18), worldMat("#d9a93e", { shine: 0.7 })); base.position.set(tx, 0.905, tz);
  const chim = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.3, 18), new THREE.MeshBasicMaterial({ color: "#ffe0a0" })); chim.position.set(tx, 1.14, tz);
  const flame = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 10), new THREE.MeshBasicMaterial({ color: "#fff2c0" })); flame.scale.set(0.8, 1.6, 0.8); flame.position.set(tx, 1.1, tz);
  const lamp = new THREE.PointLight("#ffb050", 4.5, 8, 1.5); lamp.position.set(tx - 0.2, 1.3, tz + 0.2); g.add(base, chim, flame, lamp);
  // coat stand with two coats on the left
  const cm = worldMat("#4a3426"); g.add(box(0.06, 1.8, 0.06, cm, [X + 2.2, 0.9, z0 + 0.4]), box(0.5, 0.05, 0.05, cm, [X + 2.2, 1.7, z0 + 0.4]));
  g.add(box(0.3, 0.7, 0.14, worldMat("#3d5a3a"), [X + 2.08, 1.3, z0 + 0.42]), box(0.3, 0.6, 0.14, worldMat("#a8262e"), [X + 2.32, 1.33, z0 + 0.42]));
  // stairs rising along the right wall + a framed picture
  for (let i = 0; i < 6; i++) g.add(box(1.0, 0.2 * (i + 1), 0.32, worldMat(i % 2 ? "#7a5538" : "#6a4a30"), [X + 2.2, 0.1 * (i + 1), z0 + 1.2 + (5 - i) * 0.32 - 1.0]));
  for (const [fx, fy] of [[-0.95, 2.35], [0.95, 2.35]] as number[][]) { g.add(box(0.5, 0.65, 0.04, worldMat("#4a3426"), [X + fx - 1.1 + 1.1, fy, z0 + 0.04])); g.add(box(0.4, 0.55, 0.045, worldMat(fx < 0 ? "#7ea0b8" : "#c9a06a"), [X + fx, fy, z0 + 0.05])); }
  return { g, lamp: [tx - 0.2, 1.3, tz + 0.2] as [number, number, number], flame, chim, lampL: lamp, door };
};

const buildStep = () => {
  const g = new THREE.Group(), X = OFFSET.step, z0 = DOOR.z;
  const ground = plane(14, 12, worldMat("#566290"), 1.3); ground.rotation.x = -Math.PI / 2; ground.position.set(X, 0, z0 + 5.5); g.add(ground);
  const wallTex = bricks(); wallTex.wrapS = wallTex.wrapT = THREE.RepeatWrapping; wallTex.repeat.set(5, 3.4);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(9, 5.4), new THREE.MeshBasicMaterial({ map: wallTex })); wall.position.set(X, 2.7, z0 - 0.05); g.add(wall);
  const door = buildDoor(X, false); g.add(door.g);
  g.add(box(1.7, 0.16, 0.8, worldMat("#9aa0b4"), [X, 0.08, z0 + 0.4]), box(1.9, 0.08, 0.5, worldMat("#868ca2"), [X, 0.04, z0 + 1.05]));    // two stone steps
  g.add(box(2.4, 0.06, 0.9, worldMat("#6c7298"), [X, 0.03, z0 + 2.2]));
  // porch lantern on the wall (warm, visible) + roof over the door
  const lan = box(0.2, 0.3, 0.2, new THREE.MeshBasicMaterial({ color: "#ffd890" }), [X + 1.05, 2.1, z0 + 0.15]); g.add(lan, box(0.28, 0.05, 0.28, worldMat("#2a2430"), [X + 1.05, 2.28, z0 + 0.15]));
  const pl = new THREE.PointLight("#ffb050", 6, 9, 1.5); pl.position.set(X + 0.9, 2.0, z0 + 0.6); g.add(pl);
  g.add(box(2.0, 0.1, 0.9, worldMat("#35304a"), [X, 2.42, z0 + 0.4]));
  // moon + a fence of dark posts and two bare trees far behind
  const moon = new THREE.Mesh(new THREE.CircleGeometry(0.9, 32), new THREE.MeshBasicMaterial({ color: "#f1f3ff" })); moon.position.set(X - 2.6, 4.6, z0 - 0.04); g.add(moon);
  for (const tx of [-3.8, 3.6]) { g.add(box(0.28, 3.2, 0.28, worldMat("#1f1e36"), [X + tx, 1.6, z0 + 3.4]), box(1.7, 0.1, 0.1, worldMat("#1f1e36"), [X + tx + 0.6, 2.7, z0 + 3.4]), box(1.2, 0.1, 0.1, worldMat("#1f1e36"), [X + tx - 0.5, 2.2, z0 + 3.4])); }
  for (const [fx, fz, o] of [[-0.6, 1.1, 0.5], [1.1, 1.7, 0.4], [-1.4, 2.3, 0.35]] as number[][]) { const f = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.2), new THREE.MeshBasicMaterial({ map: fogTex(), transparent: true, opacity: o, depthWrite: false })); f.position.set(X + fx, 0.55, z0 + fz); g.add(f); }
  return { g, lamp: [X + 0.9, 2.0, z0 + 0.6] as [number, number, number], door };
};

export const mountWorld = (scene: THREE.Scene, gl: THREE.WebGLRenderer) => {
  gl.toneMapping = THREE.NeutralToneMapping; gl.toneMappingExposure = 1.0;
  const P = palette("#efe2c4", "#1fb3bd", "#ffb050");
  const L = mountLight(scene, gl, P, { sun: [-0.55, 0.6, 0.55], strength: 1.6, fill: 1.5, warm: "#8fa8ff", soft: 2.2, skyCol: "#6f86e8", groundCol: "#2a3a86", map: 2048 });
  const hall = buildHall(), step = buildStep();
  for (const p of [hall.g, step.g]) { p.traverse((o) => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).receiveShadow = true; }); inkOutline(p, { width: 0.02, min: 3.2, max: 7 }); }
  scene.add(hall.g, step.g);
  const places: Record<Place, THREE.Object3D> = { hall: hall.g, step: step.g };
  const BG: Record<Place, string> = { hall: "#1d2d66", step: "#1a2a68" };
  const LAMP: Record<Place, [number, number, number]> = { hall: hall.lamp, step: step.lamp }, LCOL: Record<Place, string> = { hall: "#ffb050", step: "#ffb050" };
  const AMB: Record<Place, [string, string]> = { hall: ["#c6d2f6", "#7284c0"], step: ["#c6d2f6", "#7a88c8"] };
  const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); scene.add(chars);
  return { L, chars,
    setPlace: (p: Place) => { (Object.keys(places) as Place[]).forEach((k) => { places[k].visible = k === p; }); scene.background = new THREE.Color(BG[p]); },
    /** st: open = door angle (rad), lamp = 0..1, glowStep / glowHall = 0..1 */
    update: (F: number, cam: THREE.PerspectiveCamera, st: { open: number; lamp: number; glowStep: number; glowHall: number }) => { L.fit(cam, 26, 10); INK.color.set("#070b1e");
      const fl = 1 + 0.05 * Math.sin(F * 0.7) + 0.03 * Math.sin(F * 1.9); hall.lampL.intensity = 4.5 * fl * st.lamp; hall.flame.visible = st.lamp > 0.05; hall.flame.scale.y = 1.6 + 0.12 * Math.sin(F * 0.8);
      (hall.chim.material as THREE.MeshBasicMaterial).color.set(st.lamp > 0.05 ? "#ffe0a0" : "#2b3b6a");
      hall.door.pivot.rotation.y = st.open; hall.door.setGlow(st.glowHall); step.door.setGlow(st.glowStep); },
    siteLight: (group: THREE.Object3D, p: Place, boost = 1) => { const q = group.worldToLocal(new THREE.Vector3(...LAMP[p]));
      const lamps: Lamp[] = [{ pos: [q.x, q.y, q.z], color: LCOL[p], strength: 1.25 * boost, reach: 5 / D_SCALE }]; applySiteLight(group, { color: AMB[p][0], ambient: AMB[p][1], lamps }); },
  };
};
