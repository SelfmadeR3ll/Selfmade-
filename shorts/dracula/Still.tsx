// Dracula Short · set stills: one place, its cast, one camera. Order: camera -> light with that camera -> characters.
import React, { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { buildCharacter, disposeCharacter, type Env } from "../../kit/character/build";
import { mountWorld } from "./world";
import { stillCast } from "./pose";
import type { Place, Shot } from "./layout";

const Inner: React.FC<{ place: Place; shot: Shot; f: number }> = ({ place, shot, f }) => {
  const { camera, scene, gl, advance, invalidate } = useThree(), cam = camera as THREE.PerspectiveCamera;
  const W = useMemo(() => mountWorld(scene, gl), [scene, gl]);
  const [handle] = useState(() => delayRender("dracula"));
  useEffect(() => { advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); continueRender(handle); }); }, [handle, advance]);
  W.setPlace(place);
  cam.position.set(...shot.pos); cam.up.set(0, 1, 0); cam.lookAt(new THREE.Vector3(...shot.target)); cam.fov = shot.fov; cam.near = 0.05; cam.far = 200; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  W.update(f, cam);
  const camD = W.chars.worldToLocal(cam.position.clone()), keyD = W.L.sunDir.clone();
  const env: Env = { cam: [camD.x, camD.y, camD.z], light: [keyD.x, keyD.y, keyD.z], shadow: "#0a1026", shadowStrength: 0.5, shadowLength: 1.0 };
  useLayoutEffect(() => {
    const gs = stillCast(place, f).map((c) => buildCharacter(c.pose, c.style, env)); gs.forEach((g) => W.chars.add(g)); W.siteLight(W.chars, place); invalidate();
    return () => gs.forEach((g) => { W.chars.remove(g); disposeCharacter(g); });
  });
  return null;
};
export const DraculaStill: React.FC<{ place: Place; shot: Shot; f?: number }> = ({ place, shot, f = 20 }) => {
  const { width, height } = useVideoConfig();
  return (<AbsoluteFill style={{ backgroundColor: "#1d2d66" }}>
    <ThreeCanvas width={width} height={height} shadows gl={{ antialias: true, stencil: false }} camera={{ fov: 44, near: 0.05, far: 200 }}><Inner place={place} shot={shot} f={f} /></ThreeCanvas>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 70% at 50% 48%, rgba(0,0,0,0) 62%, rgba(5,8,30,0.35) 100%)", pointerEvents: "none" }} />
  </AbsoluteFill>);
};
