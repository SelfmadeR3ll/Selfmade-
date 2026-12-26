// Pinhead Short · THE WORLD: the captain's night room (P1): planked floor, panelled back wall, a moonlit window, a table, the cube and a candle. Metres.
import * as THREE from "three";
import { palette, mountLight, worldMat } from "../../kit/light";
import { paintedWood } from "../../kit/painted_wood";
import { inkOutline, INK } from "../../kit/ink";
import { applySiteLight, type Lamp } from "../../kit/character/paint";
import { buildCube } from "./cube";
import { buildMarket, buildHall, buildInside, buildChains, OFFSET } from "./places";
import type { Place } from "./shots";
import { ROOM, TABLE, CUBE, CANDLE, D_SCALE } from "./layout";

const box = (w: number, h: number, d: number, mat: THREE.Material, p: [number, number, number]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(...p); m.castShadow = true; m.receiveShadow = true; return m; };
const plane = (w: number, h: number, mat: THREE.Material, repeatM: number) => { const g = new THREE.PlaneGeometry(w, h), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (w / repeatM), uv.getY(i) * (h / repeatM)); const m = new THREE.Mesh(g, mat); m.receiveShadow = true; return m; };

export const mountWorld = (scene: THREE.Scene, gl: THREE.WebGLRenderer) => {
  gl.toneMapping = THREE.NeutralToneMapping; gl.toneMappingExposure = 1.0;
  scene.background = new THREE.Color("#1d2d66");
  const P = palette("#efe2c4", "#1fb3bd", "#ffb050");
  // moon: blue key from the window side, strong blue fill so nothing is black
  const L = mountLight(scene, gl, P, { sun: [-0.55, 0.6, 0.55], strength: 1.6, fill: 1.5, warm: "#8fa8ff", soft: 2.2, skyCol: "#6f86e8", groundCol: "#2a3a86", map: 2048 });
  const root = new THREE.Group();

  // floor, walls
  const floorM = paintedWood({ base: "#7a5538", metres: 1.8, width: 0.2, len: 1.2, grain: 1.2, variation: 0.1, box: false, nails: true, rough: 0.7 });
  const floor = plane(ROOM.w, 6, floorM, 1.8); floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, ROOM.back + 3); root.add(floor);
  const wallM = worldMat("#3b5aa8"), woodM = paintedWood({ base: "#4d3a5c", metres: 1.2, width: 0.18, len: 0, vertical: true, grain: 0.6, variation: 0.08, box: false, rough: 0.75 });
  const back = plane(ROOM.w, ROOM.h, wallM, 100); back.position.set(0, ROOM.h / 2, ROOM.back); root.add(back);
  const wain = plane(ROOM.w, 1.1, woodM, 1.2); wain.position.set(0, 0.55, ROOM.back + 0.01); root.add(wain);
  root.add(box(ROOM.w, 0.07, 0.1, worldMat("#e8d6b0"), [0, 1.12, ROOM.back + 0.05]));   // chair rail
  for (const s of [-1, 1]) { const w = plane(6, ROOM.h, wallM, 100); w.rotation.y = -s * Math.PI / 2; w.position.set(s * ROOM.w / 2, ROOM.h / 2, ROOM.back + 3); root.add(w); }
  // window with a bright moon pane (the cool light source you can see)
  const pane = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 1.35), new THREE.MeshBasicMaterial({ color: "#7f9ef0" })); pane.position.set(-1.05, 1.95, ROOM.back + 0.03); pane.userData.noInk = true; root.add(pane);
  const fr = worldMat("#e8d6b0"); root.add(box(1.1, 0.08, 0.1, fr, [-1.05, 2.67, ROOM.back + 0.05]), box(1.1, 0.08, 0.1, fr, [-1.05, 1.27, ROOM.back + 0.05]), box(0.08, 1.48, 0.1, fr, [-1.55, 1.97, ROOM.back + 0.05]),
    box(0.08, 1.48, 0.1, fr, [-0.55, 1.97, ROOM.back + 0.05]), box(0.06, 1.4, 0.1, fr, [-1.05, 1.97, ROOM.back + 0.05]), box(0.95, 0.06, 0.1, fr, [-1.05, 1.97, ROOM.back + 0.05]));
  // a door tag sign in the world
  // table
  const tm = paintedWood({ base: "#8a5a34", metres: 1.4, width: 0.16, len: 0, grain: 1.2, variation: 0.09, box: true, rough: 0.7 }), [tx, tz] = TABLE.at;
  root.add(box(TABLE.w, 0.06, TABLE.d, tm, [tx, TABLE.top - 0.03, tz]));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) root.add(box(0.07, TABLE.top - 0.06, 0.07, tm, [tx + sx * (TABLE.w / 2 - 0.08), (TABLE.top - 0.06) / 2, tz + sz * (TABLE.d / 2 - 0.08)]));
  // the cube
  const cube = buildCube(CUBE.size, 1); cube.position.set(CUBE.at[0], TABLE.top, CUBE.at[1]); root.add(cube);
  // candle: holder, wax, flame and a warm point light
  const cx = CANDLE.at[0], cz = CANDLE.at[1];
  const holder = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.025, 16), worldMat("#d9a93e", { shine: 0.7 })); holder.position.set(cx, TABLE.top + 0.012, cz);
  const wax = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.03, 0.17, 14), worldMat("#f4ecd6", { emissive: "#6a5436", e: 1 })); wax.position.set(cx, TABLE.top + 0.11, cz);
  const flame = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 10), new THREE.MeshBasicMaterial({ color: "#ffd27a" })); flame.scale.set(0.8, 1.5, 0.8); flame.position.set(cx, TABLE.top + 0.225, cz); flame.userData.noInk = true;
  const candle = new THREE.PointLight("#ffb050", 3.2, 6, 1.6); candle.position.set(cx, TABLE.top + 0.25, cz);
  root.add(holder, wax, flame, candle);
  root.traverse((o) => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).receiveShadow = true; });
  inkOutline(root, { width: 0.02, min: 3.2, max: 7 });
  const mk = buildMarket(), hl = buildHall(), ins = buildInside(), chainsFn = buildChains(hl.g);
  const places: Record<Place, THREE.Object3D> = { room: root, market: mk.g, hall: hl.g, inside: ins.g };
  for (const k of ["market", "hall", "inside"] as const) { inkOutline(places[k], { width: 0.02, min: 3.2, max: 7 }); }
  scene.add(root, mk.g, hl.g, ins.g);
  // the pin grid: a see-through grid with a silver pin at every crossing, laid over the visitor's face (a billboard)
  const pc = document.createElement("canvas"); pc.width = pc.height = 512; { const g = pc.getContext("2d")!; g.translate(256, 256); g.beginPath(); g.arc(0, 0, 250, 0, 7); g.clip(); g.translate(-256, -256);
    g.strokeStyle = "rgba(24,20,40,0.9)"; g.lineWidth = 6; for (let i = 32; i < 512; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 512); g.moveTo(0, i); g.lineTo(512, i); g.stroke(); }
    for (let x = 32; x < 512; x += 64) for (let y = 32; y < 512; y += 64) { g.fillStyle = "#e8eaf6"; g.strokeStyle = "#16121f"; g.lineWidth = 4; g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); g.stroke(); } }
  const pt = new THREE.CanvasTexture(pc); pt.colorSpace = THREE.SRGBColorSpace;
  const pins = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), new THREE.MeshBasicMaterial({ map: pt, transparent: true, depthWrite: false })); pins.visible = false; pins.userData.noInk = true; pins.renderOrder = 5; hl.g.add(pins);
  const BG: Record<Place, string> = { room: "#1d2d66", market: "#2c3b7a", hall: "#120d2a", inside: "#0d0a1c" };
  const LAMP: Record<Place, [number, number, number]> = { room: [cx, TABLE.top + 0.25, cz], market: mk.lamp, hall: hl.lamp, inside: [OFFSET.inside, 2.4, 0] };
  const LCOL: Record<Place, string> = { room: "#ffb050", market: "#ffb050", hall: "#ff7a3a", inside: "#ffb83a" };
  const AMB: Record<Place, [string, string]> = { room: ["#c6d2f6", "#7284c0"], market: ["#c6d2f6", "#7a88c8"], hall: ["#c8c4f6", "#9a96d8"], inside: ["#e0d0f6", "#9a8ad0"] };
  const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); scene.add(chars);
  const setPins = (h: [number, number, number] | null, camPos: THREE.Vector3) => { pins.visible = !!h; if (!h) return; const c = new THREE.Vector3(...h), dir = camPos.clone().sub(c).normalize(); pins.position.copy(c.add(dir.multiplyScalar(0.27))); pins.lookAt(camPos); };
  return { root, L, chars, cube, chainsFn, setPins, hallCube: hl.cube, hallGlow: hl.glow,
    setPlace: (p: Place) => { (Object.keys(places) as Place[]).forEach((k) => { places[k].visible = k === p; }); scene.background = new THREE.Color(BG[p]); },
    update: (F: number, cam: THREE.PerspectiveCamera) => { scene.userData.camera = cam; L.fit(cam, 26, 10); INK.color.set("#070b1e");
      candle.intensity = 3.2 * (1 + 0.05 * Math.sin(F * 0.7) + 0.03 * Math.sin(F * 1.9)); flame.scale.y = 1.5 + 0.12 * Math.sin(F * 0.8); ins.update(F); hl.cube.rotation.y = 0.5 + F * 0.02; },
    siteLight: (group: THREE.Object3D, p: Place, boost = 1) => { const q = group.worldToLocal(new THREE.Vector3(...LAMP[p]));
      const lamps: Lamp[] = [{ pos: [q.x, q.y, q.z], color: LCOL[p], strength: 1.25 * boost, reach: 5 / D_SCALE }];
      applySiteLight(group, { color: AMB[p][0], ambient: AMB[p][1], lamps }); },
  };
};
