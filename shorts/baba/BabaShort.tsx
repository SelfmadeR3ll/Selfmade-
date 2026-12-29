// Baba Yaga Short · THE SHOT. Order inside every frame: camera -> light with that camera -> characters (a pure function of the frame).
import React, { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { buildCharacter, disposeCharacter, type Env } from "../../kit/character/build";
import { mountWorld } from "./world";
import { riderPose, heroPose, babaPose, worldState, flashAt, shakeAt, inS, st, W4, W6, HOOVES, ALREADY, SWINGS } from "./acting";
import { HERO, BABA, WHITE, RED, BLACK } from "./cast";
import { camAt, blockIndex, forceSeg, BLOCKS } from "./shots";
import { WORDS, SENT, TOTAL } from "./words";

export type MapItem = { F: number; seg?: number };
const Inner: React.FC<{ F: number; seg: number | null }> = ({ F, seg }) => {
  forceSeg(seg);
  const { camera, scene, gl, advance, invalidate } = useThree(), cam = camera as THREE.PerspectiveCamera;
  const W = useMemo(() => mountWorld(scene, gl), [scene, gl]);
  const [handle] = useState(() => delayRender("baba"));
  useEffect(() => { advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); continueRender(handle); }); }, [handle, advance]);
  const fh = useMemo(() => delayRender("frame" + F + "_" + seg), [F, seg]);
  useEffect(() => { requestAnimationFrame(() => requestAnimationFrame(() => { advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); continueRender(fh); }); })); }, [fh, advance]);
  const bi = blockIndex(F), s = camAt(F), Fa = seg != null ? Math.min(F, BLOCKS[bi].f1 + 5) : F;
  const sa = shakeAt(F), sk = (k: number) => sa * Math.sin(F * (2.7 + k) + k * 5);
  cam.position.set(s.pos[0] + sk(0), s.pos[1] + sk(1), s.pos[2]); cam.up.set(0, 1, 0); cam.lookAt(new THREE.Vector3(...s.target)); cam.fov = s.fov; cam.near = 0.05; cam.far = 200; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  W.update(Fa, cam, worldState(Fa));
  const envFor = (g: THREE.Object3D): Env => { const cd = g.worldToLocal(cam.position.clone()), kd = W.L.sunDir.clone(); return { cam: [cd.x, cd.y, cd.z], light: [kd.x, kd.y, kd.z], shadow: "#0c1a30", shadowStrength: 0.5, shadowLength: 1.0 }; };
  useLayoutEffect(() => {
    const gs: THREE.Group[] = [], put = (p: ReturnType<typeof heroPose>, stl: Parameters<typeof buildCharacter>[1]) => { if (!p) return; const g = buildCharacter(p, stl, envFor(W.chars)); W.chars.add(g); gs.push(g); };
    put(babaPose(Fa), BABA.style); put(heroPose(Fa), HERO.style); put(riderPose(Fa, 0), WHITE.style); put(riderPose(Fa, 1), RED.style); put(riderPose(Fa, 2), BLACK.style);
    W.siteLight(W.chars); invalidate();
    return () => gs.forEach((g) => { W.chars.remove(g); disposeCharacter(g); });
  });
  return null;
};
const FONT = "Impact, 'Arial Black', sans-serif";
const HOT = new Set(["PICK", "RIDER", "RIDERS", "BLACK", "WHITE", "RED", "SUBSCRIBE", "BABA", "YAGA", "EATS", "HOOVES", "ALREADY", "FOLLOW", "CHICKEN", "SKULLS", "DAWN", "SUN", "NIGHT", "ONE", "TWO", "THREE"]);
const Captions: React.FC<{ F: number }> = ({ F }) => {
  const i = WORDS.findIndex((w) => F >= w.f0 && F < w.f1), w = i >= 0 ? WORDS[i] : null; if (!w) return null;
  const t = w.t.replace(/[.,!?":;]/g, "").toUpperCase(), k = Math.min(1, (F - w.f0) / 4), sc = 1 + 0.28 * (1 - k) * (1 - k), hot = HOT.has(t);
  return <div style={{ position: "absolute", left: 40, right: 40, bottom: 330, textAlign: "center", fontFamily: FONT, fontSize: hot ? 132 : 118, lineHeight: 1, color: hot ? "#ffd24a" : "#fff", transform: `scale(${sc})`, WebkitTextStroke: "10px #0a0a14", paintOrder: "stroke fill", letterSpacing: 2 }}>{t}</div>;
};
const proj = (F: number, p: [number, number, number]) => { const s = camAt(F), c = new THREE.PerspectiveCamera(s.fov, 1080 / 1920, 0.05, 200); c.position.set(...s.pos); c.up.set(0, 1, 0); c.lookAt(new THREE.Vector3(...s.target)); c.updateMatrixWorld(); const v = new THREE.Vector3(...p).project(c); return { x: ((v.x + 1) / 2) * 1080, y: ((1 - v.y) / 2) * 1920 }; };
const Overlays: React.FC<{ F: number }> = ({ F }) => {
  const flash = flashAt(F), st4 = inS(F, 4), st11 = inS(F, 11), end = F >= TOTAL - 45, sub = inS(F, 5), hook = inS(F, 1);
  const stl = { position: "absolute" as const, left: 40, right: 40, textAlign: "center" as const, fontFamily: FONT, lineHeight: 1.08, WebkitTextStroke: "7px #0a0a14", paintOrder: "stroke fill" as const, whiteSpace: "nowrap" as const };
  const num = (label: string, x: number, col: string, f0: number) => { if (F < f0) return null; const p = proj(F, [x, 3.5, -0.9]), k = Math.min(1, (F - f0) / 5), sc = 1 + 0.5 * (1 - k) * (1 - k); return <div key={label} style={{ position: "absolute", left: p.x - 100, top: p.y - 80, width: 200, textAlign: "center", fontFamily: FONT, fontSize: 190, color: col, transform: `scale(${sc})`, WebkitTextStroke: "12px #0a0a14", paintOrder: "stroke fill" }}>{label}</div>; };
  const lab = (text: string, x: number, col: string, f0: number) => { if (F < f0) return null; const p = proj(F, [x, 3.2, -0.9]); return <div key={text} style={{ position: "absolute", left: p.x - 260, top: p.y - 60, width: 520, textAlign: "center", fontFamily: FONT, fontSize: 54, color: col, WebkitTextStroke: "8px #0a0a14", paintOrder: "stroke fill" }}>{text}</div>; };
  const sp = 1 + 0.25 * Math.max(0, 1 - (F - SENT[4][0]) / 6);
  return <>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(30,110,90,0.16), rgba(255,170,60,0.08))", mixBlendMode: "soft-light", pointerEvents: "none" }} />
    {hook && <div style={{ position: "absolute", left: 0, right: 0, top: 360, textAlign: "center", fontFamily: FONT, fontSize: 200, color: "#ff3b3b", transform: `scale(${1 + 0.35 * (1 - Math.min(1, F / 6))}) rotate(-3deg)`, WebkitTextStroke: "14px #0a0a14", paintOrder: "stroke fill" }}>PICK ONE</div>}
    {flash > 0 && <AbsoluteFill style={{ background: "#fff", opacity: flash }} />}
    {(st4 || st11) && <>{num("1", -2.3, "#ffffff", st11 ? st(11) + 4 : W4.one)}{num("2", 0, "#ff4a44", st11 ? st(11) + 10 : W4.two)}{num("3", 2.3, "#8a8aa6", st11 ? st(11) + 16 : W4.three)}{!end && <div style={{ ...stl, top: 150, fontSize: 70, color: "#ffd24a" }}>COMMENT 1, 2 OR 3</div>}</>}
    {inS(F, 6) && <>{lab("BRIGHT DAWN", -2.3, "#ffffff", W6.bright)}{lab("ROUND SUN", 0, "#ff5a4a", W6.round)}{lab("DARK NIGHT", 2.3, "#a9a9c8", W6.dark)}</>}
    {sub && <div style={{ ...stl, top: 190, fontSize: 68, color: "#ff3b3b", transform: `scale(${sp})` }}>SUBSCRIBE OR HE COMES</div>}
    {end && <div style={{ ...stl, top: 150, fontSize: 44, color: "#fff" }}>Subscribe, and comment who you want next.</div>}</>;
};
export const BabaShort: React.FC<{ noCaptions?: boolean; map?: MapItem[] }> = ({ noCaptions, map }) => {
  const { width, height } = useVideoConfig(), cf = useCurrentFrame(), it = map ? map[Math.min(cf, map.length - 1)] : { F: cf, seg: undefined }, F = it.F;
  return (
  <AbsoluteFill style={{ backgroundColor: "#0b1f22" }}>
    <ThreeCanvas width={width} height={height} shadows gl={{ antialias: true, stencil: false }} camera={{ fov: 44, near: 0.05, far: 200 }}><Inner F={F} seg={it.seg ?? null} /></ThreeCanvas>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 75% 65% at 50% 50%, rgba(0,0,0,0) 42%, rgba(4,14,14,0.72) 100%)", pointerEvents: "none" }} />
    {!noCaptions && <><Captions F={F} /><Overlays F={F} /></>}
  </AbsoluteFill>); };
