// Anubis Short · set stills: the hall, its cast, one camera. Order: camera -> light with that camera -> characters.
import React, { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { buildCharacter, disposeCharacter, type Env } from "../../kit/character/build";
import { INK } from "../../kit/ink";
import { mountWorld } from "./world";
import { stand, relaxed, dl } from "./pose";
import { local, type V3 } from "../../kit/character/skeleton";
import { YOU, JACKAL } from "./cast";
import type { Shot } from "./layout";

/** the jackal's two tall ears, added on top of the built head (the head position comes from the solved skeleton) */
const addEars = (g: THREE.Group, gold: string) => {
  const head = (g.userData.joints?.head ?? null) as THREE.Vector3 | null; if (!head) return;
  for (const s of [-1, 1]) {
    const ear = new THREE.Group(), cone = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.78, 4), new THREE.MeshBasicMaterial({ color: "#2b2833" })), inner = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.54, 4), new THREE.MeshBasicMaterial({ color: gold }));
    const shell = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.78, 4), new THREE.MeshBasicMaterial({ color: INK.color, side: THREE.BackSide })); shell.scale.set(1.28, 1.1, 1.28);
    inner.position.set(0, -0.06, 0.1); inner.scale.set(1, 1, 0.5); ear.add(shell, cone, inner);
    ear.position.set(head.x + s * 0.27, head.y + 0.62, head.z - 0.05); ear.rotation.z = -s * 0.12; ear.rotation.y = Math.PI / 4; g.add(ear);
  }
};
const Inner: React.FC<{ shot: Shot; f: number }> = ({ shot, f }) => {
  const { camera, scene, gl, advance, invalidate } = useThree(), cam = camera as THREE.PerspectiveCamera;
  const W = useMemo(() => mountWorld(scene, gl), [scene, gl]);
  const [handle] = useState(() => delayRender("anubis"));
  useEffect(() => { advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); continueRender(handle); }); }, [handle, advance]);
  cam.position.set(...shot.pos); cam.up.set(0, 1, 0); cam.lookAt(new THREE.Vector3(...shot.target)); cam.fov = shot.fov; cam.near = 0.05; cam.far = 200; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  W.update(f, cam, { tilt: 0.1 });
  const camD = W.chars.worldToLocal(cam.position.clone()), keyD = W.L.sunDir.clone();
  const env: Env = { cam: [camD.x, camD.y, camD.z], light: [keyD.x, keyD.y, keyD.z], shadow: "#3a2410", shadowStrength: 0.5, shadowLength: 1.0 };
  useLayoutEffect(() => {
    const you = stand(f, { ...YOU.face, eyes: "O", mouth: "o", mouthScale: 1.0, brows: { ang: 0.35, height: 0.1 } }, 1.12, -1.75, 0, (c: V3) => ({ R: local(c, 0, 0.3, 0.2, 0.55), L: local(c, 0, -0.62, -0.1, 0.1) }), { tilt: -0.05 });
    const god = stand(f, { ...JACKAL.face }, -0.85, -1.9, 0.1, (c: V3) => ({ R: local(c, 0.12, 0.9, 0.9, 0.2), L: local(c, 0, -0.62, -0.1, 0.1) }), {});
    const gs = [buildCharacter(you, YOU.style, env), buildCharacter(god, JACKAL.style, env)]; addEars(gs[1], "#e3b13c");
    gs.forEach((g) => W.chars.add(g)); W.siteLight(W.chars); invalidate(); void relaxed; void dl;
    return () => gs.forEach((g) => { W.chars.remove(g); disposeCharacter(g); });
  });
  return null;
};
export const AnubisStill: React.FC<{ shot: Shot; f?: number }> = ({ shot, f = 20 }) => {
  const { width, height } = useVideoConfig();
  return (<AbsoluteFill style={{ backgroundColor: "#233a78" }}>
    <ThreeCanvas width={width} height={height} shadows gl={{ antialias: true, stencil: false }} camera={{ fov: 44, near: 0.05, far: 200 }}><Inner shot={shot} f={f} /></ThreeCanvas>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 70% at 50% 48%, rgba(0,0,0,0) 62%, rgba(20,10,40,0.35) 100%)", pointerEvents: "none" }} />
  </AbsoluteFill>);
};
