// Baba Yaga Short · THE SETTINGS (set stills). One composition, seven settings.
import React, { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { buildCharacter, disposeCharacter, type Env } from "../../kit/character/build";
import { mountWorld, S0, buildHorse, skull, canvasTex } from "./world";
import { stand } from "./pose";
import { local, type V3 } from "../../kit/character/skeleton";
import { HERO, STEPMOTHER, BABA, WHITE, RED, BLACK, type CastMember } from "./cast";
import { inkOutline } from "../../kit/ink";
import { worldMat } from "../../kit/light";
import { doll } from "./Sheet";

export type SetId = "house" | "forest" | "hut" | "grain" | "dawn" | "sun" | "burn";
const rnd = (s: number) => { const x = Math.sin(s * 127.1 + 31.7) * 43758.5453; return x - Math.floor(x); };
const plankTex = (a: string, b: string, line: string) => canvasTex(512, 512, (g) => { for (let r = 0; r < 8; r++) { g.fillStyle = r % 2 ? a : b; g.fillRect(0, r * 64, 512, 62); g.fillStyle = line; g.fillRect(0, r * 64 + 62, 512, 3); for (let i = 0; i < 14; i++) { g.fillStyle = "rgba(0,0,0,0.12)"; g.fillRect(rnd(r * 20 + i) * 512, r * 64 + rnd(r * 20 + i + 3) * 60, 20 + rnd(i) * 90, 2); } } });
const sky = (top: string, mid: string, low: string, sun?: [number, number, number, string]) => canvasTex(1024, 512, (g) => { const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, top); gr.addColorStop(0.55, mid); gr.addColorStop(1, low); g.fillStyle = gr; g.fillRect(0, 0, 1024, 512); if (sun) { const [x, y, r, c] = sun; const rg = g.createRadialGradient(x, y, 4, x, y, r); rg.addColorStop(0, "#fffbe8"); rg.addColorStop(0.18, c); rg.addColorStop(1, "rgba(255,200,120,0)"); g.fillStyle = rg; g.fillRect(0, 0, 1024, 512); } });
const mat = (map: THREE.Texture, side: THREE.Side = THREE.FrontSide) => new THREE.MeshStandardMaterial({ map, roughness: 0.95, side });
const glow = (c: string, o = 1) => new THREE.MeshBasicMaterial({ color: c, transparent: o < 1, opacity: o, toneMapped: false, depthWrite: o >= 1 });
const flame = (x: number, z: number, h: number, c1: string, c2: string, seed: number) => { const g = new THREE.Group(); for (let i = 0; i < 5; i++) { const cone = new THREE.Mesh(new THREE.ConeGeometry(0.16 - i * 0.015, h * (1 - i * 0.12), 7), glow(i % 2 ? c1 : c2)); cone.position.set((rnd(seed + i) - 0.5) * 0.5, h * 0.5 * (1 - i * 0.1), (rnd(seed + i + 9) - 0.5) * 0.3); cone.rotation.z = (rnd(seed + i + 4) - 0.5) * 0.4; g.add(cone); } g.position.set(x, 0, z); return g; };

function room(scene: THREE.Scene, p: { wall: string; wall2: string; floor: string; floor2: string; w: number; d: number; h: number; ceil: string }) {
  const ex: THREE.Object3D[] = [], wt = plankTex(p.wall, p.wall2, "#120a06"), ft = plankTex(p.floor, p.floor2, "#0c0704"); wt.wrapS = wt.wrapT = ft.wrapS = ft.wrapT = THREE.RepeatWrapping; wt.repeat.set(3, 2); ft.repeat.set(2, 2);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(p.w, p.d + 8), mat(ft)); floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, -p.d / 2 + 7); scene.add(floor); ex.push(floor);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(p.w, p.h), mat(wt)); back.position.set(0, p.h / 2, -p.d + 3); scene.add(back); ex.push(back);
  for (const s of [-1, 1]) { const sd = new THREE.Mesh(new THREE.PlaneGeometry(p.d, p.h), mat(wt)); sd.rotation.y = -s * Math.PI / 2; sd.position.set(s * p.w / 2, p.h / 2, -p.d / 2 + 3); scene.add(sd); ex.push(sd); }
  const ce = new THREE.Mesh(new THREE.PlaneGeometry(p.w, p.d), new THREE.MeshStandardMaterial({ color: p.ceil, roughness: 1, side: THREE.DoubleSide })); ce.rotation.x = Math.PI / 2; ce.position.set(0, p.h, -p.d / 2 + 3); scene.add(ce); ex.push(ce);
  return ex;
}

const Inner: React.FC<{ id: SetId }> = ({ id }) => {
  const { camera, scene, gl, advance, invalidate } = useThree(), cam = camera as THREE.PerspectiveCamera;
  const W = useMemo(() => mountWorld(scene, gl), [scene, gl]);
  const [handle] = useState(() => delayRender("set"));
  useEffect(() => { advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); continueRender(handle); }); }, [handle, advance]);
  const CAMS: Record<SetId, [V3, V3, number]> = { house: [[0, 1.8, 7.4], [0, 1.5, 0], 44], forest: [[0, 3.0, 11.5], [0, 1.0, -2.0], 46], hut: [[0, 1.8, 6.2], [0, 1.5, -1.0], 46], grain: [[0, 1.9, 7.4], [0, 1.6, 0], 46], dawn: [[0, 2.2, 8.8], [0, 1.4, 0], 44], sun: [[0, 2.2, 8.8], [0, 1.4, 0], 44], burn: [[0, 1.8, 7.4], [0, 1.5, 0], 46] };
  const [pos, tgt, fov] = CAMS[id];
  cam.position.set(...pos); cam.up.set(0, 1, 0); cam.lookAt(new THREE.Vector3(...tgt)); cam.fov = fov; cam.near = 0.05; cam.far = 200; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  W.update(20, cam, S0);
  const envFor = (g: THREE.Object3D): Env => { const cd = g.worldToLocal(cam.position.clone()), kd = W.L.sunDir.clone(); return { cam: [cd.x, cd.y, cd.z], light: [kd.x, kd.y, kd.z], shadow: "#0c1a30", shadowStrength: 0.5, shadowLength: 1.0 }; };
  useLayoutEffect(() => {
    const gs: THREE.Group[] = [], ex: THREE.Object3D[] = [], add = (o: THREE.Object3D) => { scene.add(o); ex.push(o); return o; };
    const lamp = (c: string, i: number, x: number, y: number, z: number, d = 9) => { const l = new THREE.PointLight(c, i, d, 1.4); l.position.set(x, y, z); add(l); return l; };
    const pockets = (c: V3) => ({ R: local(c, 0, 0.45, -0.25, 0.35), L: local(c, 0, -0.45, -0.25, 0.35) });
    const hips = (c: V3) => ({ R: local(c, 0, 0.72, -0.05, 0.12), L: local(c, 0, -0.72, -0.05, 0.12) });
    const out = (c: V3) => ({ R: local(c, 0, 0.5, 0.2, 0.6), L: local(c, 0, -0.5, 0.2, 0.6) });
    const up = (c: V3) => ({ R: local(c, 0, 0.55, 0.3, 1.3), L: local(c, 0, -0.55, 0.3, 1.3) });
    const point = (c: V3) => ({ R: local(c, 0, 0.7, 0.5, 0.9), L: local(c, 0, -0.45, -0.25, 0.35) });
    const put = (cm: CastMember, x: number, z: number, a: (c: V3) => any, face = cm.face, o: any = {}, turn = 0) => { gs.push(buildCharacter(stand(20, face, x, z, turn, a, o), cm.style, envFor(W.chars))); };
    const outdoors = id === "forest" || id === "hut" || id === "dawn" || id === "sun";
    if (!outdoors) { W.W.g.visible = false; W.L.sun.intensity = 0.12; W.L.sky.intensity = 0.25; }
    const skyPlane = (tex: THREE.Texture) => { const o = W.W.g.children[0] as THREE.Mesh; (o.material as THREE.MeshBasicMaterial).map = tex; (o.material as THREE.MeshBasicMaterial).needsUpdate = true; };

    if (id === "house") {   // the stepmother's house: cold, dark, the hearth out
      scene.background = new THREE.Color("#0a0e18");
      room(scene, { wall: "#4a3a30", wall2: "#3e3028", floor: "#3a2c22", floor2: "#30241c", w: 8, d: 10, h: 3.6, ceil: "#1c1410" }).forEach((o) => ex.push(o));
      const hearth = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.8, 0.7), worldMat("#2a2624")); hearth.position.set(1.4, 0.9, -5.6); add(hearth);
      const hole = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.0, 0.1), new THREE.MeshBasicMaterial({ color: "#050304" })); hole.position.set(1.4, 0.62, -5.23); add(hole);
      for (let i = 0; i < 5; i++) { const a = new THREE.Mesh(new THREE.SphereGeometry(0.1 + rnd(i) * 0.06, 6, 6), worldMat("#2c2a2a")); a.scale.y = 0.5; a.position.set(1.0 + i * 0.22, 0.2, -5.1); add(a); }
      const t = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.1, 1.0), worldMat("#4a3626")); t.position.set(-1.6, 0.78, -3.6); add(t); for (const [x, z] of [[-2.3, -4.0], [-0.9, -4.0], [-2.3, -3.2], [-0.9, -3.2]]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.75, 6), worldMat("#3a2a1c")); l.position.set(x, 0.38, z); add(l); }
      const win = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.5), new THREE.MeshBasicMaterial({ color: "#2a4a78" })); win.position.set(-1.6, 2.2, -6.95); add(win);
      gl.toneMappingExposure = 1.5; lamp("#7a9cf0", 40, -2.0, 2.4, -3.5, 14); lamp("#9fbfff", 45, 0, 3.0, 3.5, 16); lamp("#5a7ad0", 20, 2.2, 1.2, -4.8, 8);
      put(HERO, -0.85, 1.2, pockets, { ...HERO.face, mouth: "o" }, { tilt: -0.05 }, 0.3);
      put(STEPMOTHER, 0.95, 0.2, hips, { ...STEPMOTHER.face }, { lean: -0.03, tilt: 0.05 }, -0.25);
    }
    if (id === "forest") {   // the forest road: three riders gallop past
      const arms = out;
      put(HERO, -0.2, 5.5, pockets, { ...HERO.face, mouth: "o" }, { tilt: -0.05 });
      const defs: [number, CastMember, string, string, string, "white" | "red" | "black"][] = [[-2.3, WHITE, "#f2f1ee", "#e3b84a", "#000000", "white"], [0.0, RED, "#a9322a", "#ff7a1a", "#000000", "red"], [2.3, BLACK, "#16171f", "#3a2a6a", "#1a2040", "black"]];
      for (const [x, cm, col, mn, gl2, kd] of defs) { put(cm, x, -0.9, arms, cm.face, { lift: 0.22, lean: 0.04 }); const h = buildHorse(col, mn, gl2, kd); h.position.set(x - 0.1, 0, -0.9); h.rotation.y = 0.15; inkOutline(h, { width: 0.02, min: 2.5, max: 5 }); add(h); }
    }
    if (id === "hut") {   // the hut on chicken legs: Baba Yaga storms out in her mortar
      put(HERO, -0.9, 1.2, pockets, { ...HERO.face, mouth: "o" }, { tilt: -0.05 });
      put(BABA, 0.9, -1.1, (c) => ({ R: local(c, 0, 0.55, 0.45, 1.0), L: local(c, 0, -0.62, -0.2, 0.1) }), BABA.face, { lean: 0.3, tilt: 0.16, bendX: 0.15 });
    }
    if (id === "grain") {   // inside the hut: a mountain of grain, the doll, Baba Yaga looming
      scene.background = new THREE.Color("#120a06");
      room(scene, { wall: "#5a4330", wall2: "#4d3827", floor: "#4a3626", floor2: "#3e2d20", w: 9, d: 11, h: 4, ceil: "#2a1c12" }).forEach((o) => ex.push(o));
      const gt = canvasTex(256, 256, (g) => { g.fillStyle = "#c79a3a"; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 1400; i++) { g.fillStyle = ["#e6c05a", "#a57a28", "#f0d27a", "#8a6420"][i % 4]; g.fillRect(rnd(i) * 256, rnd(i + 1) * 256, 3, 2); } });
      const pile = new THREE.Mesh(new THREE.ConeGeometry(2.6, 2.7, 24), mat(gt)); pile.position.set(1.7, 1.35, -3.2); pile.scale.z = 0.8; add(pile);
      const pile2 = new THREE.Mesh(new THREE.ConeGeometry(1.6, 1.7, 20), mat(gt)); pile2.position.set(2.5, 0.85, -1.4); add(pile2);
      for (let i = 0; i < 90; i++) { const gr = new THREE.Mesh(new THREE.SphereGeometry(0.035, 5, 4), worldMat("#e6c05a")); gr.scale.set(1, 0.6, 1); const a = rnd(i) * 6.28, r = 0.3 + rnd(i + 3) * 1.9; gr.position.set(1.0 + Math.cos(a) * r, 0.03, -0.6 + Math.sin(a) * r * 0.6 + 0.3); add(gr); }
      for (const [x, z, r] of [[-3.2, -3, 0.6], [-3.6, -1.4, 0.5]]) { const bar = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.85, r * 2.0, 14), worldMat("#6a4a2a")); bar.position.set(x, r, z); add(bar); }
      const win = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.1), new THREE.MeshBasicMaterial({ color: "#1c3a66" })); win.position.set(-1.4, 2.5, -7.95); add(win);
      const cand = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.4, 8), worldMat("#e8dcc0")); cand.position.set(-2.3, 1.25, -3.0); add(cand); const fl = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.2, 6), glow("#ffd060")); fl.position.set(-2.3, 1.55, -3.0); add(fl);
      const tb = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.1, 0.9), worldMat("#5a4330")); tb.position.set(-2.3, 1.0, -3.0); add(tb);
      lamp("#ffb347", 9, -2.3, 1.9, -2.6, 11); lamp("#ff9a48", 7, 0.5, 3.2, 2.0, 12);
      const d = doll(); d.position.set(0.85, 0, 2.6); d.scale.setScalar(1.0); add(d); lamp("#ffe6a0", 6, 0.85, 1.2, 3.4, 4); gl.toneMappingExposure = 1.3;
      put(HERO, -0.7, 1.3, pockets, { ...HERO.face, mouth: "o" }, { tilt: -0.05 }, 0.25);
      put(BABA, 0.0, -1.6, (c) => ({ R: local(c, 0, 0.6, 0.4, 1.1), L: local(c, 0, -0.65, 0.4, 0.2) }), { ...BABA.face }, { lean: 0.3, tilt: 0.16, bendX: 0.15 }, 0.1);
    }
    if (id === "dawn") {   // WHITE RIDER: pale gold dawn, the rider drags you home
      skyPlane(sky("#6a7fb0", "#e8c9a0", "#fff1c8", [300, 380, 260, "#ffd890"])); scene.background = new THREE.Color("#e8d0a8");
      W.W.lampSk.intensity = 0; W.W.lampHut.intensity = 0; W.L.sun.color.set("#ffe2b0"); W.L.sun.intensity = 1.1; W.L.sky.intensity = 1.0; gl.toneMappingExposure = 1.25;
      const sc = W.W.fogs; sc.forEach((f) => ((f.material as THREE.MeshBasicMaterial).color.set("#ffe8c0")));
      put(HERO, -0.4, 2.4, (c) => ({ R: local(c, 0, 0.7, 0.1, 0.9), L: local(c, 0, -0.45, -0.25, 0.35) }), { ...HERO.face, eyes: "O", mouth: "o" }, { tilt: 0.1, lean: -0.1 }, -0.4);
      put(WHITE, 0.9, 0.3, out, WHITE.face, { lift: 0.22, lean: 0.04 }); const h = buildHorse("#f2f1ee", "#e3b84a", "#7a7a70", "white"); h.position.set(0.8, 0, 0.3); h.rotation.y = -0.3; inkOutline(h, { width: 0.02, min: 2.5, max: 5 }); add(h);
    }
    if (id === "sun") {   // RED RIDER: blazing noon, the heat catches you
      skyPlane(sky("#ff7a2a", "#ffb04a", "#ffe08a", [512, 230, 300, "#fff0a0"])); scene.background = new THREE.Color("#ffb04a");
      W.W.lampSk.intensity = 0; W.W.lampHut.intensity = 0; W.L.sun.color.set("#ffc070"); W.L.sun.intensity = 1.5; W.L.sky.intensity = 0.9; gl.toneMappingExposure = 1.3;
      W.W.fogs.forEach((f) => ((f.material as THREE.MeshBasicMaterial).color.set("#ffd090")));
      for (let i = 0; i < 5; i++) add(flame(-2.2 + i * 1.1, 1.4 + (i % 2) * 0.6, 0.9 + rnd(i) * 0.6, "#ff5a1a", "#ffd23a", i * 7));
      put(HERO, -0.6, 2.4, up, { ...HERO.face, eyes: "O", mouth: "o" }, { tilt: 0.15, lean: -0.12 }, -0.3);
      put(RED, 1.0, 0.3, out, RED.face, { lift: 0.22, lean: 0.04 }); const h = buildHorse("#a9322a", "#ff7a1a", "#3a0c0c", "red"); h.position.set(0.9, 0, 0.3); h.rotation.y = -0.3; inkOutline(h, { width: 0.02, min: 2.5, max: 5 }); add(h);
    }
    if (id === "burn") {   // PAYOFF: you carry the skull home; the stepmother burns to ash
      scene.background = new THREE.Color("#07100c");
      room(scene, { wall: "#4a3a30", wall2: "#3e3028", floor: "#3a2c22", floor2: "#30241c", w: 8, d: 10, h: 3.6, ceil: "#1c1410" }).forEach((o) => ex.push(o));
      const hearth = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.8, 0.7), worldMat("#2a2624")); hearth.position.set(1.6, 0.9, -5.6); add(hearth);
      const sk = skull(); sk.scale.setScalar(1.0); sk.position.set(1.05, 2.0, 1.3); add(sk); const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.2, 6), worldMat("#4a3626")); stick.position.set(1.05, 1.3, 1.3); add(stick);
      gl.toneMappingExposure = 1.5; lamp("#9dff8a", 40, 0.9, 2.2, 2.4, 14); lamp("#6aff7a", 30, -1.2, 1.6, 0.8, 10); lamp("#b8ffb0", 25, 0, 3.0, 3.5, 14);
      for (let i = 0; i < 8; i++) add(flame(-1.2 + (rnd(i) - 0.5) * 1.0, -0.3 + (rnd(i + 5) - 0.5) * 0.6, 1.1 + rnd(i + 2) * 1.3, "#6aff5a", "#d8ff7a", i * 5));
      for (let i = 0; i < 40; i++) { const a = new THREE.Mesh(new THREE.SphereGeometry(0.03 + rnd(i) * 0.03, 5, 5), glow(i % 3 ? "#9aa0a0" : "#d8ffd0")); a.position.set(-1.2 + (rnd(i + 3) - 0.5) * 2.0, 0.5 + rnd(i + 8) * 2.6, -0.7 + (rnd(i + 11) - 0.5) * 1.2); add(a); }
      put(HERO, 0.55, 1.2, (c) => ({ R: local(c, 0, 0.55, 0.3, 1.2), L: local(c, 0, -0.45, -0.25, 0.35) }), { ...HERO.face, eyes: "arc", mouth: "smile" }, { tilt: -0.05 }, -0.1);
      put(STEPMOTHER, -1.2, -0.3, up, { ...STEPMOTHER.face, eyes: "O", mouth: "o" }, { lean: -0.12, tilt: 0.15 }, 0.2);
    }
    gs.forEach((g) => W.chars.add(g)); W.siteLight(W.chars); invalidate();
    return () => { gs.forEach((g) => { W.chars.remove(g); disposeCharacter(g); }); ex.forEach((o) => o.parent?.remove(o)); };
  });
  return null;
};
export const BabaSet: React.FC<{ id: SetId }> = ({ id }) => {
  const { width, height } = useVideoConfig();
  return (<AbsoluteFill style={{ backgroundColor: "#0b1430" }}>
    <ThreeCanvas width={width} height={height} shadows gl={{ antialias: true, stencil: false }} camera={{ fov: 44, near: 0.05, far: 200 }}><Inner id={id} /></ThreeCanvas>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 62% at 50% 52%, rgba(0,0,0,0) 42%, rgba(4,8,20,0.6) 100%)", pointerEvents: "none" }} />
  </AbsoluteFill>);
};
