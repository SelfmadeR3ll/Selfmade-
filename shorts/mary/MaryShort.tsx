// Bloody Mary Short · THE SHOT. Order inside every frame: camera -> light with that camera -> characters (a pure function of the frame).
import React, { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { AbsoluteFill, Audio, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { buildCharacter, disposeCharacter, type Env } from "../../kit/character/build";
import { mountWorld } from "./world";
import { stand } from "./pose";
import { local, type V3 } from "../../kit/character/skeleton";
import { heroPose, friendPose, maryRefl, reflHero, maryReal, worldState, flashAt, SCRATCH } from "./acting";
import { HERO, MARY, FRIEND_A, FRIEND_B } from "./cast";
import { camAt, blockIndex, forceSeg, BLOCKS } from "./shots";
import { WORDS, SENT, TOTAL } from "./words";

export type MapItem = { F: number; seg?: number };
const rest = (c: V3) => ({ R: local(c, 0, 0.62, -0.1, 0.1), L: local(c, 0, -0.62, -0.1, 0.1) });
const reach = (c: V3) => ({ R: local(c, 0, 0.7, 1.1, 0.9), L: local(c, 0, -0.62, -0.1, 0.1) });
const Inner: React.FC<{ F: number; seg: number | null }> = ({ F, seg }) => {
  forceSeg(seg);
  const { camera, scene, gl, advance, invalidate } = useThree(), cam = camera as THREE.PerspectiveCamera;
  const W = useMemo(() => mountWorld(scene, gl), [scene, gl]);
  const [handle] = useState(() => delayRender("mary"));
  useEffect(() => { advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); continueRender(handle); }); }, [handle, advance]);
  const bi = blockIndex(F), s = camAt(F), Fa = seg != null ? Math.min(F, BLOCKS[bi].f1 + 5) : F;
  const sa = F >= SCRATCH + 2 && F < SCRATCH + 22 ? 0.09 * Math.exp(-(F - SCRATCH - 2) / 8) : F >= 0 && F < 14 ? 0.05 * (1 - F / 14) : 0, sk = (k: number) => sa * Math.sin(F * (2.7 + k) + k * 5);
  cam.position.set(s.pos[0] + sk(0), s.pos[1] + sk(1), s.pos[2]); cam.up.set(0, 1, 0); cam.lookAt(new THREE.Vector3(...s.target)); cam.fov = s.fov; cam.near = 0.05; cam.far = 200; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  W.update(Fa, cam, worldState(Fa));
  const envFor = (g: THREE.Object3D): Env => { const cd = g.worldToLocal(cam.position.clone()), kd = W.L.sunDir.clone(); return { cam: [cd.x, cd.y, cd.z], light: [kd.x, kd.y, kd.z], shadow: "#141a3a", shadowStrength: 0.5, shadowLength: 1.0 }; };
  useLayoutEffect(() => {
    const gs: THREE.Group[] = [], gr: THREE.Group[] = [];
    const put = (p: ReturnType<typeof heroPose>, st: Parameters<typeof buildCharacter>[1], grp: THREE.Group, list: THREE.Group[], x = 0, y = 0, z = 0) => { if (!p) return; const g = buildCharacter(p, st, envFor(grp)); g.position.set(x, y, z); grp.add(g); list.push(g); };
    put(heroPose(Fa), HERO.style, W.chars, gs); put(friendPose(Fa, 0), FRIEND_A.style, W.chars, gs); put(friendPose(Fa, 1), FRIEND_B.style, W.chars, gs); put(maryReal(Fa), MARY.style, W.chars, gs);
    const rh = reflHero(Fa), mr = maryRefl(Fa);
    if (rh.show) put(stand(Fa, rh.face, 0, 0, 0, rest, { tilt: -0.05 }), HERO.style, W.refl, gr, rh.x);
    if (mr.show) put(stand(Fa, mr.face, 0, 0, 0, mr.arm ? reach : rest, {}), MARY.style, W.refl, gr, mr.x, 0, mr.z);
    W.siteLight(W.chars); W.siteLight(W.refl, 0.7); invalidate();
    return () => { gs.forEach((g) => { W.chars.remove(g); disposeCharacter(g); }); gr.forEach((g) => { W.refl.remove(g); disposeCharacter(g); }); };
  });
  return null;
};
const FONT = "Impact, 'Arial Black', sans-serif";
const HOT = new Set(["BLOODY", "MARY", "MARY'S", "NAME", "MIRROR", "NEVER", "THREE", "FORTY-SEVEN", "NUMBER", "SCRATCH", "FACE", "BEHIND", "SAID", "GLASS", "REFLECTION", "NOBODY", "DARK", "WHISPERS"]);
const Captions: React.FC<{ F: number }> = ({ F }) => {
  const i = WORDS.findIndex((w) => F >= w.f0 && F < w.f1), w = i >= 0 ? WORDS[i] : null; if (!w) return null;
  const t = w.t.replace(/[.,!?":;]/g, "").toUpperCase(), k = Math.min(1, (F - w.f0) / 4), sc = 1 + 0.28 * (1 - k) * (1 - k), hot = HOT.has(t);
  return <div style={{ position: "absolute", left: 40, right: 40, bottom: 330, textAlign: "center", fontFamily: FONT, fontSize: hot ? 132 : 118, lineHeight: 1, color: hot ? "#ff4a4a" : "#fff", transform: `scale(${sc})`, WebkitTextStroke: "10px #0a0a14", paintOrder: "stroke fill", letterSpacing: 2 }}>{t}</div>;
};
const Overlays: React.FC<{ F: number }> = ({ F }) => {
  const q = F >= SENT[5][0] && F < SENT[6][1], end = F >= TOTAL - 45, flash = flashAt(F), fl = F >= SENT[8][0] - 6 && F < SENT[10][0], sc = F >= SCRATCH + 2 && F < SCRATCH + 14;
  const st = { position: "absolute" as const, left: 40, right: 40, textAlign: "center" as const, fontFamily: FONT, lineHeight: 1.08, WebkitTextStroke: "7px #0a0a14", paintOrder: "stroke fill" as const, whiteSpace: "nowrap" as const };
  const hook = F < 30 ? Math.min(1, F / 3) : 0, hs = 1 + 0.35 * (1 - Math.min(1, F / 6));
  return <>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(30,70,140,0.18), rgba(255,120,50,0.14))", mixBlendMode: "soft-light", pointerEvents: "none" }} />
    {fl && <AbsoluteFill style={{ background: "rgba(150,100,50,0.34)", mixBlendMode: "multiply", pointerEvents: "none" }} />}
    {hook > 0 && <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontFamily: FONT, fontSize: 170, color: "#ff3b3b", transform: `scale(${hs}) rotate(-4deg)`, opacity: F < 20 ? 1 : 1 - (F - 20) / 10, WebkitTextStroke: "14px #0a0a14", paintOrder: "stroke fill" }}>SAY HER NAME</div>}
    {flash > 0 && <AbsoluteFill style={{ background: "#fff", opacity: flash }} />}
    {sc && <svg width="1080" height="1920" style={{ position: "absolute", left: 0, top: 0 }}><g stroke="#d01818" strokeWidth="16" strokeLinecap="round" opacity={0.9}><path d="M180 520 L520 1180" /><path d="M300 470 L650 1120" /><path d="M430 440 L760 1060" /></g></svg>}
    {q && <><div style={{ ...st, top: 190, fontSize: 64, color: "#ffd24a" }}>HOW MANY TIMES?</div><div style={{ ...st, top: 285, fontSize: 52, color: "#fff" }}>COMMENT THE NUMBER</div></>}
    {end && <><div style={{ ...st, top: 150, fontSize: 68, color: "#ffd24a" }}>WOULD YOU HAVE SAID IT?</div><div style={{ ...st, top: 245, fontSize: 46, color: "#ff4a4a" }}>SUBSCRIBE OR SHE SAYS YOUR NAME</div><div style={{ ...st, top: 320, fontSize: 38, color: "#fff" }}>Subscribe, and comment who you want next.</div></>}</>;
};
export const MaryShort: React.FC<{ noCaptions?: boolean; audio?: boolean; map?: MapItem[] }> = ({ noCaptions, audio = true, map }) => {
  const { width, height } = useVideoConfig(), cf = useCurrentFrame(), it = map ? map[Math.min(cf, map.length - 1)] : { F: cf, seg: undefined }, F = it.F;
  return (
  <AbsoluteFill style={{ backgroundColor: "#141a30" }}>
    <ThreeCanvas width={width} height={height} shadows gl={{ antialias: true, stencil: false }} camera={{ fov: 44, near: 0.05, far: 200 }}><Inner F={F} seg={it.seg ?? null} /></ThreeCanvas>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 75% 65% at 50% 50%, rgba(0,0,0,0) 42%, rgba(4,6,16,0.72) 100%)", pointerEvents: "none" }} />
    {!noCaptions && <><Captions F={F} /><Overlays F={F} /></>}
    {audio && <Audio src={staticFile("mary_voice.wav")} />}
  </AbsoluteFill>); };
