// Medusa Short · THE SHOT. Order inside every frame: camera -> light with that camera -> characters (a pure function of the frame).
import React, { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { AbsoluteFill, Audio, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { buildCharacter, disposeCharacter, type Env } from "../../kit/character/build";
import { mountWorld } from "./world";
import { heroPose, medPose, sisterPose, statuePose, chrysaorPose, soldierPose, athenaPose, worldState, stoning } from "./acting";
import { HERO, MEDUSA, SISTER, STATUE, CHRYSAOR, ATHENA, SOLDIER } from "./cast";
import { addSnakes } from "./heads";
import { camAt, blockIndex, forceSeg, BLOCKS } from "./shots";
import { WORDS, TOTAL } from "./words";

export type MapItem = { F: number; seg?: number };
const Inner: React.FC<{ F: number; seg: number | null }> = ({ F, seg }) => {
  forceSeg(seg);
  const { camera, scene, gl, advance, invalidate } = useThree(), cam = camera as THREE.PerspectiveCamera;
  const W = useMemo(() => mountWorld(scene, gl), [scene, gl]);
  const [handle] = useState(() => delayRender("medusa"));
  useEffect(() => { advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); continueRender(handle); }); }, [handle, advance]);
  const bi = blockIndex(F), s = camAt(F), Fa = seg != null ? Math.min(F, BLOCKS[bi].f1 + 5) : F;
  const sa = F >= 1165 && F < 1200 ? 0.09 * Math.exp(-(F - 1165) / 8) : F >= 1228 && F < 1290 ? 0.03 : F >= 0 && F < 14 ? 0.05 * (1 - F / 14) : 0, sk = (k: number) => sa * Math.sin(F * (2.7 + k) + k * 5);
  cam.position.set(s.pos[0] + sk(0), s.pos[1] + sk(1), s.pos[2]); cam.up.set(0, 1, 0); cam.lookAt(new THREE.Vector3(...s.target)); cam.fov = s.fov; cam.near = 0.05; cam.far = 200; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  W.update(Fa, cam, worldState(Fa));
  const camD = W.chars.worldToLocal(cam.position.clone()), keyD = W.L.sunDir.clone();
  const env: Env = { cam: [camD.x, camD.y, camD.z], light: [keyD.x, keyD.y, keyD.z], shadow: "#3a2440", shadowStrength: 0.5, shadowLength: 1.0 };
  useLayoutEffect(() => {
    const gs: THREE.Group[] = [], add = (p: ReturnType<typeof heroPose>, st: Parameters<typeof buildCharacter>[1]) => { if (!p) return null; const g = buildCharacter(p, st, env); gs.push(g); return g; };
    add(heroPose(Fa), HERO.style); const md = add(medPose(Fa), MEDUSA.style); if (md) addSnakes(md, 9, 3, 1, Fa);
    const s0 = add(sisterPose(Fa, 0), SISTER.style), s1 = add(sisterPose(Fa, 1), SISTER.style); if (s0) addSnakes(s0, 6, 11, 0.9, Fa + 7); if (s1) addSnakes(s1, 6, 21, 0.9, Fa + 13);
    for (let i = 0; i < 4; i++) add(statuePose(Fa, i), STATUE.style); add(chrysaorPose(Fa), CHRYSAOR.style); add(soldierPose(Fa), SOLDIER(stoning(Fa)).style); add(athenaPose(Fa), ATHENA.style);
    gs.forEach((g) => W.chars.add(g)); W.siteLight(W.chars); invalidate();
    return () => gs.forEach((g) => { W.chars.remove(g); disposeCharacter(g); });
  });
  return null;
};
const FONT = "Impact, 'Arial Black', sans-serif";
const HOT = new Set(["STONE", "DIE", "DIES", "DEAD", "HEAD", "LOOK", "LOOKED", "FOREVER", "SNAKES", "MEDUSA", "NEVER", "GLANCE", "SHIELD", "INVISIBLE", "PEGASUS"]);
const Captions: React.FC<{ F: number }> = ({ F }) => {
  const i = WORDS.findIndex((w) => F >= w.f0 && F < w.f1), w = i >= 0 ? WORDS[i] : null; if (!w) return null;
  const t = w.t.replace(/[.,!?":;]/g, "").toUpperCase(), k = Math.min(1, (F - w.f0) / 4), sc = 1 + 0.28 * (1 - k) * (1 - k), hot = HOT.has(t);
  return <div style={{ position: "absolute", left: 40, right: 40, bottom: 330, textAlign: "center", fontFamily: FONT, fontSize: hot ? 132 : 118, lineHeight: 1, color: hot ? "#ffd24a" : "#fff", transform: `scale(${sc})`, WebkitTextStroke: "10px #0a0a14", paintOrder: "stroke fill", letterSpacing: 2 }}>{t}</div>;
};
/** the question (sentence 5, the pause) and the closing ask (last 1.5 s): the engagement overlays */
const Overlays: React.FC<{ F: number }> = ({ F }) => {
  const q = F >= 556 && F < 700, end = F >= TOTAL - 45, st = { position: "absolute" as const, left: 40, right: 40, textAlign: "center" as const, fontFamily: FONT, lineHeight: 1.08, WebkitTextStroke: "7px #0a0a14", paintOrder: "stroke fill" as const, whiteSpace: "nowrap" as const };
  const flash = F >= 1160 && F < 1176 ? 0.9 * (1 - (F - 1160) / 16) : 0;
  const hook = F < 30 ? Math.min(1, F / 3) : 0, hs = 1 + 0.35 * (1 - Math.min(1, F / 6));
  return <>
    <AbsoluteFill style={{ background: "linear-gradient(105deg, rgba(255,190,110,0.0) 20%, rgba(255,190,110,0.16) 38%, rgba(255,190,110,0.0) 52%, rgba(255,190,110,0.12) 66%, rgba(255,190,110,0) 80%)", mixBlendMode: "screen", pointerEvents: "none" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(40,90,140,0.22), rgba(255,140,60,0.16))", mixBlendMode: "soft-light", pointerEvents: "none" }} />
    {hook > 0 && <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontFamily: FONT, fontSize: 190, color: "#ff3b3b", transform: `scale(${hs}) rotate(-4deg)`, opacity: F < 20 ? 1 : 1 - (F - 20) / 10, WebkitTextStroke: "14px #0a0a14", paintOrder: "stroke fill" }}>DON'T LOOK</div>}
    {flash > 0 && <AbsoluteFill style={{ background: "#fff", opacity: flash }} />}
    {q && <><div style={{ ...st, top: 190, fontSize: 64, color: "#ffd24a" }}>WOULD YOU LOOK AT HER?</div><div style={{ ...st, top: 285, fontSize: 52, color: "#fff" }}>COMMENT YOUR ANSWER</div></>}
    {end && <><div style={{ ...st, top: 190, fontSize: 68, color: "#ffd24a" }}>WOULD YOU HAVE LOOKED?</div><div style={{ ...st, top: 285, fontSize: 40, color: "#fff" }}>Subscribe, and comment who you want next.</div></>}</>;
};
export const MedusaShort: React.FC<{ noCaptions?: boolean; audio?: boolean; map?: MapItem[] }> = ({ noCaptions, audio = true, map }) => {
  const { width, height } = useVideoConfig(), cf = useCurrentFrame(), it = map ? map[Math.min(cf, map.length - 1)] : { F: cf, seg: undefined }, F = it.F;
  return (
  <AbsoluteFill style={{ backgroundColor: "#2c2548" }}>
    <ThreeCanvas width={width} height={height} shadows gl={{ antialias: true, stencil: false }} camera={{ fov: 44, near: 0.05, far: 200 }}><Inner F={F} seg={it.seg ?? null} /></ThreeCanvas>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 70% at 50% 48%, rgba(0,0,0,0) 52%, rgba(20,6,40,0.55) 100%)", pointerEvents: "none" }} />
    {!noCaptions && <><Captions F={F} /><Overlays F={F} /></>}
    {audio && <Audio src={staticFile("medusa_voice.wav")} />}
  </AbsoluteFill>); };
