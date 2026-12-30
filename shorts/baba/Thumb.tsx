// Baba Yaga Short · THUMBNAIL 1280x720: three riders, the black one biggest, you in the corner, big caption.
import React, { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { buildCharacter, disposeCharacter, type Env } from "../../kit/character/build";
import { mountWorld, S0, buildHorse } from "./world";
import { stand } from "./pose";
import { local, type V3 } from "../../kit/character/skeleton";
import { HERO, WHITE, RED, BLACK, type CastMember } from "./cast";
import { inkOutline } from "../../kit/ink";
import { loadFont } from "@remotion/google-fonts/Anton";
const { fontFamily: ANTON } = loadFont();

const Inner: React.FC = () => {
  const { camera, scene, gl, advance, invalidate } = useThree(), cam = camera as THREE.PerspectiveCamera;
  const W = useMemo(() => mountWorld(scene, gl), [scene, gl]);
  const [handle] = useState(() => delayRender("thumb"));
  useEffect(() => { advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); continueRender(handle); }); }); }, [handle, advance]);
  cam.position.set(0.2, 1.7, 6.6); cam.up.set(0, 1, 0); cam.lookAt(new THREE.Vector3(0.2, 1.95, 0)); cam.fov = 40; cam.near = 0.05; cam.far = 200; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  W.update(20, cam, S0);
  const envFor = (g: THREE.Object3D): Env => { const cd = g.worldToLocal(cam.position.clone()), kd = W.L.sunDir.clone(); return { cam: [cd.x, cd.y, cd.z], light: [kd.x, kd.y, kd.z], shadow: "#0c1a30", shadowStrength: 0.5, shadowLength: 1.0 }; };
  useLayoutEffect(() => {
    const gs: THREE.Group[] = [], ex: THREE.Object3D[] = [];
    const out = (c: V3) => ({ R: local(c, 0, 0.5, 0.2, 0.6), L: local(c, 0, -0.5, 0.2, 0.6) });
    const pockets = (c: V3) => ({ R: local(c, 0, 0.45, -0.25, 0.35), L: local(c, 0, -0.45, -0.25, 0.35) });
    const rider = (cm: CastMember, x: number, z: number, col: string, mane: string, glow: string, kd: "white" | "red" | "black", ry: number, scale = 1) => {
      gs.push(buildCharacter(stand(20, cm.face, x, z, 0, out, { lift: 0.22, lean: 0.04 }), cm.style, envFor(W.chars)));
      const h = buildHorse(col, mane, glow, kd); h.position.set(x - 0.1, 0, z); h.rotation.y = ry; inkOutline(h, { width: 0.02, min: 2.5, max: 5 }); scene.add(h); ex.push(h); };
    rider(WHITE, -2.0, -1.8, "#f2f1ee", "#e3b84a", "#7a7a70", "white", 0.2);
    rider(RED, -0.3, -1.4, "#a9322a", "#ff7a1a", "#3a0c0c", "red", 0.15);
    rider(BLACK, 1.5, 0.7, "#16171f", "#3a2a6a", "#1a2040", "black", -0.1);
    gs.push(buildCharacter(stand(20, { ...HERO.face, eyes: "O", mouth: "o" }, -1.75, 2.6, 0.0, pockets, { tilt: -0.05 }), HERO.style, envFor(W.chars)));
    const l = new THREE.PointLight("#7a6aff", 14, 8, 1.4); l.position.set(1.8, 2.8, 2.4); scene.add(l); ex.push(l);
    gs.forEach((g) => W.chars.add(g)); W.siteLight(W.chars); invalidate();
    return () => { gs.forEach((g) => { W.chars.remove(g); disposeCharacter(g); }); ex.forEach((o) => o.parent?.remove(o)); };
  });
  return null;
};
export const BabaThumb: React.FC = () => {
  const { width, height } = useVideoConfig();
  const txt = { fontFamily: `${ANTON}, Impact, sans-serif`, color: "#ffd83a", WebkitTextStroke: "14px #0a0a14", paintOrder: "stroke fill" as const, position: "absolute" as const, lineHeight: 1 };
  return (<AbsoluteFill style={{ backgroundColor: "#0b1f22" }}>
    <ThreeCanvas width={width} height={height} shadows gl={{ antialias: true, stencil: false }} camera={{ fov: 40, near: 0.05, far: 200 }}><Inner /></ThreeCanvas>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 75% at 50% 55%, rgba(0,0,0,0) 50%, rgba(4,10,14,0.65) 100%)", pointerEvents: "none" }} />
    <div style={{ ...txt, left: 40, top: 8, fontSize: 168, whiteSpace: "nowrap" }}>WRONG RIDER</div>
  </AbsoluteFill>);
};
