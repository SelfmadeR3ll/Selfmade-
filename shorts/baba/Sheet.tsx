// Baba Yaga Short · CHARACTER SHEETS (clean backdrop, same light and same character kit as the film).
import React, { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { buildCharacter, disposeCharacter, type Env } from "../../kit/character/build";
import { mountWorld, S0, buildHorse } from "./world";
import { stand } from "./pose";
import { local, type V3 } from "../../kit/character/skeleton";
import { HERO, STEPMOTHER, BABA, WHITE, RED, BLACK, type CastMember } from "./cast";
import { inkOutline } from "../../kit/ink";
import { worldMat } from "../../kit/light";

let CAM = { pos: [0, 1.5, 8.2] as [number, number, number], target: [0, 1.15, 0] as [number, number, number], fov: 34 };
const setCam = (m: string) => { CAM = m === "riders" ? { pos: [0, 1.6, 11.2], target: [0, 1.2, 0], fov: 34 } : { pos: [0, 1.5, 8.2], target: [0, 1.15, 0], fov: 34 }; };
const proj = (p: [number, number, number], w: number, h: number) => { const c = new THREE.PerspectiveCamera(CAM.fov, w / h, 0.05, 200); c.position.set(...CAM.pos); c.lookAt(new THREE.Vector3(...CAM.target)); c.updateMatrixWorld(); const v = new THREE.Vector3(...p).project(c); return { x: ((v.x + 1) / 2) * w, y: ((1 - v.y) / 2) * h }; };
export const doll = () => { const g = new THREE.Group(), skin = worldMat("#f7dcc4"), body = worldMat("#d6453a"), sc = worldMat("#2f5fa8");
  const b = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.46, 16), body); b.position.y = 0.23; const hd = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 12), skin); hd.position.y = 0.55;
  const hr = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), worldMat("#f0c050")); hr.position.set(0, 0.55, -0.02); g.add(hr);
  const kc = new THREE.Mesh(new THREE.SphereGeometry(0.165, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), sc); kc.position.y = 0.57;
  for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 6), new THREE.MeshBasicMaterial({ color: "#2a1a12" })); e.position.set(s * 0.05, 0.54, 0.14); g.add(e); }
  const ap = new THREE.Mesh(new THREE.CircleGeometry(0.1, 16), worldMat("#f4efe4")); ap.position.set(0, 0.22, 0.17); ap.rotation.x = -0.25; g.add(b, hd, kc, ap); inkOutline(g, { width: 0.02, min: 2.5, max: 5 }); return g; };
export const mortar = () => { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.3, 0.55, 14), worldMat("#6b6f7a")); m.position.y = 0.28; const p = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 1.7, 8), worldMat("#6b4a2a")); p.position.set(0.3, 0.95, 0); p.rotation.z = 0.35;
  const br = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.5, 6), worldMat("#6b4a2a")); br.position.set(-0.7, 0.8, 0.1); br.rotation.z = -0.2; const bs = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.5, 10), worldMat("#b8963a")); bs.position.set(-0.83, 0.16, 0.1); bs.rotation.z = Math.PI - 0.2;
  g.add(m, p, br, bs); inkOutline(g, { width: 0.02, min: 2.5, max: 5 }); return g; };

const Inner: React.FC<{ mode: "people" | "riders" }> = ({ mode }) => {
  setCam(mode);
  const { camera, scene, gl, advance, invalidate } = useThree(), cam = camera as THREE.PerspectiveCamera;
  const W = useMemo(() => mountWorld(scene, gl), [scene, gl]);
  const [handle] = useState(() => delayRender("sheet"));
  useEffect(() => { advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); continueRender(handle); }); }, [handle, advance]);
  cam.position.set(...CAM.pos); cam.up.set(0, 1, 0); cam.lookAt(new THREE.Vector3(...CAM.target)); cam.fov = CAM.fov; cam.near = 0.05; cam.far = 200; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  W.update(20, cam, S0);
  const envFor = (g: THREE.Object3D): Env => { const cd = g.worldToLocal(cam.position.clone()), kd = W.L.sunDir.clone(); return { cam: [cd.x, cd.y, cd.z], light: [kd.x, kd.y, kd.z], shadow: "#0c1a30", shadowStrength: 0.5, shadowLength: 1.0 }; };
  useLayoutEffect(() => {
    W.W.g.visible = false; scene.background = new THREE.Color("#1c3a40");
    const gs: THREE.Group[] = [], extra: THREE.Object3D[] = [];
    const bd = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), new THREE.MeshBasicMaterial({ color: "#2f6064" })); bd.position.set(0, 6, -6); scene.add(bd); extra.push(bd);
    const fl = new THREE.Mesh(new THREE.CircleGeometry(14, 48), new THREE.MeshStandardMaterial({ color: "#4a7a55", roughness: 1 })); fl.rotation.x = -Math.PI / 2; scene.add(fl); extra.push(fl);
    const pockets = (c: V3) => ({ R: local(c, 0, 0.45, -0.25, 0.35), L: local(c, 0, -0.45, -0.25, 0.35) });
    const hips = (c: V3) => ({ R: local(c, 0, 0.72, -0.05, 0.12), L: local(c, 0, -0.72, -0.05, 0.12) });
    const arms = (c: V3) => ({ R: local(c, 0, 0.5, 0.2, 0.6), L: local(c, 0, -0.5, 0.2, 0.6) });
    const put = (cm: CastMember, x: number, z: number, o: { lift?: number; lean?: number; tilt?: number; bendX?: number } = {}, a = pockets, face = cm.face) => { gs.push(buildCharacter(stand(20, face, x, z, 0, a, o), cm.style, envFor(W.chars))); };
    if (mode === "people") {
      put(HERO, -3.5, 0, { tilt: -0.05 }, pockets, { ...HERO.face, mouth: "smile" });
      const d = doll(); d.position.set(-2.2, 0, 0.5); d.scale.setScalar(1.5); d.rotation.y = -0.3; scene.add(d); extra.push(d);
      put(STEPMOTHER, -0.4, 0, { lean: -0.03, tilt: 0.05 }, hips);
      put(BABA, 1.7, 0, { lean: 0.3, tilt: 0.16, bendX: 0.15 }, hips);
      const m = mortar(); m.position.set(3.6, 0, 0.3); scene.add(m); extra.push(m);
    } else {
      const defs: [number, CastMember, string, string, string, "white" | "red" | "black"][] = [[-3.3, WHITE, "#f2f1ee", "#e3b84a", "#7a7a70", "white"], [0, RED, "#a9322a", "#ff7a1a", "#3a0c0c", "red"], [3.3, BLACK, "#16171f", "#3a2a6a", "#1a2040", "black"]];
      for (const [x, cm, col, mn, gl, kd] of defs) { put(cm, x, 0, { lift: 0.22, lean: 0.04 }, arms); const h = buildHorse(col, mn, gl, kd); h.position.set(x - 0.1, 0, 0); h.rotation.y = 0.45; inkOutline(h, { width: 0.02, min: 2.5, max: 5 }); scene.add(h); extra.push(h); }
    }
    gs.forEach((g) => W.chars.add(g)); W.siteLight(W.chars); invalidate();
    return () => { gs.forEach((g) => { W.chars.remove(g); disposeCharacter(g); }); extra.forEach((o) => o.parent?.remove(o)); };
  });
  return null;
};
const NAME = { fontFamily: "Impact, 'Arial Black', sans-serif", color: "#ffd24a", WebkitTextStroke: "6px #0a0a14", paintOrder: "stroke fill" as const, textAlign: "center" as const, position: "absolute" as const, width: 460 };
const SUB = { fontFamily: "Arial, sans-serif", fontWeight: 700, color: "#fff", textAlign: "center" as const, position: "absolute" as const, width: 560, textShadow: "0 2px 6px #000" };
export const BabaSheet: React.FC<{ mode: "people" | "riders" }> = ({ mode }) => {
  setCam(mode);
  const { width, height } = useVideoConfig();
  const L: [number, string, string][] = mode === "people"
    ? [[-3.5, "YOU", "village girl, folk headdress"], [-2.2, "DOLL", "mother's gift"], [-0.4, "STEPMOTHER", "plum dress, cold eyes"], [1.7, "BABA YAGA", "hooked nose, iron teeth"], [3.6, "MORTAR", "her flying ride"]]
    : [[-3.3, "WHITE RIDER", "BRIGHT DAWN: halo, calm"], [0, "RED RIDER", "ROUND SUN: ray crown, fierce"], [3.3, "BLACK RIDER", "DARK NIGHT: deep hood, glare"]];
  return (<AbsoluteFill style={{ backgroundColor: "#1c3a40" }}>
    <ThreeCanvas width={width} height={height} shadows gl={{ antialias: true, stencil: false }} camera={{ fov: 36, near: 0.05, far: 200 }}><Inner mode={mode} /></ThreeCanvas>
    {L.map(([x, n, s]) => { const p = proj([x, 0, 0], width, height); return <React.Fragment key={n}><div style={{ ...NAME, left: p.x - 230, top: p.y + 30, fontSize: 56 }}>{n}</div><div style={{ ...SUB, left: p.x - 230, top: p.y + 105, fontSize: 24 }}>{s}</div></React.Fragment>; })}
  </AbsoluteFill>);
};
