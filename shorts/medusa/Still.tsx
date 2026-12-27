// Medusa Short · set stills: the cave, its cast, one camera. Order: camera -> light with that camera -> characters.
import React, { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { buildCharacter, disposeCharacter, type Env } from "../../kit/character/build";
import { addSnakes } from "./heads";
import { mountWorld, S0 } from "./world";
import { stand } from "./pose";
import { local, type V3 } from "../../kit/character/skeleton";
import { HERO, MEDUSA, SISTER, STATUE } from "./cast";
import type { Shot } from "./layout";

const Inner: React.FC<{ shot: Shot; f: number }> = ({ shot, f }) => {
  const { camera, scene, gl, advance, invalidate } = useThree(), cam = camera as THREE.PerspectiveCamera;
  const W = useMemo(() => mountWorld(scene, gl), [scene, gl]);
  const [handle] = useState(() => delayRender("medusa"));
  useEffect(() => { advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); continueRender(handle); }); }, [handle, advance]);
  cam.position.set(...shot.pos); cam.up.set(0, 1, 0); cam.lookAt(new THREE.Vector3(...shot.target)); cam.fov = shot.fov; cam.near = 0.05; cam.far = 200; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  W.update(f, cam, { ...S0 });
  const camD = W.chars.worldToLocal(cam.position.clone()), keyD = W.L.sunDir.clone();
  const env: Env = { cam: [camD.x, camD.y, camD.z], light: [keyD.x, keyD.y, keyD.z], shadow: "#3a2440", shadowStrength: 0.5, shadowLength: 1.0 };
  useLayoutEffect(() => {
    const rest = (c: V3) => ({ R: local(c, 0, 0.62, -0.1, 0.1), L: local(c, 0, -0.62, -0.1, 0.1) });
    const hero = stand(f, HERO.face, 0.35, 0.9, 0, (c: V3) => ({ R: local(c, 0, 0.7, 0.55, 0.45), L: local(c, 0, -0.62, -0.1, 0.1) }), { tilt: -0.05 });
    const sleeper = (x: number, z: number, lean: number) => stand(f, MEDUSA.face, x, z, 0, rest, { lean, tilt: 0.35, lift: 0.34 });
    const med = sleeper(0.0, -3.0, 0.12), sa = sleeper(-1.25, -3.2, 0.1), sb = sleeper(1.25, -3.2, 0.14);
    const statue = (x: number, z: number, t: number) => stand(f, STATUE.face, x, z, t, (c: V3) => ({ R: local(c, t, 0.25, 1.75, 0.5), L: local(c, t, -0.25, 1.75, 0.5) }), { lean: -0.1 });
    const st1 = statue(-1.05, -0.8, 0.3), st2 = statue(1.35, -1.6, -0.3);
    const gs = [buildCharacter(hero, HERO.style, env), buildCharacter(med, MEDUSA.style, env), buildCharacter(sa, SISTER.style, env), buildCharacter(sb, SISTER.style, env), buildCharacter(st1, STATUE.style, env), buildCharacter(st2, STATUE.style, env)];
    addSnakes(gs[1], 9, 3, 1, f); addSnakes(gs[2], 6, 11, 0.9, f + 7); addSnakes(gs[3], 6, 21, 0.9, f + 13);
    gs.forEach((g) => W.chars.add(g)); W.siteLight(W.chars); invalidate();
    return () => gs.forEach((g) => { W.chars.remove(g); disposeCharacter(g); });
  });
  return null;
};
export const MedusaStill: React.FC<{ shot: Shot; f?: number }> = ({ shot, f = 20 }) => {
  const { width, height } = useVideoConfig();
  return (<AbsoluteFill style={{ backgroundColor: "#2c2548" }}>
    <ThreeCanvas width={width} height={height} shadows gl={{ antialias: true, stencil: false }} camera={{ fov: 44, near: 0.05, far: 200 }}><Inner shot={shot} f={f} /></ThreeCanvas>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 70% at 50% 48%, rgba(0,0,0,0) 62%, rgba(20,10,40,0.35) 100%)", pointerEvents: "none" }} />
  </AbsoluteFill>);
};
