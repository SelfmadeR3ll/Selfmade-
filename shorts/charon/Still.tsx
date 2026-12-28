// Charon Short · set stills. Order: camera -> light with that camera -> characters.
import React, { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { buildCharacter, disposeCharacter, type Env } from "../../kit/character/build";
import { mountWorld, S0 } from "./world";
import { stand } from "./pose";
import { local, type V3 } from "../../kit/character/skeleton";
import { HERO, CHARON } from "./cast";
import { BOAT, type Shot } from "./layout";

const Inner: React.FC<{ shot: Shot; f: number }> = ({ shot, f }) => {
  const { camera, scene, gl, advance, invalidate } = useThree(), cam = camera as THREE.PerspectiveCamera;
  const W = useMemo(() => mountWorld(scene, gl), [scene, gl]);
  const [handle] = useState(() => delayRender("charon"));
  useEffect(() => { advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); continueRender(handle); }); }, [handle, advance]);
  cam.position.set(...shot.pos); cam.up.set(0, 1, 0); cam.lookAt(new THREE.Vector3(...shot.target)); cam.fov = shot.fov; cam.near = 0.05; cam.far = 200; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  W.update(f, cam, S0);
  const envFor = (g: THREE.Object3D): Env => { const cd = g.worldToLocal(cam.position.clone()), kd = W.L.sunDir.clone(); return { cam: [cd.x, cd.y, cd.z], light: [kd.x, kd.y, kd.z], shadow: "#0c1a30", shadowStrength: 0.5, shadowLength: 1.0 }; };
  useLayoutEffect(() => {
    const pockets = (c: V3) => ({ R: local(c, 0, 0.45, -0.25, 0.35), L: local(c, 0, -0.45, -0.25, 0.35) });
    const demand = (c: V3) => ({ R: local(c, 0, 0.55, 0.45, 1.0), L: local(c, 0, -0.62, -0.2, 0.1) });
    const me = stand(f, { ...HERO.face, eyes: "O", mouth: "o" }, -0.25, 0.35, 0.0, pockets, { tilt: -0.05 });
    const him = stand(f, CHARON.face, BOAT.x - 0.15, BOAT.z + 0.2, 0, demand, { lift: 0.55, lean: -0.05 });
    const gs: THREE.Group[] = [buildCharacter(me, HERO.style, envFor(W.chars)), buildCharacter(him, CHARON.style, envFor(W.chars))];
    gs.forEach((g) => W.chars.add(g)); W.siteLight(W.chars); invalidate();
    return () => gs.forEach((g) => { W.chars.remove(g); disposeCharacter(g); });
  });
  return null;
};
export const CharonStill: React.FC<{ shot: Shot; f?: number }> = ({ shot, f = 20 }) => {
  const { width, height } = useVideoConfig();
  return (<AbsoluteFill style={{ backgroundColor: "#0b1430" }}>
    <ThreeCanvas width={width} height={height} shadows gl={{ antialias: true, stencil: false }} camera={{ fov: 44, near: 0.05, far: 200 }}><Inner shot={shot} f={f} /></ThreeCanvas>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 62% at 50% 52%, rgba(0,0,0,0) 42%, rgba(4,8,20,0.72) 100%)", pointerEvents: "none" }} />
  </AbsoluteFill>);
};
