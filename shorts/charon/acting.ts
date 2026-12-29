// Charon Short · ACTING: every pose and prop is a pure function of the frame. Metres in the world.
import { local, type V3, type Pose3, type Face } from "../../kit/character/skeleton";
import { ramp, mix } from "../../kit/character/motion";
import { stand } from "./pose";
import { HERO, CHARON, SOUL, STRONG, MAN } from "./cast";
import { WORDS, SENT } from "./words";
import { BOAT } from "./layout";
import type { S } from "./world";

const s0 = (n: number) => SENT[n - 1][0], s1 = (n: number) => SENT[n - 1][1];
const kw = (p: string, min = 0) => WORDS.find((w) => w.f0 >= min && w.t.toLowerCase().startsWith(p))!;
export const OBOL = kw("obol").f0, HIT = kw("beat").f0, BUMP = kw("bumps").f0, MOUTH2 = kw("mouth", s0(15)).f0, TURN = kw("turn", s0(16)).f0;
export const fly = (F: number) => F >= s0(10) - 6 && F < s0(14) - 6;      // the story cut-aways (10-13) play without you
const demand = (c: V3) => ({ R: local(c, 0, 0.55, 0.45, 1.0), L: local(c, 0, -0.62, -0.2, 0.1) });
const rest = (c: V3) => ({ R: local(c, 0, 0.62, -0.1, 0.1), L: local(c, 0, -0.62, -0.1, 0.1) });
export const boatAt = (F: number) => { const t = ramp(F, BUMP - 4, BUMP + 8), sh = F >= BUMP && F < BUMP + 16 ? 0.05 * Math.sin(F * 2.2) * (1 - (F - BUMP) / 16) : 0; return { x: BOAT.x + sh, z: mix(BOAT.z, -1.95, t) }; };
const cpos = (F: number) => { const b = boatAt(F); return { x: b.x - 0.15, z: b.z + 0.2 }; };
export const heroXZ = { x: 0.0, z: 0.35 };

export const charonPose = (F: number): Pose3 => {
  const c = cpos(F), hit = ramp(F, HIT, HIT + 14) - ramp(F, HIT + 45, HIT + 75), shake = F >= HIT && F < HIT + 40 ? 0.5 : 0;
  const lean = -0.05 - 1.05 * hit + (F >= s0(12) && F < s1(12) + 10 ? 0.12 * ramp(F, s0(12), s0(12) + 25) : 0) + (F >= BUMP ? 0.18 * ramp(F, BUMP, BUMP + 20) : 0) + (F >= s0(17) ? 0.15 * ramp(F, s0(17), s0(17) + 20) : 0);
  const face: Face = { ...CHARON.face, mouth: F >= s0(12) && F < s0(13) ? ("smile" as const) : F >= BUMP || F >= s0(17) ? ("smile" as const) : ("line" as const) };
  const arms = fly(F) && F >= HIT && F < HIT + 60 ? (c2: V3) => ({ R: local(c2, 0, 0.7, 1.7, 0.2), L: local(c2, 0, -0.7, 1.7, 0.2) }) : F >= s0(13) && F < s1(13) ? (c2: V3) => ({ R: local(c2, 0, 0.5, 0.2, 0.8), L: local(c2, 0, -0.5, 0.2, 0.8) }) : demand;
  return stand(F, face, c.x, c.z, 0, arms, { lift: 0.55, lean, shake, tilt: F >= s0(13) && F < s1(13) ? 0.35 : 0, hipsUp: 0.01 * Math.sin(F * 0.09) });
};
export const heroPose = (F: number): Pose3 | null => {
  if (fly(F) || F < s0(2) - 4) return null;
  const pat = F >= s0(5) && F < s1(7), side = Math.sin(F * 0.5) > 0;
  const arms = F >= MOUTH2 - 4 && F < s1(15) + 10 ? (c: V3) => ({ R: local(c, 0, 0.25, 0.75, 0.75), L: local(c, 0, -0.45, -0.25, 0.35) }) : pat ? (c: V3) => ({ R: side ? local(c, 0, 0.45, -0.35, 0.45) : local(c, 0, 0.62, -0.1, 0.1), L: side ? local(c, 0, -0.62, -0.1, 0.1) : local(c, 0, -0.45, -0.35, 0.45) }) : (c: V3) => ({ R: local(c, 0, 0.45, -0.25, 0.35), L: local(c, 0, -0.45, -0.25, 0.35) });
  const face: Face = { ...HERO.face, eyes: "O", mouth: F >= s0(15) && F < s0(16) ? ("line" as const) : ("o" as const) };
  return stand(F, face, heroXZ.x, heroXZ.z, 0, arms, { tilt: -0.05, shake: F >= TURN ? 0.12 : 0 });
};
export const soulPose = (F: number, i: number): Pose3 | null => {
  const a = F >= s0(9) - 6 && F < s0(10) - 6, b = F >= s0(16) - 6;
  if (!a && !b) return null;
  const X = a ? [-2.3, -1.4, -0.4, 0.7, 1.8][i] : [-1.0, -0.5, 0.55, 1.0, 9][i], z = a ? -0.9 : -1.15 - 0.1 * (i % 2); if (!a && i > 3) return null;
  const face: Face = { ...SOUL(i).face, eyes: b && F >= TURN ? ("blank" as const) : ("line" as const), mouth: "line" };
  return stand(F, face, X, z, 0, rest, { hipsUp: 0.012 * Math.sin(F * 0.08 + i), tilt: b && F >= TURN ? 0.18 * (i % 2 ? 1 : -1) : 0.1 });
};
export const strongPose = (F: number): Pose3 | null => {
  if (F < s0(10) - 6 || F >= s1(10) + 20) return null; const c = cpos(F), x = mix(c.x - 2.2, c.x - 0.85, ramp(F, s0(10), HIT - 6)), up = ramp(F, HIT - 10, HIT + 6);
  return stand(F, STRONG.face, x, c.z + 0.1, 0, (cc: V3) => ({ R: local(cc, 0, 0.7, mix(0.2, 1.8, up), 0.4), L: local(cc, 0, -0.7, mix(0.2, 1.8, up), 0.4) }), { lift: 0.55, lean: -0.05 + 0.15 * up, shake: F >= HIT ? 0.4 : 0 });
};
export const manPose = (F: number): Pose3 | null => {
  if (F < s0(11) - 6 || F >= s0(12)) return null; const w = Math.sin(F * 0.45);
  return stand(F, MAN.face, -0.15, -0.35, 0, (c: V3) => ({ R: local(c, 0, 0.7, 1.2 + 0.5 * w, 0.5), L: local(c, 0, -0.7, 1.2 - 0.5 * w, 0.5) }), { hipsUp: 0.04 * Math.abs(w), shake: 0.4, lean: 0.12 });
};
export const worldState = (F: number): S => {
  const c = cpos(F), b = boatAt(F), co = F >= OBOL - 4 && F < s1(8) + 24;
  const hit = ramp(F, HIT - 6, HIT + 6) - ramp(F, HIT + 6, HIT + 40);
  return { flicker: F >= s0(16) ? 0.55 + 0.25 * Math.sin(F * 1.6) : 1, boat: b, poleRot: 1.0 * hit,
    coin: { vis: co, x: c.x + 0.3, y: 1.45 + 0.04 * Math.sin(F * 0.3), z: c.z + 0.55, spin: F * 0.35 },
    chain: { vis: F >= s0(13) && F < s1(13), x: c.x + 0.33, y: 1.4, z: c.z + 0.3 } };
};
export const flashAt = (F: number): number => (F >= HIT && F < HIT + 12 ? 0.8 * (1 - (F - HIT) / 12) : F >= BUMP && F < BUMP + 8 ? 0.35 * (1 - (F - BUMP) / 8) : 0);
export const shakeAt = (F: number): number => (F >= HIT && F < HIT + 20 ? 0.08 * Math.exp(-(F - HIT) / 7) : F >= BUMP && F < BUMP + 18 ? 0.07 * Math.exp(-(F - BUMP) / 6) : F >= 0 && F < 14 ? 0.05 * (1 - F / 14) : 0);
