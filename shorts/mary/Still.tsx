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
import { HERO, MARY, FRIEND_A, FRIEND_B } from "./cast";
import type { Shot } from "./layout";

export type Beat = "dare" | "mirror" | "appear" | "behind";
const Inner: React.FC<{ shot: Shot; f: number; beat: Beat }> = ({ shot, f, beat }) => {
  const { camera, scene, gl, advance, invalidate } = useThree(), cam = camera as THREE.PerspectiveCamera;
  const W = useMemo(() => mountWorld(scene, gl), [scene, gl]);
  const [handle] = useState(() => delayRender("mary"));
  useEffect(() => { advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); continueRender(handle); }); }, [handle, advance]);
  cam.position.set(...shot.pos); cam.up.set(0, 1, 0); cam.lookAt(new THREE.Vector3(...shot.target)); cam.fov = shot.fov; cam.near = 0.05; cam.far = 200; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  const B = { dare: { hx: -0.2, hz: 0.3, fog: 0.05, dread: 0 }, mirror: { hx: -0.55, hz: -0.2, fog: 0.16, dread: 0.4 }, appear: { hx: -0.35, hz: 0.5, fog: 0.34, dread: 1 }, behind: { hx: -0.1, hz: 0.5, fog: 0.4, dread: 1 } }[beat];
  const hero = { x: B.hx, z: B.hz };
  W.update(f, cam, { ...S0, candleAt: [hero.x + 0.32, 0.98, hero.z + 0.2], fog: B.fog, dread: B.dread });
  const envFor = (g: THREE.Object3D): Env => { const cd = g.worldToLocal(cam.position.clone()), kd = W.L.sunDir.clone(); return { cam: [cd.x, cd.y, cd.z], light: [kd.x, kd.y, kd.z], shadow: "#141a3a", shadowStrength: 0.5, shadowLength: 1.0 }; };
  useLayoutEffect(() => {
    const rest = (c: V3) => ({ R: local(c, 0, 0.62, -0.1, 0.1), L: local(c, 0, -0.62, -0.1, 0.1) });
    const hold = (c: V3) => ({ R: local(c, 0, 0.62, -0.1, 0.1), L: local(c, 0, -0.65, 0.6, 0.5) });
    const scared = { ...HERO.face, eyes: "O" as const, mouth: "o" as const };
    const mk = (face: typeof HERO.face, x: number, z: number, arms = rest, o: object = { tilt: -0.05 }) => stand(f, face, x, z, 0, arms, o as never);
    const gs: THREE.Group[] = [], gr: THREE.Group[] = [];
    const add = (p: ReturnType<typeof mk>, st: typeof HERO.style, grp: THREE.Group, list: THREE.Group[], x = 0, y = 0, z = 0) => { const g = buildCharacter(p, st, envFor(grp)); g.position.set(x, y, z); grp.add(g); list.push(g); };
    add(mk(scared, hero.x, hero.z, hold), HERO.style, W.chars, gs);
    if (beat === "dare") { add(mk(FRIEND_A.face, 1.1, -0.1), FRIEND_A.style, W.chars, gs); add(mk(FRIEND_B.face, 1.65, 0.15), FRIEND_B.style, W.chars, gs); }
    if (beat === "behind") add(mk(MARY.face, hero.x + 0.3, hero.z - 1.1), MARY.style, W.chars, gs);
    if (beat !== "dare") {
      const rx = hero.x * 0.8 / 0.42;
      add(mk(scared, 0, 0, rest), HERO.style, W.refl, gr, rx);
      if (beat !== "behind") add(mk(MARY.face, 0, 0, rest, {}), MARY.style, W.refl, gr, rx + (beat === "appear" ? 0.8 : 1.1), 0, beat === "appear" ? -0.4 : -1.6);
    }
    W.siteLight(W.chars); W.siteLight(W.refl, 0.7); invalidate();
    return () => { gs.forEach((g) => { W.chars.remove(g); disposeCharacter(g); }); gr.forEach((g) => { W.refl.remove(g); disposeCharacter(g); }); };
  });
  return null;
};
export const MaryStill: React.FC<{ shot: Shot; f?: number; beat?: Beat }> = ({ shot, f = 20, beat = "mirror" }) => {
  const { width, height } = useVideoConfig();
  return (<AbsoluteFill style={{ backgroundColor: "#141a30" }}>
    <ThreeCanvas width={width} height={height} shadows gl={{ antialias: true, stencil: false }} camera={{ fov: 44, near: 0.05, far: 200 }}><Inner shot={shot} f={f} beat={beat} /></ThreeCanvas>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 62% at 50% 52%, rgba(0,0,0,0) 40%, rgba(6,8,20,0.7) 100%)", pointerEvents: "none" }} />
  </AbsoluteFill>);
};
