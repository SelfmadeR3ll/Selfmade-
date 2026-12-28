// Bloody Mary Short · set stills: the bathroom, its cast, one camera. Order: camera -> light with that camera -> characters.
import React, { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { buildCharacter, disposeCharacter, type Env } from "../../kit/character/build";
import { mountWorld, S0 } from "./world";
import { stand } from "./pose";
import { local, type V3 } from "../../kit/character/skeleton";
import { HERO, MARY } from "./cast";
import type { Shot } from "./layout";

const Inner: React.FC<{ shot: Shot; f: number }> = ({ shot, f }) => {
  const { camera, scene, gl, advance, invalidate } = useThree(), cam = camera as THREE.PerspectiveCamera;
  const W = useMemo(() => mountWorld(scene, gl), [scene, gl]);
  const [handle] = useState(() => delayRender("mary"));
  useEffect(() => { advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); continueRender(handle); }); }, [handle, advance]);
  cam.position.set(...shot.pos); cam.up.set(0, 1, 0); cam.lookAt(new THREE.Vector3(...shot.target)); cam.fov = shot.fov; cam.near = 0.05; cam.far = 200; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  const hero = { x: -0.55, z: -0.2 };
  W.update(f, cam, { ...S0, candleAt: [hero.x + 0.32, 0.98, hero.z + 0.2], fog: 0.16 });
  const envFor = (g: THREE.Object3D): Env => { const cd = g.worldToLocal(cam.position.clone()), kd = W.L.sunDir.clone(); return { cam: [cd.x, cd.y, cd.z], light: [kd.x, kd.y, kd.z], shadow: "#141a3a", shadowStrength: 0.5, shadowLength: 1.0 }; };
  useLayoutEffect(() => {
    const rest = (c: V3) => ({ R: local(c, 0, 0.62, -0.1, 0.1), L: local(c, 0, -0.62, -0.1, 0.1) });
    const me = stand(f, HERO.face, hero.x, hero.z, 0, (c: V3) => ({ R: local(c, 0, 0.62, -0.1, 0.1), L: local(c, 0, -0.65, 0.6, 0.5) }), { tilt: -0.05 });
    const meR = stand(f, HERO.face, 0, 0, 0, rest, { tilt: -0.05 }), mary = stand(f, MARY.face, 0, 0, 0, rest, {});
    const gs: THREE.Group[] = [], gr: THREE.Group[] = [];
    gs.push(buildCharacter(me, HERO.style, envFor(W.chars))); gs.forEach((g) => W.chars.add(g));
    const a = buildCharacter(meR, HERO.style, envFor(W.refl)); a.position.set(hero.x * 0.8 / 0.42, 0, 0); const b = buildCharacter(mary, MARY.style, envFor(W.refl)); b.position.set(hero.x * 0.8 / 0.42 + 1.1, 0, -1.6); W.refl.add(b, a); gr.push(a, b);
    W.siteLight(W.chars); W.siteLight(W.refl, 0.7); invalidate();
    return () => { gs.forEach((g) => { W.chars.remove(g); disposeCharacter(g); }); gr.forEach((g) => { W.refl.remove(g); disposeCharacter(g); }); };
  });
  return null;
};
export const MaryStill: React.FC<{ shot: Shot; f?: number }> = ({ shot, f = 20 }) => {
  const { width, height } = useVideoConfig();
  return (<AbsoluteFill style={{ backgroundColor: "#141a30" }}>
    <ThreeCanvas width={width} height={height} shadows gl={{ antialias: true, stencil: false }} camera={{ fov: 44, near: 0.05, far: 200 }}><Inner shot={shot} f={f} /></ThreeCanvas>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 62% at 50% 52%, rgba(0,0,0,0) 40%, rgba(6,8,20,0.7) 100%)", pointerEvents: "none" }} />
  </AbsoluteFill>);
};
