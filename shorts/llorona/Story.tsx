// La Llorona STORY Short · eleven blocks, one pure function of the frame. Order inside every frame: camera -> light -> set -> characters.
import React, { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { buildCharacter, disposeCharacter, type Env } from "../../kit/character/build";
import { mountWorld, S0, skyTex, pier, orbs, shoes, ripples, adobe, reeds, aura } from "./world";
import { stand } from "./pose";
import { local, type V3 } from "../../kit/character/skeleton";
import { HERO, LLORONA, BRIDE, HUSBAND, OTHER, MOM, type CastMember } from "./cast";
import { WORDS, SENT, TOTAL } from "./storywords";
import { stepWalk, talk, type Word } from "../../kit/character/motion";
import { m2D } from "./layout";
import { loadFont } from "@remotion/google-fonts/Anton";
const { fontFamily: ANTON } = loadFont();

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (x: number) => { const k = clamp(x); return k * k * (3 - 2 * k); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const st = (n: number) => SENT[n - 1][0], en = (n: number) => SENT[n - 1][1];
const norm = (t: string) => t.toLowerCase().replace(/[^a-z']/g, "");
const wordF = (n: number, prefix: string, after = 0) => { const w = WORDS.find((q) => q.f0 >= Math.max(st(n), after) && q.f0 <= en(n) && norm(q.t).startsWith(prefix)); return w ? w.f0 : st(n); };
const span = (n: number, from: string, to: string): Word[] => { const ws = WORDS.filter((q) => q.f0 >= st(n) && q.f0 <= en(n)); const a = ws.findIndex((q) => norm(q.t).startsWith(from)), b = ws.findIndex((q, i) => i >= a && norm(q.t).startsWith(to)); return (a < 0 || b < 0 ? [] : ws.slice(a, b + 1)).map((q) => ({ t: q.t, f0: q.f0, f1: q.f1 } as unknown as Word)); };
const LL_SAYS: Word[] = [...span(3, "oh", "children")];
const speak = (face: any, F: number, words: Word[]) => { const t = talk(F, words); return t.talking ? { ...face, mouth: "talk" as const, talk: t.mouth } : face; };
const ARMS = {
  pockets: (c: V3) => ({ R: local(c, 0, 0.45, -0.25, 0.35), L: local(c, 0, -0.45, -0.25, 0.35) }),
  hips: (c: V3) => ({ R: local(c, 0, 0.72, -0.05, 0.12), L: local(c, 0, -0.72, -0.05, 0.12) }),
  out: (c: V3) => ({ R: local(c, 0, 0.5, 0.2, 0.6), L: local(c, 0, -0.5, 0.2, 0.6) }),
  reach: (c: V3) => ({ R: local(c, 0, 0.45, 0.45, 1.1), L: local(c, 0, -0.45, 0.45, 1.1) }),
  face2: (c: V3) => ({ R: local(c, 0, 0.25, 1.0, 0.7), L: local(c, 0, -0.25, 1.0, 0.7) }),
  flee: (c: V3) => ({ R: local(c, 0, 0.7, 0.1, -0.6), L: local(c, 0, -0.7, 0.4, 0.9) }),
};
/** a walk of n steps along `heading` (0 = towards the camera, PI/2 = to the right of the image), arms either swinging or fixed */
const walkGen = (face: any, F: number, f0: number, x: number, z0: number, heading: number, steps: number, L: number, o: any = {}, arms?: (c: V3) => any) => {
  const base = stand(F, face, x, z0, 0, arms ?? ARMS.pockets, o);
  const w = stepWalk({ f0, origin: [m2D(x), m2D(z0)], heading, L, width: 0.28, steps, height: 1.21, drop: 0.1 }, F);
  const swing = (side: number) => local(w.hips, 0, 0.62 * side, -0.15, 0.1 + 0.5 * w.forwardR * side);
  return { ...base, hips: w.hips, footR: w.footR, footL: w.footL, ...(arms ? {} : { handR: swing(1), handL: swing(-1) }) };
};
// ---------------------------------------------------------------- blocks and cameras
type Id = "river" | "home" | "wedding" | "shoes" | "wander" | "face" | "help" | "run" | "wander2" | "home2" | "river2";
const BL: { id: Id; a: number; b: number }[] = [{ id: "river", a: 1, b: 3 }, { id: "home", a: 4, b: 4 }, { id: "wedding", a: 5, b: 5 }, { id: "shoes", a: 6, b: 6 }, { id: "wander", a: 7, b: 7 }, { id: "face", a: 8, b: 10 }, { id: "help", a: 11, b: 11 }, { id: "run", a: 12, b: 12 }, { id: "wander2", a: 13, b: 14 }, { id: "home2", a: 15, b: 15 }, { id: "river2", a: 16, b: 16 }];
const F0 = BL.map((b, i) => (i === 0 ? 0 : st(b.a) - 6));
export const BLK = BL.map((b, i) => ({ ...b, f0: F0[i], f1: i + 1 < BL.length ? F0[i + 1] - 1 : TOTAL - 1 }));
export const blockIndex = (F: number) => Math.max(0, BLK.findIndex((b) => F >= b.f0 && F <= b.f1));
type Cam = { from: V3; to: V3; tgt: V3; fov: number };
const CAMS: Record<Id, Cam> = {
  river: { from: [0, 2.0, 10.8], to: [0, 1.9, 9.6], tgt: [0, 2.5, -2.0], fov: 46 },
  home: { from: [0, 1.9, 10.6], to: [0, 1.9, 9.4], tgt: [0, 2.8, 0], fov: 46 },
  wedding: { from: [0, 1.9, 10.6], to: [0, 1.8, 9.4], tgt: [0, 2.3, 0], fov: 46 },
  shoes: { from: [0, 1.6, 9.4], to: [0, 1.4, 8.2], tgt: [0, 1.9, 0], fov: 46 },
  wander: { from: [0, 1.9, 10.4], to: [0, 1.8, 9.2], tgt: [0, 2.3, 0], fov: 46 },
  face: { from: [0, 1.8, 9.6], to: [0, 1.7, 8.6], tgt: [0, 2.1, 0], fov: 46 },
  help: { from: [0, 1.6, 9.4], to: [0, 1.5, 8.4], tgt: [0, 1.8, 0], fov: 46 },
  run: { from: [0, 1.9, 10.6], to: [0, 1.8, 9.6], tgt: [0, 2.2, 0], fov: 46 },
  wander2: { from: [0, 1.9, 10.4], to: [0, 1.8, 9.2], tgt: [0, 2.3, 0], fov: 46 },
  home2: { from: [0, 1.9, 10.6], to: [0, 1.9, 9.4], tgt: [0, 2.8, 0], fov: 46 },
  river2: { from: [0, 2.0, 11.4], to: [0, 1.9, 9.8], tgt: [0, 2.5, -2.0], fov: 46 },
};
export const camAt = (F: number) => { const b = BLK[blockIndex(F)], c = CAMS[b.id], k = ease((F - b.f0) / Math.max(1, b.f1 - b.f0)); return { pos: [lerp(c.from[0], c.to[0], k), lerp(c.from[1], c.to[1], k), lerp(c.from[2], c.to[2], k)] as V3, target: c.tgt, fov: c.fov }; };

export type MapItem = { F: number };
const Inner: React.FC<{ F: number }> = ({ F }) => {
  const { camera, scene, gl, advance, invalidate } = useThree(), cam = camera as THREE.PerspectiveCamera;
  const W = useMemo(() => mountWorld(scene, gl), [scene, gl]);
  const D = useMemo(() => { const sk = W.W.g.children[0] as THREE.Mesh; return { sun: W.L.sun.intensity, sky: W.L.sky.intensity, map: (sk.material as THREE.MeshBasicMaterial).map, sk }; }, [W]);
  const [handle] = useState(() => delayRender("story"));
  useEffect(() => { advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); continueRender(handle); }); }, [handle, advance]);
  const fh = useMemo(() => delayRender("frame" + F), [F]);
  useEffect(() => { requestAnimationFrame(() => requestAnimationFrame(() => { advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); continueRender(fh); }); })); }, [fh, advance]);
  const B = BLK[blockIndex(F)], id = B.id;
  const s = camAt(F), shake = id === "help" || id === "run" ? 0.02 : 0, sk = (k: number) => shake * Math.sin(F * (2.7 + k) + k * 5);
  cam.position.set(s.pos[0] + sk(0), s.pos[1] + sk(1), s.pos[2]); cam.up.set(0, 1, 0); cam.lookAt(new THREE.Vector3(...s.target)); cam.fov = s.fov; cam.near = 0.05; cam.far = 200; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  W.update(F, cam, S0);
  gl.toneMappingExposure = 1.0; W.L.sun.intensity = D.sun; W.L.sky.intensity = D.sky; (D.sk.material as THREE.MeshBasicMaterial).map = D.map; (D.sk.material as THREE.MeshBasicMaterial).needsUpdate = true;
  W.W.fogs.forEach((f, i) => ((f.material as THREE.MeshBasicMaterial).opacity = 0.05 + 0.02 * i + (id === "shoes" ? 0.1 : 0)));
  const envFor = (g: THREE.Object3D): Env => { const cd = g.worldToLocal(cam.position.clone()), kd = W.L.sunDir.clone(); return { cam: [cd.x, cd.y, cd.z], light: [kd.x, kd.y, kd.z], shadow: "#0c1a30", shadowStrength: 0.5, shadowLength: 1.0 }; };
  useLayoutEffect(() => {
    const gs: THREE.Group[] = [], ex: THREE.Object3D[] = [], add = (o: THREE.Object3D) => { scene.add(o); ex.push(o); return o; };
    const lamp = (c: string, i: number, x: number, y: number, z: number, d = 9) => { const l = new THREE.PointLight(c, i, d, 1.4); l.position.set(x, y, z); add(l); return l; };
    const skyPlane = (tex: THREE.Texture) => { (D.sk.material as THREE.MeshBasicMaterial).map = tex; (D.sk.material as THREE.MeshBasicMaterial).needsUpdate = true; };
    const t = (n: number) => F - st(n);
    const put = (cm: CastMember, x: number, z: number, a: (c: V3) => any, face = cm.face, o: any = {}, turn = 0) => { gs.push(buildCharacter(stand(F, face, x, z, turn, a, o), cm.style, envFor(W.chars))); };
    const putP = (cm: CastMember, p: any) => { gs.push(buildCharacter(p, cm.style, envFor(W.chars))); };
    const wob = (0.6 + 0.4 * Math.sin(F * 0.5));
    const wail = { ...LLORONA.face, mouthOpen: wob };
    const scared = { ...HERO.face, eyes: "big" as const, mouth: "o" as const, mouthScale: 1.0, brows: { ang: 0.6, height: 0.16 } };
    const ghost = (x: number, z: number, y = 1.5, k = 1) => { const a = aura(1.1 * k, "", 0.85 + 0.15 * Math.sin(F * 0.12)); a.position.set(x, y, z - 0.4); add(a); };
    const lights = (n: number, seed: number, w: number, d: number, z0: number) => { const o = orbs(n, seed, w, d, z0); o.position.y = 0.12 * Math.sin(F * 0.07 + seed); o.position.x = 0.25 * Math.sin(F * 0.03 + seed); add(o); };
    if (id !== "home" && id !== "home2") for (const sx of [-1, 1]) { const r = reeds(16, sx * 7 + 3, 2.2); r.position.set(sx * 1.55, 0, 7.4); r.scale.setScalar(0.75); add(r); }

    if (id === "river" || id === "river2") {
      const p = pier(6.5); p.position.set(1.6, 0, -2.0); add(p); lights(6, 3, 7, 4, -5); lamp("#9ec8ff", 9, 1.6, 2.4, -4.6, 10); ghost(1.6, -6.6, 2.0, 1.4);
      if (id === "river") {
        const hv = walkGen(F < st(2) + 30 ? scared : scared, F, 8, -1.0, 0.9, 0, 5, 0.9, { tilt: -0.05 });
        putP(HERO, hv);
        putP(LLORONA, stand(F, F >= st(3) ? speak(wail, F, LL_SAYS) : wail, 1.6, -6.6, 0, ARMS.reach, { lean: 0.02 }));
      } else {
        put(HERO, -1.0, 3.2, ARMS.pockets, { ...HERO.face, mouth: "o", mouthScale: 0.9, brows: { ang: 0.4, height: 0.15 } }, { tilt: -0.05 });
        put(LLORONA, 1.6, -6.6, ARMS.reach, wail, { lean: 0.02 });
      }
    }
    if (id === "home" || id === "home2") {
      skyPlane(skyTex("#12142e", "#2a2a5a", "#8a6a7a")); const h = adobe("#b8946e"); h.position.set(-0.8, 0, -0.4); h.scale.setScalar(1.25); add(h); lamp("#ffb060", 8, -0.6, 1.8, 3.2, 9);
      const n = id === "home" ? 4 : 15, tt = F - st(n), point = ease(tt / 12);
      put(MOM, -0.7, 2.7, (c) => ({ R: local(c, 0, 0.8 + 0.3 * point, 0.5 + 0.2 * point + (id === "home2" ? 0.15 * Math.sin(F * 0.5) : 0), 0.9), L: local(c, 0, -0.72, -0.05, 0.12) }), { ...MOM.face, mouth: "talk" in {} ? "line" : "line", brows: { ang: 0.6, height: 0.15 } }, { lean: 0.05, tilt: 0.06 });
      put(HERO, 0.7, 3.4, ARMS.pockets, { ...HERO.face, eyes: "big", mouth: "o", mouthScale: 0.7 }, { tilt: -0.05 });
    }
    if (id === "wedding") {
      skyPlane(skyTex("#2a1840", "#a8486a", "#f2a060", false)); const h = adobe(); h.position.set(-1.0, 0, 0.2); add(h); lamp("#ffb060", 6, -0.8, 1.6, 2.8, 8);
      const go = st(5) + 36;
      put(BRIDE, -0.8, 2.6, (c) => ({ R: local(c, 0, 0.9, 0.5 + 0.3 * ease((F - go) / 20), 0.7), L: local(c, 0, -0.72, -0.05, 0.12) }), { ...BRIDE.face, mouth: "o", mouthScale: 0.9 }, { tilt: 0.06 + 0.06 * ease((F - go) / 20) });
      putP(HUSBAND, walkGen(HUSBAND.face, F, go, 0.4, 3.5, Math.PI / 2, 3, 1.0, { lean: -0.04 }));
      putP(OTHER, walkGen(OTHER.face, F, go + 4, 1.2, 3.2, Math.PI / 2, 3, 1.0, { tilt: -0.04 }, ARMS.out));
    }
    if (id === "shoes") {
      skyPlane(skyTex("#3a4660", "#7c8aa0", "#c9c5c0", false)); scene.background = new THREE.Color("#3a4660");
      const sh = shoes(); sh.position.set(0.1, 0.05, -1.6); sh.scale.setScalar(3.4); add(sh);
      const rp = ripples(4, 0.1, -3.1, 0.35); rp.scale.setScalar(1 + 0.012 * (F - st(6))); add(rp);
      put(BRIDE, -0.8, 1.6, ARMS.face2, { ...BRIDE.face, eyes: "arc", mouth: "o", mouthScale: 1.2, brows: { ang: 0.8, height: 0.15 } }, { tilt: 0.1, shake: 0.4 });
    }
    if (id === "wander" || id === "wander2") {
      lights(14, 9, 9, 6, -2); lamp("#9ec8ff", 10, 0.2, 2.6, 4, 9);
      const p = pier(5); p.position.set(-3.6, 0, -2.0); add(p);
      const n = id === "wander" ? 7 : 13, f0 = st(n) + 2, steps = id === "wander" ? 5 : 4;
      const x0 = 1.2, lx = x0 - (steps - 1) * 0.9 * 0.5 - 0.07;
      putP(LLORONA, walkGen({ ...LLORONA.face, mouthOpen: wob }, F, f0, x0, 2.2, -Math.PI / 2, steps, 0.9, { lean: 0.05, tilt: 0.1 }, ARMS.reach));
      ghost(F < f0 ? x0 : clamp(lx, -1.5, 1.5) + (x0 - clamp(lx, -1.5, 1.5)) * (1 - ease((F - f0) / (steps * 10.6))), 2.2);
    }
    if (id === "face") {
      lights(8, 5, 8, 4, -3); lamp("#9ec8ff", 9, 0, 2.8, 4.5, 9); ghost(0.9, 2.1);
      const turn = 1.1 * (1 - ease(t(8) / 18));
      put(LLORONA, 0.9, 2.1, ARMS.reach, { ...LLORONA.face, mouth: "o", mouthScale: 1.1, mouthOpen: 0.5, brows: { ang: 0.4, height: 0.12 } }, { lean: 0.05 }, turn);
      put(HERO, -1.0, 3.0, ARMS.pockets, { ...scared, mouth: "o", mouthScale: 1.0 }, { tilt: -0.08, lean: -0.08, shake: F > st(8) ? 0.3 : 0 });
    }
    if (id === "help") {
      const rise = ease(t(11) / 44), fl = new THREE.Mesh(new THREE.PlaneGeometry(16, 11), new THREE.MeshStandardMaterial({ color: "#1d5b78", transparent: true, opacity: 0.72, roughness: 0.2, emissive: "#0d3a58", emissiveIntensity: 0.6 })); fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0.05 + 0.4 * rise, 1.5); add(fl);
      for (let i = 0; i < 5; i++) { const q = new THREE.Mesh(new THREE.TorusGeometry(0.5 + i * 0.45 + 0.05 * Math.sin(F * 0.2 + i), 0.014, 4, 40), new THREE.MeshBasicMaterial({ color: "#d6ecff", transparent: true, opacity: 0.55 - i * 0.09, depthWrite: false })); q.rotation.x = Math.PI / 2; q.position.set(0, 0.07 + 0.4 * rise, 2.3); add(q); }
      lights(6, 13, 7, 3, 0); ghost(0.5, 2.0);
      const reachK = ease(t(11) / 20);
      put(LLORONA, 0.5, 2.0, (c) => ({ R: local(c, 0, 0.5 + 0.7 * reachK, 0.3, 0.9), L: local(c, 0, -0.6, 0.3, 0.5) }), { ...LLORONA.face, mouth: "o", mouthScale: 0.9, brows: { ang: 0.3, height: 0.12 } }, { lean: 0.08 }, -0.3 * (1 - reachK));
      put(HERO, -0.5, 2.6, (c) => ({ R: local(c, 0, 0.3, 0.3, 0.5), L: local(c, 0, -0.5 - 0.7 * reachK, 0.3, 0.9) }), { ...scared, mouth: "o", mouthScale: 1.3 }, { lean: -0.06, shake: 0.4 * ease(t(11) / 30) }, 0.2 * (1 - reachK));
    }
    if (id === "run") {
      lights(8, 21, 9, 3, -0.5); lamp("#9ec8ff", 8, 0, 2.6, 5, 9); ghost(-1.4, 0.4);
      for (let i = 0; i < 4; i++) { const q = ((F - st(12)) * 0.03 + i * 0.25) % 1; const r = new THREE.Mesh(new THREE.TorusGeometry(0.5 + q * 2.6, 0.03, 6, 40), new THREE.MeshBasicMaterial({ color: "#bfe4ff", transparent: true, opacity: 0.6 * (1 - q), depthWrite: false, toneMapped: false })); r.position.set(-1.1, 1.9, 1.0); add(r); }
      put(LLORONA, -1.4, 0.4, ARMS.reach, wail, { lean: 0.05 });
      putP(HERO, walkGen({ ...scared, mouthScale: 1.4 }, F, st(12) + 4, -0.5, 3.8, Math.PI / 2, 8, 0.45, { lean: 0.35, tilt: -0.1 }, ARMS.flee));
    }
    gs.forEach((g) => W.chars.add(g)); W.siteLight(W.chars); invalidate();
    return () => { gs.forEach((g) => { W.chars.remove(g); disposeCharacter(g); }); ex.forEach((o) => o.parent?.remove(o)); };
  });
  return null;
};

// ---------------------------------------------------------------- captions and overlays
const FONT = `${ANTON}, Impact, 'Arial Black', sans-serif`;
const HOT = new Set(["HELP", "RUN", "LLORONA", "WEEPING", "RIVER", "WATER", "CHILDREN", "SUBSCRIBE", "ONE", "TWO", "DROWNED", "ICE", "WAIL", "CIHUACOATL", "COMMENT", "PARENT", "PARENTS"]);
const Captions: React.FC<{ F: number }> = ({ F }) => {
  const i = WORDS.findIndex((w) => F >= w.f0 && F < w.f1), w = i >= 0 ? WORDS[i] : null; if (!w) return null;
  const tx = w.t.replace(/[.,!?":;]/g, "").toUpperCase(), k = Math.min(1, (F - w.f0) / 4), sc = 1 + 0.28 * (1 - k) * (1 - k), hot = HOT.has(tx);
  return <div style={{ position: "absolute", left: 40, right: 40, bottom: 330, textAlign: "center", fontFamily: FONT, fontSize: hot ? 132 : 118, lineHeight: 1, color: hot ? "#ffd24a" : "#fff", transform: `scale(${sc})`, WebkitTextStroke: "10px #0a0a14", paintOrder: "stroke fill", whiteSpace: "nowrap" }}>{tx}</div>;
};
const Overlays: React.FC<{ F: number }> = ({ F }) => {
  const end = F >= TOTAL - 45, B = BLK[blockIndex(F)];
  const stl = { position: "absolute" as const, left: 40, right: 40, textAlign: "center" as const, fontFamily: FONT, lineHeight: 1.08, WebkitTextStroke: "7px #0a0a14", paintOrder: "stroke fill" as const, whiteSpace: "nowrap" as const };
  const dip = Math.max(F - B.f0 < 6 ? 1 - (F - B.f0) / 6 : 0, B.f1 - F < 4 ? (4 - (B.f1 - F)) / 4 : 0);
  const c1 = wordF(9, "one", st(9)), c2 = wordF(9, "two", c1 + 1), pop = (f0: number) => 1 + 0.5 * Math.pow(Math.max(0, 1 - (F - f0) / 5), 2);
  const sp = 1 + 0.25 * Math.max(0, 1 - (F - st(10)) / 6);
  return <>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(40,90,160,0.12), rgba(255,170,60,0.06))", mixBlendMode: "soft-light", pointerEvents: "none" }} />
    {F < en(1) + 6 && <div style={{ ...stl, top: 330, fontSize: 170, color: "#ffd24a", transform: `scale(${1 + 0.35 * (1 - Math.min(1, F / 6))}) rotate(-3deg)`, WebkitTextStroke: "12px #0a0a14" }}>HELP,<br />OR RUN?</div>}
    {F >= st(9) - 4 && F <= en(9) + 6 && <><div style={{ ...stl, top: 250, fontSize: 110, color: "#ffd24a" }}>COMMENT A NUMBER</div>
      {F >= c1 && <div style={{ ...stl, left: 60, right: "auto", top: 480, fontSize: 190, color: "#8fe9ff", transform: `scale(${pop(c1)})`, textAlign: "left" }}>1 HELP</div>}
      {F >= c2 && <div style={{ ...stl, right: 60, left: "auto", top: 700, fontSize: 190, color: "#ff5a4a", transform: `scale(${pop(c2)})`, textAlign: "right" }}>2 RUN</div>}</>}
    {F >= st(10) - 2 && F <= en(10) + 4 && <div style={{ ...stl, top: 190, fontSize: 60, color: "#ff3b3b", transform: `scale(${sp})` }}>SUBSCRIBE OR SHE TAKES YOU</div>}
    {(B.id === "help" || B.id === "run") && <div style={{ ...stl, top: 150, fontSize: 70, color: "#ffd24a" }}>OUR TWIST, NOT FOLKLORE</div>}
    {B.id === "river2" && !end && <div style={{ ...stl, top: 150, fontSize: 100, color: "#ffd24a" }}>HELP, OR RUN?</div>}
    {end && <><div style={{ ...stl, top: 140, fontSize: 70, color: "#fff" }}>Subscribe, and comment</div><div style={{ ...stl, top: 225, fontSize: 70, color: "#ffd24a" }}>who you want next.</div></>}
    {dip > 0 && <AbsoluteFill style={{ background: "#04080c", opacity: dip }} />}</>;
};
export const LlStory: React.FC<{ noCaptions?: boolean; map?: MapItem[] }> = ({ noCaptions, map }) => {
  const { width, height } = useVideoConfig(), cf = useCurrentFrame(), F = (map ? map[Math.min(cf, map.length - 1)] : { F: cf }).F;
  return (
  <AbsoluteFill style={{ backgroundColor: "#070d1e" }}>
    <ThreeCanvas width={width} height={height} shadows gl={{ antialias: true, stencil: false }} camera={{ fov: 46, near: 0.05, far: 200 }}><Inner F={F} /></ThreeCanvas>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 75% 65% at 50% 50%, rgba(0,0,0,0) 42%, rgba(4,8,20,0.72) 100%)", pointerEvents: "none" }} />
    {!noCaptions && <><Captions F={F} /><Overlays F={F} /></>}
  </AbsoluteFill>); };
export { TOTAL };
