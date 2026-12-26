// Pinhead Short · THE SHOT. Order inside every frame: camera → light with that camera → characters (a pure function of the frame).
import React, { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { AbsoluteFill, Audio, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { buildCharacter, disposeCharacter, type Env } from "../../kit/character/build";
import { mountWorld } from "./world";
import { castAt, visitorHeadM } from "./pose";
import { camAt, placeAt, segAt, forceSeg } from "./shots";
import { WIDTH, HEIGHT, FRAMES } from "./layout";
import { WORDS, TOTAL, SENT } from "./words";
import { OFFSET } from "./places";

const Inner: React.FC<{ F: number; seg: number | null; camO?: MapItem["cam"] }> = ({ F, seg, camO }) => {
  forceSeg(seg);
  const { camera, scene, gl, advance, invalidate } = useThree(), cam = camera as THREE.PerspectiveCamera;
  const W = useMemo(() => mountWorld(scene, gl), [scene, gl]);
  const [handle] = useState(() => delayRender("room"));
  useEffect(() => { advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); continueRender(handle); }); }, [handle, advance]);
  const place = placeAt(F), s = camO ?? camAt(F), row = segAt(F).row;
  W.setPlace(place);
  cam.position.set(...s.pos); cam.up.set(0, 1, 0); cam.lookAt(new THREE.Vector3(...s.target)); cam.fov = s.fov; cam.near = 0.05; cam.far = 200; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  W.update(F, cam);
  // chains (hall rows 9-12, held to row 18): 0 -> 7 links, the last ones fly in
  const k = place !== "hall" ? 0 : row < 9 ? 0 : row === 9 ? 7 * Math.min(1, (F - SENT[8].f0) / 90) : row <= 17 ? 7 : row === 18 ? 7 : 0;
  W.chainsFn(row >= 9 && row <= 18 ? Math.max(k, row > 9 ? 7 : k) : 0, new THREE.Vector3(OFFSET.hall, 1.15, -0.1), F);
  W.setPins(place === "hall" ? visitorHeadM(F) : null, cam.position);
  const camD = W.chars.worldToLocal(cam.position.clone()), keyD = W.L.sunDir.clone();
  const env: Env = { cam: [camD.x, camD.y, camD.z], light: [keyD.x, keyD.y, keyD.z], shadow: "#0a1026", shadowStrength: 0.5, shadowLength: 1.0 };
  useLayoutEffect(() => {
    const gs = castAt(F, place).map((c) => buildCharacter(c.pose, c.style, env)); gs.forEach((g) => W.chars.add(g)); W.siteLight(W.chars, place); invalidate();
    return () => gs.forEach((g) => { W.chars.remove(g); disposeCharacter(g); });
  });
  return null;
};

/** word-by-word subtitles: the word being said, big, bottom third */
const Captions: React.FC<{ F: number }> = ({ F }) => {
  const i = WORDS.findIndex((w) => F >= w.f0 && F < w.f1), w = i >= 0 ? WORDS[i] : null;
  if (!w) return null;
  return <div style={{ position: "absolute", left: 40, right: 40, bottom: 330, textAlign: "center", fontFamily: "Impact, 'Arial Black', sans-serif", fontSize: 118, lineHeight: 1, color: "#fff",
    textTransform: "uppercase", WebkitTextStroke: "10px #0a0a14", paintOrder: "stroke fill", letterSpacing: 2 }}>{w.t.replace(/[.,!?"]/g, "")}</div>;
};
/** the closing line (decision: end overlay 1.5 s, plus pinned comment) */
const Subscribe: React.FC<{ F: number }> = ({ F }) => {
  if (F < TOTAL - 45) return null;
  return <div style={{ position: "absolute", left: 50, right: 50, top: 210, textAlign: "center", fontFamily: "Impact, 'Arial Black', sans-serif", fontSize: 64, lineHeight: 1.1, color: "#ffd24a", WebkitTextStroke: "7px #0a0a14", paintOrder: "stroke fill", textTransform: "uppercase" }}>Subscribe, and comment who you want next</div>;
};

export type MapItem = { F: number; seg?: number; cam?: { pos: [number, number, number]; target: [number, number, number]; fov: number } };
/** map: render only these frames (in this order): a normal frame, or a "tail" = frame F drawn as if shot `seg` still continued */
export const PinheadShort: React.FC<{ noCaptions?: boolean; audio?: boolean; map?: MapItem[] }> = ({ noCaptions, audio = true, map }) => {
  const { width, height } = useVideoConfig(), cf = useCurrentFrame(), it = map ? map[Math.min(cf, map.length - 1)] : { F: cf, seg: undefined }, F = it.F;
  return (
  <AbsoluteFill style={{ backgroundColor: "#1d2d66" }}>
    <ThreeCanvas width={width} height={height} shadows gl={{ antialias: true, stencil: false }} camera={{ fov: 44, near: 0.05, far: 200 }}><Inner F={F} seg={it.seg ?? null} camO={(it as MapItem).cam} /></ThreeCanvas>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 70% at 50% 48%, rgba(0,0,0,0) 62%, rgba(5,8,30,0.35) 100%)", pointerEvents: "none" }} />
    {!noCaptions && <Captions F={F} />}{!noCaptions && <Subscribe F={F} />}
    {audio && <Audio src={staticFile("pinhead_voice.wav")} />}
  </AbsoluteFill>); };
