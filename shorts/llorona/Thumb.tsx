// La Llorona Short · THUMBNAIL 1280x720: she fills the frame, you are small in the corner, big caption.
import React, { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { buildCharacter, disposeCharacter, type Env } from "../../kit/character/build";
import { mountWorld, S0, aura, orbs } from "./world";
import { stand } from "./pose";
import { local, type V3 } from "../../kit/character/skeleton";
import { HERO, LLORONA } from "./cast";
import { loadFont } from "@remotion/google-fonts/Anton";
const { fontFamily: ANTON } = loadFont();

const Inner: React.FC = () => {
  const { camera, scene, gl, advance, invalidate } = useThree(), cam = camera as THREE.PerspectiveCamera;
  const W = useMemo(() => mountWorld(scene, gl), [scene, gl]);
  const [handle] = useState(() => delayRender("thumb"));
  useEffect(() => { advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); continueRender(handle); }); }); }, [handle, advance]);
  cam.position.set(0.2, 1.9, 6.0); cam.up.set(0, 1, 0); cam.lookAt(new THREE.Vector3(0.2, 2.35, 0)); cam.fov = 40; cam.near = 0.05; cam.far = 200; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  W.update(20, cam, S0);
  const envFor = (g: THREE.Object3D): Env => { const cd = g.worldToLocal(cam.position.clone()), kd = W.L.sunDir.clone(); return { cam: [cd.x, cd.y, cd.z], light: [kd.x, kd.y, kd.z], shadow: "#0c1a30", shadowStrength: 0.5, shadowLength: 1.0 }; };
  useLayoutEffect(() => {
    const gs: THREE.Group[] = [], ex: THREE.Object3D[] = [];
    const reach = (c: V3) => ({ R: local(c, 0, 0.6, 0.45, 1.1), L: local(c, 0, -0.6, 0.45, 1.1) });
    const pockets = (c: V3) => ({ R: local(c, 0, 0.45, -0.25, 0.35), L: local(c, 0, -0.45, -0.25, 0.35) });
    const a = aura(1.5, "", 1); a.position.set(0.8, 1.6, 1.4); scene.add(a); ex.push(a);
    const o = orbs(10, 4, 6, 3, -1); scene.add(o); ex.push(o);
    gs.push(buildCharacter(stand(20, { ...LLORONA.face, mouth: "o", mouthScale: 1.9, mouthOpen: 1 }, 0.8, 1.8, 0, reach, { lean: 0.03 }), LLORONA.style, envFor(W.chars)));
    gs.push(buildCharacter(stand(20, { ...HERO.face, eyes: "big", mouth: "o", mouthScale: 1.1 }, -2.0, -0.2, 0, pockets, { tilt: -0.05 }), HERO.style, envFor(W.chars)));
    const l = new THREE.PointLight("#9ec8ff", 14, 9, 1.4); l.position.set(0.6, 3.0, 4.0); scene.add(l); ex.push(l);
    gs.forEach((g) => W.chars.add(g)); W.siteLight(W.chars); invalidate();
    return () => { gs.forEach((g) => { W.chars.remove(g); disposeCharacter(g); }); ex.forEach((x) => x.parent?.remove(x)); };
  });
  return null;
};
export const LlThumb: React.FC = () => {
  const { width, height } = useVideoConfig();
  const txt = { fontFamily: `${ANTON}, Impact, sans-serif`, color: "#ffd83a", WebkitTextStroke: "14px #0a0a14", paintOrder: "stroke fill" as const, position: "absolute" as const, lineHeight: 1 };
  return (<AbsoluteFill style={{ backgroundColor: "#0b1a2e" }}>
    <ThreeCanvas width={width} height={height} shadows gl={{ antialias: true, stencil: false }} camera={{ fov: 40, near: 0.05, far: 200 }}><Inner /></ThreeCanvas>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 75% at 50% 55%, rgba(0,0,0,0) 50%, rgba(4,8,20,0.7) 100%)", pointerEvents: "none" }} />
    <div style={{ ...txt, left: 40, top: 8, fontSize: 168, whiteSpace: "nowrap" }}>SHE SEES YOU</div>
  </AbsoluteFill>);
};
