// Charon Short · THE SHOT. Order inside every frame: camera -> light with that camera -> characters (a pure function of the frame).
import React, { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { AbsoluteFill, Audio, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { buildCharacter, disposeCharacter, type Env } from "../../kit/character/build";
import { mountWorld } from "./world";
import { charonPose, heroPose, soulPose, strongPose, manPose, worldState, flashAt, shakeAt, fly } from "./acting";
import { HERO, CHARON, SOUL, STRONG, MAN } from "./cast";
import { camAt, blockIndex, forceSeg, BLOCKS } from "./shots";
import { WORDS, SENT, TOTAL } from "./words";

export type MapItem = { F: number; seg?: number };
const Inner: React.FC<{ F: number; seg: number | null }> = ({ F, seg }) => {
  forceSeg(seg);
  const { camera, scene, gl, advance, invalidate } = useThree(), cam = camera as THREE.PerspectiveCamera;
  const W = useMemo(() => mountWorld(scene, gl), [scene, gl]);
  const [handle] = useState(() => delayRender("charon"));
  useEffect(() => { advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); continueRender(handle); }); }, [handle, advance]);
  const fh = useMemo(() => delayRender("frame" + F + "_" + seg), [F, seg]);
  useEffect(() => { requestAnimationFrame(() => requestAnimationFrame(() => { advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); continueRender(fh); }); })); }, [fh, advance]);
  const bi = blockIndex(F), s = camAt(F), Fa = seg != null ? Math.min(F, BLOCKS[bi].f1 + 5) : F;
  const sa = shakeAt(F), sk = (k: number) => sa * Math.sin(F * (2.7 + k) + k * 5);
  cam.position.set(s.pos[0] + sk(0), s.pos[1] + sk(1), s.pos[2]); cam.up.set(0, 1, 0); cam.lookAt(new THREE.Vector3(...s.target)); cam.fov = s.fov; cam.near = 0.05; cam.far = 200; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  W.update(Fa, cam, worldState(Fa));
  const envFor = (g: THREE.Object3D): Env => { const cd = g.worldToLocal(cam.position.clone()), kd = W.L.sunDir.clone(); return { cam: [cd.x, cd.y, cd.z], light: [kd.x, kd.y, kd.z], shadow: "#0c1a30", shadowStrength: 0.5, shadowLength: 1.0 }; };
  useLayoutEffect(() => {
    const gs: THREE.Group[] = [], put = (p: ReturnType<typeof heroPose>, st: Parameters<typeof buildCharacter>[1]) => { if (!p) return; const g = buildCharacter(p, st, envFor(W.chars)); W.chars.add(g); gs.push(g); };
    put(charonPose(Fa), CHARON.style); put(heroPose(Fa), HERO.style); for (let i = 0; i < 5; i++) put(soulPose(Fa, i), SOUL(i).style); put(strongPose(Fa), STRONG.style); put(manPose(Fa), MAN.style);
    W.siteLight(W.chars); invalidate();
    return () => gs.forEach((g) => { W.chars.remove(g); disposeCharacter(g); });
  });
  return null;
};
const FONT = "Impact, 'Arial Black', sans-serif";
const HOT = new Set(["PAY", "DEAD", "CHARON", "COIN", "NEVER", "CROSS", "FERRYMAN", "BOATMAN", "SUBSCRIBE", "OBOL", "HUNDRED", "CHAINS", "NOTHING", "BEHIND", "SOULS", "PAID", "UP"]);
const Captions: React.FC<{ F: number }> = ({ F }) => {
  const i = WORDS.findIndex((w) => F >= w.f0 && F < w.f1), w = i >= 0 ? WORDS[i] : null; if (!w) return null;
  const t = w.t.replace(/[.,!?":;]/g, "").toUpperCase(), k = Math.min(1, (F - w.f0) / 4), sc = 1 + 0.28 * (1 - k) * (1 - k), hot = HOT.has(t);
  return <div style={{ position: "absolute", left: 40, right: 40, bottom: 330, textAlign: "center", fontFamily: FONT, fontSize: hot ? 132 : 118, lineHeight: 1, color: hot ? "#ffd24a" : "#fff", transform: `scale(${sc})`, WebkitTextStroke: "10px #0a0a14", paintOrder: "stroke fill", letterSpacing: 2 }}>{t}</div>;
};
const Overlays: React.FC<{ F: number }> = ({ F }) => {
  const q = F >= SENT[5][0] && F < SENT[6][1], end = F >= TOTAL - 45, flash = flashAt(F), fl = fly(F), sub = F >= SENT[11][0] && F < SENT[11][1];
  const st = { position: "absolute" as const, left: 40, right: 40, textAlign: "center" as const, fontFamily: FONT, lineHeight: 1.08, WebkitTextStroke: "7px #0a0a14", paintOrder: "stroke fill" as const, whiteSpace: "nowrap" as const };
  const hook = F < 36 ? Math.min(1, F / 3) : 0, hs = 1 + 0.35 * (1 - Math.min(1, F / 6)), sf = F - SENT[11][0], sp = sub ? 1 + 0.25 * Math.max(0, 1 - sf / 6) : 1;
  return <>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(30,70,140,0.18), rgba(255,140,60,0.10))", mixBlendMode: "soft-light", pointerEvents: "none" }} />
    {fl && <AbsoluteFill style={{ background: "rgba(150,100,50,0.34)", mixBlendMode: "multiply", pointerEvents: "none" }} />}
    {hook > 0 && <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontFamily: FONT, fontSize: 210, color: "#ff3b3b", transform: `scale(${hs}) rotate(-4deg)`, opacity: F < 28 ? 1 : 1 - (F - 28) / 8, WebkitTextStroke: "14px #0a0a14", paintOrder: "stroke fill" }}>PAY UP</div>}
    {flash > 0 && <AbsoluteFill style={{ background: "#fff", opacity: flash }} />}
    {q && <><div style={{ ...st, top: 190, fontSize: 64, color: "#ffd24a" }}>WOULD YOU HAVE PAID?</div><div style={{ ...st, top: 285, fontSize: 52, color: "#fff" }}>COMMENT YES OR NO</div></>}
    {sub && <div style={{ ...st, top: 190, fontSize: 84, color: "#ff3b3b", transform: `scale(${sp})` }}>SUBSCRIBE OR PAY</div>}
    {end && <><div style={{ ...st, top: 190, fontSize: 68, color: "#ffd24a" }}>WOULD YOU HAVE PAID?</div><div style={{ ...st, top: 285, fontSize: 40, color: "#fff" }}>Subscribe, and comment who you want next.</div></>}</>;
};
export const CharonShort: React.FC<{ noCaptions?: boolean; audio?: boolean; map?: MapItem[] }> = ({ noCaptions, audio = true, map }) => {
  const { width, height } = useVideoConfig(), cf = useCurrentFrame(), it = map ? map[Math.min(cf, map.length - 1)] : { F: cf, seg: undefined }, F = it.F;
  return (
  <AbsoluteFill style={{ backgroundColor: "#0b1430" }}>
    <ThreeCanvas width={width} height={height} shadows gl={{ antialias: true, stencil: false }} camera={{ fov: 44, near: 0.05, far: 200 }}><Inner F={F} seg={it.seg ?? null} /></ThreeCanvas>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 75% 65% at 50% 50%, rgba(0,0,0,0) 42%, rgba(4,8,20,0.72) 100%)", pointerEvents: "none" }} />
    {!noCaptions && <><Captions F={F} /><Overlays F={F} /></>}
    {audio && <Audio src={staticFile("charon_voice.wav")} />}
  </AbsoluteFill>); };
