// Charon Short · set stills. Order: camera -> light with that camera -> characters.
import React, { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { buildCharacter, disposeCharacter, type Env } from "../../kit/character/build";
import { mountWorld, S0, buildHorse } from "./world";
import { stand } from "./pose";
import { local, type V3 } from "../../kit/character/skeleton";
import { HERO, BABA, WHITE, RED, BLACK } from "./cast";
import { inkOutline } from "../../kit/ink";
import { worldMat } from "../../kit/light";
import { HUT, FENCE, type Shot } from "./layout";

const Inner: React.FC<{ shot: Shot; f: number; riders?: boolean }> = ({ shot, f, riders }) => {
  const { camera, scene, gl, advance, invalidate } = useThree(), cam = camera as THREE.PerspectiveCamera;
  const W = useMemo(() => mountWorld(scene, gl), [scene, gl]);
  const [handle] = useState(() => delayRender("baba"));
  useEffect(() => { advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); continueRender(handle); }); }, [handle, advance]);
  cam.position.set(...shot.pos); cam.up.set(0, 1, 0); cam.lookAt(new THREE.Vector3(...shot.target)); cam.fov = shot.fov; cam.near = 0.05; cam.far = 200; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  W.update(f, cam, S0);
  const envFor = (g: THREE.Object3D): Env => { const cd = g.worldToLocal(cam.position.clone()), kd = W.L.sunDir.clone(); return { cam: [cd.x, cd.y, cd.z], light: [kd.x, kd.y, kd.z], shadow: "#0c1a30", shadowStrength: 0.5, shadowLength: 1.0 }; };
  useLayoutEffect(() => {
    const pockets = (c: V3) => ({ R: local(c, 0, 0.45, -0.25, 0.35), L: local(c, 0, -0.45, -0.25, 0.35) });
    const demand = (c: V3) => ({ R: local(c, 0, 0.55, 0.45, 1.0), L: local(c, 0, -0.62, -0.2, 0.1) });
    const gs: THREE.Group[] = [], extra: THREE.Object3D[] = [];
    if (!riders) {
      const me = stand(f, { ...HERO.face, eyes: "O", mouth: "o" }, -0.7, 1.2, 0.0, pockets, { tilt: -0.05 });
      const him = stand(f, BABA.face, 0.9, FENCE.z + 0.9, 0, demand, { lean: 0.3, tilt: 0.16, bendX: 0.15 });
      gs.push(buildCharacter(me, HERO.style, envFor(W.chars)), buildCharacter(him, BABA.style, envFor(W.chars)));
    } else {
      const arms = (c: V3) => ({ R: local(c, 0, 0.5, 0.2, 0.6), L: local(c, 0, -0.5, 0.2, 0.6) });
      const me = stand(f, { ...HERO.face, eyes: "O", mouth: "o" }, -0.2, 5.5, 0.0, pockets, { tilt: -0.05 });
      gs.push(buildCharacter(me, HERO.style, envFor(W.chars)));
      const defs: [number, typeof WHITE, string, string][] = [[-2.3, WHITE, "#e8eaf0", "#9aa0b4"], [0.0, RED, "#b3302b", "#4a1010"], [2.3, BLACK, "#1b1c24", "#0a0a14"]];
      for (const [x, cm, col, mane] of defs) { gs.push(buildCharacter(stand(f, cm.face, x, -0.9, 0, arms, { lift: 0.22, lean: 0.04 }), cm.style, envFor(W.chars))); const h = buildHorse(col, mane, col === "#1b1c24" ? "#2a2e52" : "#000000"); h.position.set(x - 0.1, 0, -0.9); h.rotation.y = 0.15; inkOutline(h, { width: 0.02, min: 2.5, max: 5 }); W.W.g.add(h); extra.push(h); }
    }
    gs.forEach((g) => W.chars.add(g)); W.siteLight(W.chars); invalidate();
    return () => { gs.forEach((g) => { W.chars.remove(g); disposeCharacter(g); }); extra.forEach((o) => o.parent?.remove(o)); };
  });
  return null;
};
export const CharonStill: React.FC<{ shot: Shot; f?: number; riders?: boolean }> = ({ shot, f = 20, riders }) => {
  const { width, height } = useVideoConfig();
  return (<AbsoluteFill style={{ backgroundColor: "#0b1430" }}>
    <ThreeCanvas width={width} height={height} shadows gl={{ antialias: true, stencil: false }} camera={{ fov: 44, near: 0.05, far: 200 }}><Inner shot={shot} f={f} riders={riders} /></ThreeCanvas>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 62% at 50% 52%, rgba(0,0,0,0) 42%, rgba(4,8,20,0.72) 100%)", pointerEvents: "none" }} />
  </AbsoluteFill>);
};
