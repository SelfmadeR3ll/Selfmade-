// Baba Yaga STORY Short · nine settings, one pure function of the frame. Order inside every frame: camera -> light -> set -> characters.
import React, { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { buildCharacter, disposeCharacter, type Env } from "../../kit/character/build";
import { mountWorld, S0, skull, canvasTex, type S, type R } from "./world";
import { stand } from "./pose";
import { local, type V3 } from "../../kit/character/skeleton";
import { HERO, STEPMOTHER, BABA, WHITE, RED, BLACK, type CastMember } from "./cast";
import { worldMat } from "../../kit/light";
import { doll } from "./Sheet";
import { WORDS, SENT, TOTAL } from "./storywords";
import { stepWalk, talk, type Word } from "../../kit/character/motion";
import { m2D } from "./layout";
import { loadFont } from "@remotion/google-fonts/Anton";
const { fontFamily: ANTON } = loadFont();

const rnd = (s: number) => { const x = Math.sin(s * 127.1 + 31.7) * 43758.5453; return x - Math.floor(x); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (x: number) => { const k = clamp(x); return k * k * (3 - 2 * k); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const st = (n: number) => SENT[n - 1][0], en = (n: number) => SENT[n - 1][1];
const wordF = (n: number, prefix: string, after = 0) => { const w = WORDS.find((q) => q.f0 >= Math.max(st(n), after) && q.f0 <= en(n) && q.t.toLowerCase().replace(/[^a-z']/g, "").startsWith(prefix)); return w ? w.f0 : st(n); };


const span = (n: number, from: string, to: string): Word[] => { const ws = WORDS.filter((q) => q.f0 >= st(n) && q.f0 <= en(n)), norm = (t: string) => t.toLowerCase().replace(/[^a-z\']/g, ""), i0 = ws.findIndex((q) => norm(q.t).startsWith(from)), i1 = ws.findIndex((q, j) => j >= i0 && norm(q.t).startsWith(to)); return i0 < 0 || i1 < 0 ? [] : ws.slice(i0, i1 + 1); };
const BABA_SAYS: Word[] = [...span(8, "sort", "morning"), ...span(8, "or", "you"), ...span(10, "how", "it"), ...span(11, "get", "girls")];
const HERO_SAYS: Word[] = span(10, "by", "blessing");
const speak = (face: any, F: number, words: Word[]) => { const t = talk(F, words); return t.talking ? { ...face, mouth: "talk" as const, talk: t.mouth } : face; };
const walkPose = (face: any, F: number, f0: number, x: number, z0: number, steps: number, L: number, o: any = {}) => {
  const base = stand(F, face, x, z0, 0, (c: V3) => ({ R: local(c, 0, 0.62, -0.1, 0.1), L: local(c, 0, -0.62, -0.1, 0.1) }), o);
  const w = stepWalk({ f0, origin: [m2D(x), m2D(z0)], heading: 0, L, width: 0.28, steps, height: 1.21, drop: 0.1 }, F);
  const swing = (side: number) => local(w.hips, 0, 0.62 * side, -0.15, 0.1 + 0.5 * w.forwardR * side);
  return { ...base, hips: w.hips, footR: w.footR, footL: w.footL, handR: swing(1), handL: swing(-1) };
};
const buildOf = (p: any, cm: CastMember, W: any, envFor: any, gs: THREE.Group[]) => { const g = buildCharacter(p, cm.style, envFor(W.chars)); gs.push(g); };
// ---------------------------------------------------------------- blocks and cameras
type Id = "house" | "forest" | "hut" | "grain" | "hut2" | "burn" | "dawn" | "sun" | "finale";
const BL: { id: Id; a: number; b: number }[] = [{ id: "house", a: 1, b: 2 }, { id: "forest", a: 3, b: 5 }, { id: "hut", a: 6, b: 7 }, { id: "grain", a: 8, b: 11 }, { id: "hut2", a: 12, b: 12 }, { id: "burn", a: 13, b: 13 }, { id: "dawn", a: 14, b: 14 }, { id: "sun", a: 15, b: 15 }, { id: "finale", a: 16, b: 16 }];
const F0 = BL.map((b, i) => (i === 0 ? 0 : st(b.a) - 6));
export const BLK = BL.map((b, i) => ({ ...b, f0: F0[i], f1: i + 1 < BL.length ? F0[i + 1] - 1 : TOTAL - 1 }));
export const blockIndex = (F: number) => Math.max(0, BLK.findIndex((b) => F >= b.f0 && F <= b.f1));
type Cam = { from: V3; to: V3; tgt: V3; fov: number };
const CAMS: Record<Id, Cam> = {
  house: { from: [0.1, 1.8, 8.8], to: [0.3, 1.75, 6.6], tgt: [0, 1.55, 0], fov: 44 },
  forest: { from: [0, 3.0, 12.6], to: [0, 2.7, 10.4], tgt: [0, 1.0, -2.0], fov: 46 },
  hut: { from: [0, 1.8, 7.6], to: [0, 1.7, 5.6], tgt: [0, 1.5, -1.5], fov: 46 },
  grain: { from: [0, 1.9, 8.2], to: [0, 1.8, 6.4], tgt: [0, 1.6, -0.2], fov: 46 },
  hut2: { from: [0, 1.7, 7.0], to: [0, 1.6, 5.6], tgt: [0, 1.5, -0.5], fov: 46 },
  burn: { from: [0, 1.8, 8.2], to: [0, 1.7, 6.6], tgt: [0, 1.5, 0], fov: 46 },
  dawn: { from: [0, 2.2, 9.8], to: [0, 2.0, 8.2], tgt: [0, 1.4, 0], fov: 44 },
  sun: { from: [0, 2.2, 9.8], to: [0, 2.0, 8.2], tgt: [0, 1.4, 0], fov: 44 },
  finale: { from: [0, 2.6, 10.8], to: [0, 2.1, 8.6], tgt: [0, 1.2, -0.6], fov: 46 },
};
export const camAt = (F: number) => { const b = BLK[blockIndex(F)], c = CAMS[b.id], k = ease((F - b.f0) / Math.max(1, b.f1 - b.f0)); return { pos: [lerp(c.from[0], c.to[0], k), lerp(c.from[1], c.to[1], k), lerp(c.from[2], c.to[2], k)] as V3, target: c.tgt, fov: c.fov }; };

// ---------------------------------------------------------------- set pieces
const plankTex = (a: string, b: string, line: string) => canvasTex(512, 512, (g) => { for (let r = 0; r < 8; r++) { g.fillStyle = r % 2 ? a : b; g.fillRect(0, r * 64, 512, 62); g.fillStyle = line; g.fillRect(0, r * 64 + 62, 512, 3); for (let i = 0; i < 14; i++) { g.fillStyle = "rgba(0,0,0,0.12)"; g.fillRect(rnd(r * 20 + i) * 512, r * 64 + rnd(r * 20 + i + 3) * 60, 20 + rnd(i) * 90, 2); } } });
const skyTexOf = (top: string, mid: string, low: string, sun?: [number, number, number, string]) => canvasTex(1024, 512, (g) => { const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, top); gr.addColorStop(0.55, mid); gr.addColorStop(1, low); g.fillStyle = gr; g.fillRect(0, 0, 1024, 512); if (sun) { const [x, y, r, c] = sun; const rg = g.createRadialGradient(x, y, 4, x, y, r); rg.addColorStop(0, "#fffbe8"); rg.addColorStop(0.18, c); rg.addColorStop(1, "rgba(255,200,120,0)"); g.fillStyle = rg; g.fillRect(0, 0, 1024, 512); } });
const mat = (map: THREE.Texture, side: THREE.Side = THREE.FrontSide) => new THREE.MeshStandardMaterial({ map, roughness: 0.95, side });
const glow = (c: string, o = 1) => new THREE.MeshBasicMaterial({ color: c, transparent: o < 1, opacity: o, toneMapped: false, depthWrite: o >= 1 });
const flame = (x: number, z: number, h: number, c1: string, c2: string, seed: number, F: number) => { const g = new THREE.Group(); for (let i = 0; i < 6; i++) { const hh = h * (1 - i * 0.1) * (0.88 + 0.12 * Math.sin(F * 0.5 + seed + i * 1.7)); const cone = new THREE.Mesh(new THREE.ConeGeometry(0.17 - i * 0.015, hh, 7), glow(i % 2 ? c1 : c2)); cone.position.set((rnd(seed + i) - 0.5) * 0.5 + 0.04 * Math.sin(F * 0.4 + i), hh * 0.5, (rnd(seed + i + 9) - 0.5) * 0.3); cone.rotation.z = (rnd(seed + i + 4) - 0.5) * 0.4 + 0.1 * Math.sin(F * 0.3 + i); g.add(cone); } g.position.set(x, 0, z); return g; };
function room(add: (o: THREE.Object3D) => THREE.Object3D, p: { wall: string; wall2: string; floor: string; floor2: string; w: number; d: number; h: number; ceil: string }) {
  const wt = plankTex(p.wall, p.wall2, "#120a06"), ft = plankTex(p.floor, p.floor2, "#0c0704"); wt.wrapS = wt.wrapT = ft.wrapS = ft.wrapT = THREE.RepeatWrapping; wt.repeat.set(3, 2); ft.repeat.set(2, 2);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(p.w, p.d + 8), mat(ft)); floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, -p.d / 2 + 7); add(floor);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(p.w, p.h), mat(wt)); back.position.set(0, p.h / 2, -p.d + 3); add(back);
  for (const s of [-1, 1]) { const sd = new THREE.Mesh(new THREE.PlaneGeometry(p.d + 8, p.h), mat(wt)); sd.rotation.y = -s * Math.PI / 2; sd.position.set(s * p.w / 2, p.h / 2, -p.d / 2 + 7); add(sd); }
  const ce = new THREE.Mesh(new THREE.PlaneGeometry(p.w, p.d + 8), new THREE.MeshStandardMaterial({ color: p.ceil, roughness: 1, side: THREE.DoubleSide })); ce.rotation.x = Math.PI / 2; ce.position.set(0, p.h, -p.d / 2 + 7); add(ce);
  for (let i = 0; i < 5; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(p.w, 0.22, 0.22), worldMat("#2a1c12")); b.position.set(0, p.h - 0.11, 3 - i * 2.4); add(b); }
}

// ---------------------------------------------------------------- the frame
export type MapItem = { F: number };
const Inner: React.FC<{ F: number }> = ({ F }) => {
  const { camera, scene, gl, advance, invalidate } = useThree(), cam = camera as THREE.PerspectiveCamera;
  const W = useMemo(() => mountWorld(scene, gl), [scene, gl]);
  const D = useMemo(() => { const sk = W.W.g.children[0] as THREE.Mesh; return { sun: W.L.sun.intensity, sky: W.L.sky.intensity, col: W.L.sun.color.clone(), map: (sk.material as THREE.MeshBasicMaterial).map, sk }; }, [W]);
  const [handle] = useState(() => delayRender("story"));
  useEffect(() => { advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); continueRender(handle); }); }, [handle, advance]);
  const fh = useMemo(() => delayRender("frame" + F), [F]);
  useEffect(() => { requestAnimationFrame(() => requestAnimationFrame(() => { advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); continueRender(fh); }); })); }, [fh, advance]);
  const bi = blockIndex(F), B = BLK[bi], id = B.id, outdoors = id === "forest" || id === "hut" || id === "hut2" || id === "dawn" || id === "sun" || id === "finale";
  const s = camAt(F), shake = shakeAt(F), sk = (k: number) => shake * Math.sin(F * (2.7 + k) + k * 5);
  cam.position.set(s.pos[0] + sk(0), s.pos[1] + sk(1), s.pos[2]); cam.up.set(0, 1, 0); cam.lookAt(new THREE.Vector3(...s.target)); cam.fov = s.fov; cam.near = 0.05; cam.far = 200; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  const S = worldState(F, id); W.update(F, cam, S);
  // light per setting (every frame: the same mount is reused)
  gl.toneMappingExposure = 1.0; W.L.sun.intensity = D.sun; W.L.sky.intensity = D.sky; W.L.sun.color.copy(D.col); (D.sk.material as THREE.MeshBasicMaterial).map = D.map; (D.sk.material as THREE.MeshBasicMaterial).needsUpdate = true;
  W.W.fogs.forEach((f) => (f.material as THREE.MeshBasicMaterial).color.set("#b8d28a")); W.W.g.visible = outdoors;
  const envFor = (g: THREE.Object3D): Env => { const cd = g.worldToLocal(cam.position.clone()), kd = W.L.sunDir.clone(); return { cam: [cd.x, cd.y, cd.z], light: [kd.x, kd.y, kd.z], shadow: "#0c1a30", shadowStrength: 0.5, shadowLength: 1.0 }; };
  useLayoutEffect(() => {
    const gs: THREE.Group[] = [], ex: THREE.Object3D[] = [], add = (o: THREE.Object3D) => { scene.add(o); ex.push(o); return o; };
    const lamp = (c: string, i: number, x: number, y: number, z: number, d = 9) => { const l = new THREE.PointLight(c, i, d, 1.4); l.position.set(x, y, z); add(l); return l; };
    const pockets = (c: V3) => ({ R: local(c, 0, 0.45, -0.25, 0.35), L: local(c, 0, -0.45, -0.25, 0.35) });
    const hips = (c: V3) => ({ R: local(c, 0, 0.72, -0.05, 0.12), L: local(c, 0, -0.72, -0.05, 0.12) });
    const out = (c: V3) => ({ R: local(c, 0, 0.5, 0.2, 0.6), L: local(c, 0, -0.5, 0.2, 0.6) });
    const up = (c: V3) => ({ R: local(c, 0, 0.55, 0.3, 1.3), L: local(c, 0, -0.55, 0.3, 1.3) });
    const hug = (c: V3) => ({ R: local(c, 0, 0.3, 0.05, 0.55), L: local(c, 0, -0.3, 0.05, 0.55) });
    const put = (cm: CastMember, x: number, z: number, a: (c: V3) => any, face = cm.face, o: any = {}, turn = 0) => { gs.push(buildCharacter(stand(F, face, x, z, turn, a, o), cm.style, envFor(W.chars))); };
    const t = (n: number) => F - st(n);
    const fearful = { ...HERO.face, eyes: "O" as const, mouth: "o" as const };
    if (!outdoors) { W.L.sun.intensity = 0.12; W.L.sky.intensity = 0.25; }

    if (id === "house") {
      scene.background = new THREE.Color("#0a0e18"); gl.toneMappingExposure = 1.5;
      room(add, { wall: "#4a3a30", wall2: "#3e3028", floor: "#3a2c22", floor2: "#30241c", w: 8, d: 10, h: 3.6, ceil: "#1c1410" });
      const hearth = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.2, 0.8), worldMat("#2a2624")); hearth.position.set(1.4, 1.1, -5.7); add(hearth);
      const mantel = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.14, 0.95), worldMat("#4a3626")); mantel.position.set(1.4, 2.25, -5.65); add(mantel);
      const hole = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.1, 0.1), new THREE.MeshBasicMaterial({ color: "#050304" })); hole.position.set(1.4, 0.7, -5.28); add(hole);
      for (let i = 0; i < 3; i++) { const lg = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.9, 8), worldMat("#1c1816")); lg.rotation.z = Math.PI / 2 + (i - 1) * 0.3; lg.position.set(1.4 + (i - 1) * 0.1, 0.18 + i * 0.12, -5.22); add(lg); }
      for (let i = 0; i < 6; i++) { const a = new THREE.Mesh(new THREE.SphereGeometry(0.1 + rnd(i) * 0.06, 6, 6), worldMat("#3a3636")); a.scale.y = 0.5; a.position.set(0.9 + i * 0.2, 0.1, -5.1); add(a); }
      const pot = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), worldMat("#1c1c20")); pot.position.set(2.5, 2.4, -5.65); pot.rotation.x = Math.PI; add(pot);
      const tb = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.1, 1.0), worldMat("#4a3626")); tb.position.set(-1.6, 0.78, -3.6); add(tb); for (const [x, z] of [[-2.3, -4.0], [-0.9, -4.0], [-2.3, -3.2], [-0.9, -3.2]]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.75, 6), worldMat("#3a2a1c")); l.position.set(x, 0.38, z); add(l); }
      const bowl = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), worldMat("#8a8a92")); bowl.rotation.x = Math.PI; bowl.position.set(-1.6, 0.9, -3.6); add(bowl);
      const win = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.5), new THREE.MeshBasicMaterial({ color: "#2a4a78" })); win.position.set(-1.6, 2.2, -6.95); add(win);
      for (const dx of [-0.6, 0, 0.6]) { const bar = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.5, 0.06), worldMat("#1c1410")); bar.position.set(-1.6 + dx * 0.5, 2.2, -6.9); add(bar); }
      lamp("#7a9cf0", 40, -2.0, 2.4, -3.5, 14); lamp("#9fbfff", 45, 0, 3.0, 3.5, 16); lamp("#5a7ad0", 20, 2.2, 1.2, -4.8, 8);
      const pt = ease((F - 10) / 14);
      put(HERO, -0.85, 1.2, pockets, fearful, { tilt: -0.05 + 0.1 * pt, shake: t(2) > 0 ? 0.3 : 0 }, 0.3);
      put(STEPMOTHER, 0.95, 0.2, (c) => (F < st(2) - 4 ? { R: local(c, 0, 0.9 + 0.2 * pt, 0.1 + 0.35 * pt, 0.6 + 0.3 * pt), L: local(c, 0, -0.72, -0.05, 0.12) } : hips(c)), F >= st(2) ? { ...STEPMOTHER.face, mouth: "smirk" as const } : STEPMOTHER.face, { lean: -0.03 + 0.1 * ease(t(2) / 20), tilt: 0.05 }, -0.25);
    }
    if (id === "forest" || id === "finale") {
      const fin = id === "finale";
      put(HERO, fin ? -0.8 : -0.2, fin ? 3.6 : 5.5, pockets, fin ? { ...HERO.face, eyes: "arc", mouth: "smile" } : fearful, { tilt: -0.05, lean: fin ? 0.04 : -0.14 * ease(t(3) / 16) }, fin ? 0.25 : 0);
      S.riders.forEach((r, i) => { if (!r.vis) return; const cm = [WHITE, RED, BLACK][i]; const rf = i === 2 && (fin || F >= st(5)) ? { ...cm.face, mouth: "smirk" as const } : cm.face; put(cm, r.x, r.z, out, rf, { lift: 0.22 + Math.max(0, r.y), lean: 0.04 }); });
      if (fin) lamp("#7a6aff", 10, 1.2, 2.4, 0.8, 8);
    }
    if (id === "hut" || id === "hut2") {
      const hut2 = id === "hut2";
      if (!hut2 && F < st(6) + 20 + 6 * 10.6 + 2) gs.push(buildCharacter(walkPose(fearful, F, st(6) + 20, -0.9, -1.4, 6, 1.0, { tilt: -0.05 }), HERO.style, envFor(W.chars)));
      else put(HERO, -0.9, 1.17, pockets, hut2 ? { ...HERO.face, eyes: "O" as const, mouth: "o" as const } : fearful, { tilt: -0.05, lean: hut2 ? -0.1 * ease(t(12) / 20) : 0.04 }, hut2 ? 0.4 : 0);
      const bz = -1.07, bw0 = st(7) - 4, babaWalking = id === "hut" && F < bw0 + 5 * 10.6 + 2;
      if (id === "hut2" || F >= st(7) - 4) {
        const talk = { ...BABA.face, mouthOpen: 0.9 };
        if (babaWalking) gs.push(buildCharacter(walkPose(talk, F, bw0, 0.9, -3.3, 5, 1.08, { lean: 0.3, tilt: 0.16, bendX: 0.15 }), BABA.style, envFor(W.chars)));
        else put(BABA, 0.9, bz, (c) => (hut2 ? { R: local(c, 0, 0.35, 0.5, 1.2), L: local(c, 0, -0.62, -0.2, 0.1) } : { R: local(c, 0, 0.55, 0.45, 1.0), L: local(c, 0, -0.62, -0.2, 0.1) }), talk, { lean: 0.3, tilt: 0.16, bendX: 0.15 });
      }
      if (hut2) { const k = ease(t(12) / 30), sk = skull(); sk.scale.setScalar(1.5); sk.position.set(lerp(0.3, -0.35, k), lerp(2.0, 1.7, k) + 0.05 * Math.sin(F * 0.3), lerp(-0.9, 0.8, k)); sk.rotation.y = -0.4; add(sk); lamp("#9dff8a", 26, sk.position.x, sk.position.y, sk.position.z + 0.6, 9); }
    }
    if (id === "grain") {
      scene.background = new THREE.Color("#120a06"); gl.toneMappingExposure = 1.3;
      room(add, { wall: "#5a4330", wall2: "#4d3827", floor: "#4a3626", floor2: "#3e2d20", w: 9, d: 11, h: 4, ceil: "#2a1c12" });
      const gt = canvasTex(256, 256, (g) => { g.fillStyle = "#c79a3a"; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 1400; i++) { g.fillStyle = ["#e6c05a", "#a57a28", "#f0d27a", "#8a6420"][i % 4]; g.fillRect(rnd(i) * 256, rnd(i + 1) * 256, 3, 2); } });
      const shrink = 1 - 0.88 * ease((F - (st(9) + 40)) / 60);
      const pile = new THREE.Mesh(new THREE.ConeGeometry(2.6, 2.7, 24), mat(gt)); pile.scale.set(shrink, shrink, 0.8 * shrink); pile.position.set(1.7, 1.35 * shrink, -3.2); add(pile);
      const pile2 = new THREE.Mesh(new THREE.ConeGeometry(1.6, 1.7, 20), mat(gt)); pile2.scale.setScalar(shrink); pile2.position.set(2.5, 0.85 * shrink, -1.4); add(pile2);
      for (let i = 0; i < 90; i++) { const gr = new THREE.Mesh(new THREE.SphereGeometry(0.035, 5, 4), worldMat("#e6c05a")); gr.scale.set(1, 0.6, 1); const a = rnd(i) * 6.28, r = 0.3 + rnd(i + 3) * 1.9; gr.position.set(1.0 + Math.cos(a) * r, 0.03, -0.6 + Math.sin(a) * r * 0.6 + 0.3); add(gr); }
      for (const [x, z, r] of [[-3.2, -3, 0.6], [-3.6, -1.4, 0.5]]) { const bar = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.85, r * 2.0, 14), worldMat("#6a4a2a")); bar.position.set(x, r, z); add(bar); }
      const nSack = F > st(9) + 70 ? 3 : 0; for (let i = 0; i < nSack; i++) { const sack = new THREE.Mesh(new THREE.CapsuleGeometry(0.3, 0.45, 6, 12), worldMat("#b89a68")); sack.position.set(-2.4 + i * 0.7, 0.42, -4.4 + (i % 2) * 0.4); sack.scale.set(1, 1, 0.9); add(sack); const tie = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.03, 6, 12).rotateX(Math.PI / 2), worldMat("#6a4a2a")); tie.position.set(sack.position.x, 0.82, sack.position.z); add(tie); }
      const win = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.1), new THREE.MeshBasicMaterial({ color: F > st(9) + 30 ? "#2a3a78" : "#1c3a66" })); win.position.set(-1.4, 2.5, -7.95); add(win);
      const tb = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.1, 0.9), worldMat("#5a4330")); tb.position.set(-2.3, 1.0, -3.0); add(tb);
      const cand = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.4, 8), worldMat("#e8dcc0")); cand.position.set(-2.3, 1.25, -3.0); add(cand); const fl = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.2 + 0.03 * Math.sin(F * 0.7), 6), glow("#ffd060")); fl.position.set(-2.3, 1.55, -3.0); add(fl);
      lamp("#ffb347", 9 * (0.92 + 0.08 * Math.sin(F * 0.6)), -2.3, 1.9, -2.6, 11); lamp("#ff9a48", 7, 0.5, 3.2, 2.0, 12);
      const dg = ease((F - st(9)) / 12) * (1 - ease((F - en(9)) / 20)); const d = doll(); d.position.set(0.85, 0, 2.6); d.scale.setScalar(1.0 + 0.12 * Math.sin(F * 0.5) * dg); add(d); lamp("#ffe6a0", 6 + 40 * dg, 0.85, 1.2, 3.4, 5 + 3 * dg);
      for (let i = 0; i < 18 * dg; i++) { const a = F * 0.08 + i * 1.3, sp = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 6), glow("#fff0a0")); sp.position.set(0.85 + Math.cos(a) * (0.5 + 0.03 * i), 0.4 + ((F * 0.02 + i * 0.17) % 1.8), 2.6 + Math.sin(a) * 0.4); add(sp); }
      const bT = F < st(10) ? 0 : 1; const talkB = speak({ ...BABA.face, brows: { ang: -0.8, height: 0.1 } }, F, BABA_SAYS);
      put(HERO, -0.7, 1.3, pockets, F >= st(10) ? speak({ ...HERO.face, eyes: "arc", mouth: "smile" }, F, HERO_SAYS) : fearful, { tilt: -0.05 }, 0.25);
      const bx = F >= st(11) ? lerp(0.0, 0.5, ease(t(11) / 12)) : 0.0;
      put(BABA, bx, -1.6, (c) => (F >= st(11) ? { R: local(c, 0, 1.0, 0.3, 0.6), L: local(c, 0, -0.65, 0.4, 0.2) } : F >= st(10) ? { R: local(c, 0, 0.7, 0.9, 0.7), L: local(c, 0, -0.7, 0.9, 0.7) } : { R: local(c, 0, 0.6, 0.4, 1.1), L: local(c, 0, -0.65, 0.4, 0.2) }), talkB, { lean: 0.3 + 0.1 * bT, tilt: 0.16, bendX: 0.15, shake: F >= st(10) && F <= en(11) ? 0.5 : 0 }, 0.1);
    }
    if (id === "burn") {
      scene.background = new THREE.Color("#07100c"); gl.toneMappingExposure = 1.5;
      room(add, { wall: "#4a3a30", wall2: "#3e3028", floor: "#3a2c22", floor2: "#30241c", w: 8, d: 10, h: 3.6, ceil: "#1c1410" });
      const hearth = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.2, 0.8), worldMat("#2a2624")); hearth.position.set(1.6, 1.1, -5.7); add(hearth);
      const sk = skull(); sk.scale.setScalar(1.0); sk.position.set(1.05, 2.0, 1.3); add(sk); const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.2, 6), worldMat("#4a3626")); stick.position.set(1.05, 1.3, 1.3); add(stick);
      lamp("#9dff8a", 40, 0.9, 2.2, 2.4, 14); lamp("#6aff7a", 30, -1.2, 1.6, 0.8, 10); lamp("#b8ffb0", 25, 0, 3.0, 3.5, 14);
      const ramp = ease(t(13) / 30), ashK = ease((F - (st(13) + (en(13) - st(13)) * 0.62)) / 14), burning = ashK < 1;
      if (ramp > 0 && ashK < 0.98) for (let i = 0; i < 9; i++) add(flame(-1.2 + (rnd(i) - 0.5) * 1.0, -0.3 + (rnd(i + 5) - 0.5) * 0.6, (0.4 + 1.3 * ramp) * (1 + rnd(i + 2) * 0.8) * (1 - ashK * 0.7), "#6aff5a", "#d8ff7a", i * 5, F));
      for (let i = 0; i < 40; i++) { const a = new THREE.Mesh(new THREE.SphereGeometry(0.03 + rnd(i) * 0.03, 5, 5), glow(i % 3 ? "#9aa0a0" : "#d8ffd0")); a.position.set(-1.2 + (rnd(i + 3) - 0.5) * 1.6 + 0.2 * Math.sin(F * 0.1 + i), 0.5 + ((rnd(i + 8) * 3 + F * 0.03 * (0.6 + rnd(i))) % 3.0), -0.3 + (rnd(i + 11) - 0.5) * 1.0); add(a); }
      if (ashK > 0) { const ash = new THREE.Mesh(new THREE.ConeGeometry(0.7, 0.35, 12), worldMat("#6a6a68")); ash.scale.setScalar(ashK); ash.position.set(-1.2, 0.17 * ashK, -0.3); add(ash); }
      put(HERO, 0.55, 1.2, (c) => ({ R: local(c, 0, 0.55, 0.3, 1.2), L: local(c, 0, -0.45, -0.25, 0.35) }), { ...HERO.face, eyes: "arc", mouth: "smile" }, { tilt: -0.05 }, -0.1);
      if (burning) put(STEPMOTHER, -1.2, -0.3, up, { ...STEPMOTHER.face, eyes: "O", mouth: "o" }, { lean: -0.12, tilt: 0.15, shake: 0.9 * ramp, lift: 0 }, 0.2);
    }
    if (id === "dawn" || id === "sun") {
      const dawn = id === "dawn", tt = t(dawn ? 14 : 15), k = ease(tt / 26), rx = lerp(7, dawn ? 0.9 : 1.0, k);
      (D.sk.material as THREE.MeshBasicMaterial).map = dawn ? skyTexOf("#6a7fb0", "#e8c9a0", "#fff1c8", [300, 380, 260, "#ffd890"]) : skyTexOf("#ff7a2a", "#ffb04a", "#ffe08a", [512, 230, 300, "#fff0a0"]); (D.sk.material as THREE.MeshBasicMaterial).needsUpdate = true;
      scene.background = new THREE.Color(dawn ? "#e8d0a8" : "#ffb04a"); W.W.lampSk.intensity = 0; W.W.lampHut.intensity = 0;
      W.L.sun.color.set(dawn ? "#ffe2b0" : "#ffc070"); W.L.sun.intensity = dawn ? 1.1 : 1.5; W.L.sky.intensity = 1.0; gl.toneMappingExposure = dawn ? 1.25 : 1.3;
      W.W.fogs.forEach((f) => (f.material as THREE.MeshBasicMaterial).color.set(dawn ? "#ffe8c0" : "#ffd090"));
      if (!dawn) for (let i = 0; i < 6; i++) add(flame(-2.2 + i * 0.95, 1.4 + (i % 2) * 0.6, (0.6 + 0.9 * ease(tt / 40)) * (1 + rnd(i) * 0.6), "#ff5a1a", "#ffd23a", i * 7, F));
      const cm = dawn ? WHITE : RED; put(cm, rx, 0.3, out, dawn ? { ...cm.face, mouth: "smile" as const } : { ...cm.face, mouth: "laugh" as const }, { lift: 0.22 + Math.max(0, S.riders[dawn ? 0 : 1].y), lean: 0.04 });
      put(HERO, rx - 1.4 - (dawn ? 0.2 * Math.sin(F * 0.3) : 0), 2.4, dawn ? (c) => ({ R: local(c, 0, 0.7, 0.1, 0.9), L: local(c, 0, -0.45, -0.25, 0.35) }) : up, { ...HERO.face, eyes: "O", mouth: "o" }, { tilt: 0.1, lean: -0.1, shake: dawn ? 0 : 0.7 * ease(tt / 30) }, -0.4);
    }
    gs.forEach((g) => W.chars.add(g)); W.siteLight(W.chars); invalidate();
    return () => { gs.forEach((g) => { W.chars.remove(g); disposeCharacter(g); }); ex.forEach((o) => o.parent?.remove(o)); };
  });
  return null;
};

// ---------------------------------------------------------------- state that drives the world's horses and hut
function worldState(F: number, id: Id): S {
  const s: S = { ...S0, riders: [0, 1, 2].map(() => ({ x: 0, z: -9, y: 0, vis: false, ry: 0, gait: 0, amp: 0 } as R)) }; s.flicker = 1;
  if (id === "forest") {
    const tg = [-2.3, 0.0, 2.3];
    s.riders.forEach((r, i) => { const a0 = st(3) + i * 11, k = ease((F - a0) / 22), moving = F >= a0 && F < a0 + 22; r.vis = F >= a0 - 2; r.x = lerp(11, tg[i], k); r.z = -0.9; r.gait = F * 0.55 + i; r.amp = moving ? 0.7 : 0.12; r.y = moving ? 0.06 * Math.abs(Math.sin(F * 0.55 + i)) : 0.02 * Math.sin(F * 0.18 + i); });
  }
  if (id === "finale") { const r = s.riders[2]; r.vis = true; r.x = 1.2; r.z = -0.2; r.gait = F * 0.15; r.amp = 0.1; r.y = 0.02 * Math.sin(F * 0.18); r.ry = -0.35; }
  if (id === "dawn" || id === "sun") { const i = id === "dawn" ? 0 : 1, tt = F - st(id === "dawn" ? 14 : 15), k = ease(tt / 26), r = s.riders[i]; r.vis = true; r.x = lerp(7, id === "dawn" ? 0.9 : 1.0, k); r.z = 0.3; r.ry = -0.3; r.gait = F * 0.6; r.amp = tt < 26 ? 0.7 : 0.2; r.y = 0.05 * Math.abs(Math.sin(F * 0.6)); }
  if (id === "hut" || id === "hut2") { s.flare = id === "hut" ? ease((F - st(7) + 6) / 10) * 0.8 : 0.5; if (id === "hut" && F >= st(7) - 4 && F < st(7) + 40) { s.hutAmp = 0.5; s.hutGait = F * 0.5; s.hutY = 0.06 * Math.abs(Math.sin(F * 0.5)); } }
  return s;
}
function shakeAt(F: number) { const b = BLK[blockIndex(F)].id; if (b === "grain" && F >= st(10) && F <= en(11)) return 0.03; if (b === "burn") return 0.02 * ease((F - st(13)) / 30); if (b === "sun") return 0.015; return 0; }

// ---------------------------------------------------------------- captions and overlays
const FONT = `${ANTON}, Impact, 'Arial Black', sans-serif`;
const HOT = new Set(["WHITE", "RED", "BLACK", "DAWN", "SUN", "NIGHT", "SUBSCRIBE", "BABA", "YAGA", "IRON", "SKULL", "GRAIN", "DOLL", "BLESSING", "BLESSED", "EATEN", "FIRE", "FLAME", "ASH", "ALIVE", "COMMENT", "ONE", "TWO", "THREE", "RIGHT"]);
const Captions: React.FC<{ F: number }> = ({ F }) => {
  const i = WORDS.findIndex((w) => F >= w.f0 && F < w.f1), w = i >= 0 ? WORDS[i] : null; if (!w) return null;
  const tx = w.t.replace(/[.,!?":;]/g, "").toUpperCase(), k = Math.min(1, (F - w.f0) / 4), sc = 1 + 0.28 * (1 - k) * (1 - k), hot = HOT.has(tx);
  return <div style={{ position: "absolute", left: 40, right: 40, bottom: 330, textAlign: "center", fontFamily: FONT, fontSize: hot ? 132 : 118, lineHeight: 1, color: hot ? "#ffd24a" : "#fff", transform: `scale(${sc})`, WebkitTextStroke: "10px #0a0a14", paintOrder: "stroke fill", whiteSpace: "nowrap" }}>{tx}</div>;
};
const proj = (F: number, p: [number, number, number]) => { const s = camAt(F), c = new THREE.PerspectiveCamera(s.fov, 1080 / 1920, 0.05, 200); c.position.set(...s.pos); c.up.set(0, 1, 0); c.lookAt(new THREE.Vector3(...s.target)); c.updateMatrixWorld(); const v = new THREE.Vector3(...p).project(c); return { x: ((v.x + 1) / 2) * 1080, y: ((1 - v.y) / 2) * 1920 }; };
const inS = (F: number, n: number) => F >= st(n) - 4 && F <= en(n) + 4;
const Overlays: React.FC<{ F: number }> = ({ F }) => {
  const end = F >= TOTAL - 45, bi = blockIndex(F), B = BLK[bi];
  const stl = { position: "absolute" as const, left: 40, right: 40, textAlign: "center" as const, fontFamily: FONT, lineHeight: 1.08, WebkitTextStroke: "7px #0a0a14", paintOrder: "stroke fill" as const, whiteSpace: "nowrap" as const };
  const lab = (txt: string, x: number, col: string, f0: number, y = 4.2) => { if (F < f0 || !inS(F, 3) && !inS(F, 4)) return null; const p = proj(F, [x, y, -0.9]), k = Math.min(1, (F - f0) / 5), sc = 1 + 0.5 * (1 - k) * (1 - k); return <div key={txt + x} style={{ position: "absolute", left: p.x - 200, width: 400, top: p.y - 60, textAlign: "center", fontFamily: FONT, fontSize: 84, color: col, transform: `scale(${sc})`, WebkitTextStroke: "9px #0a0a14", paintOrder: "stroke fill" }}>{txt}</div>; };
  const nums = F >= st(4) - 4 && F <= en(4) && B.id === "forest", c1 = wordF(4, "one", st(4) + 14), c2 = wordF(4, "two", c1 + 1), c3 = wordF(4, "three", c2 + 1);
  const dip = Math.max(F - B.f0 < 6 ? 1 - (F - B.f0) / 6 : 0, B.f1 - F < 4 ? (4 - (B.f1 - F)) / 4 : 0);
  const sp = 1 + 0.25 * Math.max(0, 1 - (F - st(5)) / 6);
  return <>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(30,110,90,0.12), rgba(255,170,60,0.08))", mixBlendMode: "soft-light", pointerEvents: "none" }} />
    {F < en(1) + 6 && <div style={{ ...stl, top: 330, fontSize: 150, color: "#ff3b3b", transform: `scale(${1 + 0.35 * (1 - Math.min(1, F / 6))}) rotate(-3deg)`, WebkitTextStroke: "12px #0a0a14" }}>SENT TO<br />BE EATEN</div>}
    {B.id === "forest" && inS(F, 3) && <>{lab("DAWN", -2.3, "#ffffff", wordF(3, "dawn"))}{lab("SUN", 0, "#ff6a44", wordF(3, "sun"))}{lab("NIGHT", 2.3, "#a99bff", wordF(3, "night"))}</>}
    {nums && <>{lab("1", -2.3, "#ffffff", c1, 3.7)}{lab("2", 0, "#ff4a44", c2, 3.7)}{lab("3", 2.3, "#a99bff", c3, 3.7)}{!end && <div style={{ ...stl, top: 150, fontSize: 92, color: "#ffd24a" }}>PICK A RIDER</div>}</>}
    {F >= st(5) - 2 && F <= en(5) + 4 && <div style={{ ...stl, top: 190, fontSize: 58, color: "#ff3b3b", transform: `scale(${sp})` }}>SUBSCRIBE OR BLACK COMES</div>}
    {(B.id === "dawn" || B.id === "sun") && <div style={{ ...stl, top: 150, fontSize: 70, color: "#ffd24a" }}>OUR TWIST, NOT FOLKLORE</div>}
    {B.id === "finale" && !end && <div style={{ ...stl, top: 150, fontSize: 92, color: "#ffd24a" }}>DID YOU PICK RIGHT?</div>}
    {end && <><div style={{ ...stl, top: 140, fontSize: 70, color: "#fff" }}>Subscribe, and comment</div><div style={{ ...stl, top: 225, fontSize: 70, color: "#ffd24a" }}>who you want next.</div></>}
    {dip > 0 && <AbsoluteFill style={{ background: "#04080c", opacity: dip }} />}</>;
};
export const BabaStory: React.FC<{ noCaptions?: boolean; map?: MapItem[] }> = ({ noCaptions, map }) => {
  const { width, height } = useVideoConfig(), cf = useCurrentFrame(), F = (map ? map[Math.min(cf, map.length - 1)] : { F: cf }).F;
  return (
  <AbsoluteFill style={{ backgroundColor: "#0b1f22" }}>
    <ThreeCanvas width={width} height={height} shadows gl={{ antialias: true, stencil: false }} camera={{ fov: 44, near: 0.05, far: 200 }}><Inner F={F} /></ThreeCanvas>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 75% 65% at 50% 50%, rgba(0,0,0,0) 42%, rgba(4,14,14,0.72) 100%)", pointerEvents: "none" }} />
    {!noCaptions && <><Captions F={F} /><Overlays F={F} /></>}
  </AbsoluteFill>); };
export { TOTAL };
