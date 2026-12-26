// Pinhead Short · THE SHOT. Order inside every frame: camera → light with that camera → characters (a pure function of the frame).
import React, { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { buildCharacter, disposeCharacter, type Env } from "../../kit/character/build";
import { mountWorld } from "./world";
import { POSES } from "./pose";
import { cam as shotCam, WIDTH, HEIGHT } from "./layout";

const Inner: React.FC = () => {
  const F = useCurrentFrame();
  const { camera, scene, gl, advance, invalidate } = useThree(), cam = camera as THREE.PerspectiveCamera;
  const W = useMemo(() => mountWorld(scene, gl), [scene, gl]);
  const [handle] = useState(() => delayRender("room"));
  useEffect(() => { advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); continueRender(handle); }); }, [handle, advance]);
  const s = shotCam(F);
  cam.position.set(...s.pos); cam.up.set(0, 1, 0); cam.lookAt(new THREE.Vector3(...s.target)); cam.fov = s.fov; cam.near = 0.05; cam.far = 200; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  W.update(F, cam);
  const camD = W.chars.worldToLocal(cam.position.clone()), keyD = W.L.sunDir.clone();
  const env: Env = { cam: [camD.x, camD.y, camD.z], light: [keyD.x, keyD.y, keyD.z], shadow: "#0a1026", shadowStrength: 0.5, shadowLength: 1.0 };
  useLayoutEffect(() => {
    const gs = POSES.map((c) => buildCharacter(c.pose(F), c.style, env)); gs.forEach((g) => W.chars.add(g)); W.siteLight(W.chars); invalidate();
    return () => gs.forEach((g) => { W.chars.remove(g); disposeCharacter(g); });
  });
  return null;
};

export const PinheadShort: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#1d2d66" }}>
    <ThreeCanvas width={WIDTH} height={HEIGHT} shadows gl={{ antialias: true, stencil: false }} camera={{ fov: 44, near: 0.05, far: 200 }}><Inner /></ThreeCanvas>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 70% at 50% 48%, rgba(0,0,0,0) 62%, rgba(5,8,30,0.35) 100%)", pointerEvents: "none" }} />
  </AbsoluteFill>
);
