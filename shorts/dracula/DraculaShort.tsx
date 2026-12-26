// Dracula Short · THE SHOT. Order inside every frame: camera -> light with that camera -> characters (a pure function of the frame).
import React, { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { AbsoluteFill, Audio, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { buildCharacter, disposeCharacter, type Env } from "../../kit/character/build";
import { mountWorld } from "./world";
import { castAt, doorState } from "./pose";
import { camAt, placeAt, blockIndex, forceSeg, BLOCKS } from "./shots";
import { WORDS } from "./words";
import { TOTAL } from "./words";

export type MapItem = { F: number; seg?: number };
const Inner: React.FC<{ F: number; seg: number | null }> = ({ F, seg }) => {
  forceSeg(seg);
  const { camera, scene, gl, advance, invalidate } = useThree(), cam = camera as THREE.PerspectiveCamera;
  const W = useMemo(() => mountWorld(scene, gl), [scene, gl]);
  const [handle] = useState(() => delayRender("dracula"));
  useEffect(() => { advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); continueRender(handle); }); }, [handle, advance]);
  const bi = blockIndex(F), place = placeAt(F), s = camAt(F), Fa = seg != null ? Math.min(F, BLOCKS[bi].f1 + 5) : F;
  W.setPlace(place);
  cam.position.set(...s.pos); cam.up.set(0, 1, 0); cam.lookAt(new THREE.Vector3(...s.target)); cam.fov = s.fov; cam.near = 0.05; cam.far = 200; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  W.update(Fa, cam, doorState(Fa, bi));
  const camD = W.chars.worldToLocal(cam.position.clone()), keyD = W.L.sunDir.clone();
  const env: Env = { cam: [camD.x, camD.y, camD.z], light: [keyD.x, keyD.y, keyD.z], shadow: "#0a1026", shadowStrength: 0.5, shadowLength: 1.0 };
  useLayoutEffect(() => {
    const gs = castAt(Fa, place, bi).map((c) => buildCharacter(c.pose, c.style, env)); gs.forEach((g) => W.chars.add(g)); W.siteLight(W.chars, place, doorState(Fa, bi).lamp); invalidate();
    return () => gs.forEach((g) => { W.chars.remove(g); disposeCharacter(g); });
  });
  return null;
};
const FONT = "Impact, 'Arial Black', sans-serif";
const Captions: React.FC<{ F: number }> = ({ F }) => {
  const i = WORDS.findIndex((w) => F >= w.f0 && F < w.f1), w = i >= 0 ? WORDS[i] : null; if (!w) return null;
  return <div style={{ position: "absolute", left: 40, right: 40, bottom: 330, textAlign: "center", fontFamily: FONT, fontSize: 118, lineHeight: 1, color: "#fff", textTransform: "uppercase", WebkitTextStroke: "10px #0a0a14", paintOrder: "stroke fill", letterSpacing: 2 }}>{w.t.replace(/[.,!?":]/g, "")}</div>;
};
/** the question (sentences 6-7) and the closing ask (last 1.5 s): the engagement overlays */
const Overlays: React.FC<{ F: number }> = ({ F }) => {
  const q = F >= 635 && F < 800, end = F >= TOTAL - 45, st = { position: "absolute" as const, left: 40, right: 40, textAlign: "center" as const, fontFamily: FONT, lineHeight: 1.08, WebkitTextStroke: "7px #0a0a14", paintOrder: "stroke fill" as const };
  if (q) return <><div style={{ ...st, top: 200, fontSize: 84, color: "#ffd24a", whiteSpace: "nowrap" }}>WOULD YOU OPEN IT?</div><div style={{ ...st, top: 305, fontSize: 56, color: "#fff", whiteSpace: "nowrap" }}>COMMENT YES OR NO</div></>;
  if (end) return <><div style={{ ...st, top: 190, fontSize: 80, color: "#ffd24a", whiteSpace: "nowrap" }}>WOULD YOU SURVIVE?</div><div style={{ ...st, top: 290, fontSize: 44, color: "#fff", whiteSpace: "nowrap" }}>Subscribe, and comment who you want next.</div></>;
  return null;
};
export const DraculaShort: React.FC<{ noCaptions?: boolean; audio?: boolean; map?: MapItem[] }> = ({ noCaptions, audio = true, map }) => {
  const { width, height } = useVideoConfig(), cf = useCurrentFrame(), it = map ? map[Math.min(cf, map.length - 1)] : { F: cf, seg: undefined }, F = it.F;
  return (
  <AbsoluteFill style={{ backgroundColor: "#1d2d66" }}>
    <ThreeCanvas width={width} height={height} shadows gl={{ antialias: true, stencil: false }} camera={{ fov: 44, near: 0.05, far: 200 }}><Inner F={F} seg={it.seg ?? null} /></ThreeCanvas>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 70% at 50% 48%, rgba(0,0,0,0) 62%, rgba(5,8,30,0.35) 100%)", pointerEvents: "none" }} />
    {!noCaptions && <><Captions F={F} /><Overlays F={F} /></>}
    {audio && <Audio src={staticFile("dracula_voice.wav")} />}
  </AbsoluteFill>); };
