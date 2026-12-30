// La Llorona Short · CHARACTER SHEETS (clean backdrop, same light and same character kit as the film).
import React, { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { buildCharacter, disposeCharacter, type Env } from "../../kit/character/build";
import { mountWorld, S0, shoes, orbs, aura } from "./world";
import { loadFont } from "@remotion/google-fonts/Anton";
const { fontFamily: ANTON } = loadFont();
import { stand } from "./pose";
import { local, type V3 } from "../../kit/character/skeleton";
import { HERO, LLORONA, BRIDE, HUSBAND, OTHER, type CastMember } from "./cast";
import { inkOutline } from "../../kit/ink";
const CAM = { pos: [0, 1.5, 8.2] as [number, number, number], target: [0, 1.15, 0] as [number, number, number], fov: 34 };
const proj = (p: [number, number, number], w: number, h: number) => { const c = new THREE.PerspectiveCamera(CAM.fov, w / h, 0.05, 200); c.position.set(...CAM.pos); c.lookAt(new THREE.Vector3(...CAM.target)); c.updateMatrixWorld(); const v = new THREE.Vector3(...p).project(c); return { x: ((v.x + 1) / 2) * w, y: ((1 - v.y) / 2) * h }; };
const Inner: React.FC<{ mode: "main" | "support" }> = ({ mode }) => {
  const { camera, scene, gl, advance, invalidate } = useThree(), cam = camera as THREE.PerspectiveCamera;
  const W = useMemo(() => mountWorld(scene, gl), [scene, gl]);
  const [handle] = useState(() => delayRender("sheet"));
  useEffect(() => { advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); continueRender(handle); }); }); }, [handle, advance]);
  cam.position.set(...CAM.pos); cam.up.set(0, 1, 0); cam.lookAt(new THREE.Vector3(...CAM.target)); cam.fov = CAM.fov; cam.near = 0.05; cam.far = 200; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  W.update(20, cam, S0);
  const envFor = (g: THREE.Object3D): Env => { const cd = g.worldToLocal(cam.position.clone()), kd = W.L.sunDir.clone(); return { cam: [cd.x, cd.y, cd.z], light: [kd.x, kd.y, kd.z], shadow: "#0c1a30", shadowStrength: 0.5, shadowLength: 1.0 }; };
  useLayoutEffect(() => {
    W.W.g.visible = false; scene.background = new THREE.Color("#1c2c44");
    const gs: THREE.Group[] = [], extra: THREE.Object3D[] = [];
    const bd = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), new THREE.MeshBasicMaterial({ color: "#2a3f5e" })); bd.position.set(0, 6, -6); scene.add(bd); extra.push(bd);
    const fl = new THREE.Mesh(new THREE.CircleGeometry(14, 48), new THREE.MeshStandardMaterial({ color: "#3d5a52", roughness: 1 })); fl.rotation.x = -Math.PI / 2; scene.add(fl); extra.push(fl);
    const pockets = (c: V3) => ({ R: local(c, 0, 0.45, -0.25, 0.35), L: local(c, 0, -0.45, -0.25, 0.35) });
    const out = (c: V3) => ({ R: local(c, 0, 0.5, 0.2, 0.6), L: local(c, 0, -0.5, 0.2, 0.6) });
    const put = (cm: CastMember, x: number, z: number, o: { lean?: number; tilt?: number } = {}, a = pockets, face = cm.face) => { gs.push(buildCharacter(stand(20, face, x, z, 0, a, o), cm.style, envFor(W.chars))); };
    if (mode === "main") { put(HERO, -3.2, 0, { tilt: -0.05 }); put(BRIDE, 0, 0, { tilt: 0.04 }, out); put(LLORONA, 3.2, 0, { tilt: 0.06 }, out); const a = aura(); a.position.set(3.2, 1.5, -0.5); scene.add(a); extra.push(a); }
    else { put(HUSBAND, -3.4, 0, { lean: -0.04 }); put(OTHER, -1.1, 0, { tilt: -0.04 }, out);
      const s = shoes(); s.position.set(1.4, 0, 0.5); s.scale.setScalar(3.4); inkOutline(s, { width: 0.02, min: 2.5, max: 5 }); scene.add(s); extra.push(s);
      const o = orbs(5, 2, 1.6, 0.6, -0.3); o.position.set(3.4, 0, 0); scene.add(o); extra.push(o); }
    gs.forEach((g) => W.chars.add(g)); W.siteLight(W.chars); invalidate();
    return () => { gs.forEach((g) => { W.chars.remove(g); disposeCharacter(g); }); extra.forEach((o) => o.parent?.remove(o)); };
  });
  return null;
};
const NAME = { fontFamily: `${ANTON}, Impact, sans-serif`, color: "#ffd24a", WebkitTextStroke: "6px #0a0a14", paintOrder: "stroke fill" as const, textAlign: "center" as const, position: "absolute" as const, width: 460 };
const SUB = { fontFamily: "Arial, sans-serif", fontWeight: 700, color: "#fff", textAlign: "center" as const, position: "absolute" as const, width: 560, textShadow: "0 2px 6px #000" };
export const LlSheet: React.FC<{ mode: "main" | "support" }> = ({ mode }) => {
  const { width, height } = useVideoConfig();
  const L: [number, string, string][] = mode === "main"
    ? [[-3.2, "YOU", "yellow rain jacket, hood up"], [0, "THE BRIDE", "before: white dress, red crown"], [3.2, "LA LLORONA", "pale, veil, long black hair, wail"]]
    : [[-3.4, "THE HUSBAND", "straw hat, smirk"], [-1.1, "THE OTHER WOMAN", "red dress, gold pin"], [1.4, "TWO SMALL SHOES", "left at the water"], [3.4, "LOST LIGHTS", "drift over the river"]];
  return (<AbsoluteFill style={{ backgroundColor: "#1c2c44" }}>
    <ThreeCanvas width={width} height={height} shadows gl={{ antialias: true, stencil: false }} camera={{ fov: 36, near: 0.05, far: 200 }}><Inner mode={mode} /></ThreeCanvas>
    {L.map(([x, n, s]) => { const p = proj([x, 0, 0], width, height); return <React.Fragment key={n}><div style={{ ...NAME, left: p.x - 230, top: p.y + 30, fontSize: 52 }}>{n}</div><div style={{ ...SUB, left: p.x - 230, top: p.y + 100, fontSize: 24 }}>{s}</div></React.Fragment>; })}
  </AbsoluteFill>);
};
