// Bloody Mary Short · ACTING: every pose and prop is a pure function of the frame. Metres in the world.
import { local, type V3, type Pose3, type Face } from "../../kit/character/skeleton";
import { ramp, mix } from "../../kit/character/motion";
import { stand } from "./pose";
import { HERO, MARY, FRIEND_A, FRIEND_B } from "./cast";
import { WORDS, SENT } from "./words";
import type { S } from "./world";

const rest = (c: V3) => ({ R: local(c, 0, 0.62, -0.1, 0.1), L: local(c, 0, -0.62, -0.1, 0.1) });
const hold = (c: V3) => ({ R: local(c, 0, 0.62, -0.1, 0.1), L: local(c, 0, -0.65, 0.6, 0.5) });
const up = (c: V3) => ({ R: local(c, 0, 0.7, 1.7, 0.2), L: local(c, 0, -0.7, 1.7, 0.2) });
const s0 = (n: number) => SENT[n - 1][0], s1 = (n: number) => SENT[n - 1][1];
const kw = (t: string) => WORDS.find((w) => w.t.toLowerCase().startsWith(t))!;
export const SCRATCH = kw("scratch").f0, PULL = kw("pulls").f0, BLINK = kw("blinks").f0, RUN = kw("run").f0, BEHIND = kw("behind").f0;
const CHANT = WORDS.filter((w) => w.f0 >= s0(4) && w.f1 <= s1(4) + 1).map((w) => [w.f0, w.f1]);

export const heroAt = (F: number): { x: number; z: number; show: boolean; arms: (c: V3) => ReturnType<typeof rest>; walk: boolean } => {
  if (F < s0(3)) return { x: -0.35, z: 0.5, show: true, arms: hold, walk: false };
  if (F < s1(3)) { const t = ramp(F, s0(3) + 20, s1(3) - 10); return { x: mix(-0.2, -0.4, t), z: mix(0.3, 0.45, t), show: true, arms: hold, walk: t > 0 && t < 1 }; }
  if (F < s0(9) - 6) return { x: -0.4, z: 0.45, show: true, arms: F >= SCRATCH - 4 && F < s0(12) ? (c: V3) => ({ R: local(c, 0, 0.7, 0.9, 0.3), L: local(c, 0, -0.65, 0.6, 0.5) }) : hold, walk: false };
  if (F < s0(9)) return { x: -0.4, z: 0.45, show: false, arms: hold, walk: false };
  if (F < s0(11)) return { x: 0, z: 0, show: false, arms: hold, walk: false };
  if (F < s0(12)) return { x: -0.4, z: 0.45, show: true, arms: F >= SCRATCH - 4 ? (c: V3) => ({ R: local(c, 0, 0.7, 0.9, 0.3), L: local(c, 0, -0.65, 0.6, 0.5) }) : hold, walk: false };
  if (F < s0(13)) { const t = ramp(F, PULL + 6, s1(12) - 6); return { x: mix(-0.4, 0.0, t), z: mix(0.45, -3.2, t), show: true, arms: up, walk: false }; }
  if (F < s0(16) - 6) return { x: -0.2, z: 0.4, show: F >= s0(13) + 6 || F < s0(13) ? true : true, arms: hold, walk: false };
  if (F < s0(17) - 6) { const t = ramp(F, RUN, s1(16) - 4); return { x: mix(-0.2, 2.0, t * t), z: mix(0.4, 1.3, t), show: true, arms: t > 0 ? (c: V3) => ({ R: local(c, 0, 0.7, 0.6, -0.3), L: local(c, 0, -0.7, 0.6, -0.3) }) : hold, walk: t > 0 && t < 1 }; }
  return { x: -0.1, z: 0.5, show: true, arms: hold, walk: false };
};
export const friendX = (F: number, i: 0 | 1) => mix(i ? 1.65 : 1.1, 3.0, ramp(F, s0(3) + 4, s0(3) + 70));
const scared = { ...HERO.face, eyes: "O" as const, mouth: "o" as const };
const talkFace = (F: number): Face => (CHANT.some(([a, b]) => F >= a && F < b) ? { ...scared, mouth: "o", mouthScale: 1.3 } : { ...scared, mouth: "line" });
const closed = (b: number, F: number) => F >= b && F < b + 7;
export const heroFace = (F: number): Face => {
  if (F >= s0(4) && F < s1(4) + 1) return talkFace(F);
  if (F >= s0(15) && closed(BLINK + 6, F)) return { ...scared, eyes: "line" };
  if (F >= s0(17)) return { ...scared, mouth: "o", mouthScale: 0.7 };
  return scared;
};
export const heroPose = (F: number): Pose3 | null => {
  const h = heroAt(F); if (!h.show) return null;
  const panic = F >= PULL && F < s0(13);
  return stand(F, heroFace(F), h.x, h.z, 0, h.arms, { tilt: -0.05, hipsUp: h.walk ? 0.035 * Math.abs(Math.sin(F * 0.4)) : 0, shake: panic ? 0.5 : F >= s0(15) && F < s0(16) ? 0.18 : 0, lean: h.walk ? -0.08 : 0.04 });
};
/** the two friends: at the door for sentence 2, then they leave; FRIEND_B returns for the old story (sentences 9-10), walking backwards with a candle */
export const friendPose = (F: number, i: 0 | 1): Pose3 | null => {
  if (F >= s0(2) - 6 && F < s0(3) + 80) { const x = friendX(F, i); if (x > 2.8) return null; const giggle = Math.abs(Math.sin(F * 0.5)) * 0.04; return stand(F, i ? FRIEND_B.face : FRIEND_A.face, x, i ? 0.15 : -0.1, 0, rest, { hipsUp: giggle, tilt: 0.05 }); }
  if (i === 1 && F >= s0(9) - 6 && F < s0(11)) { const t = ramp(F, s0(9), s1(10) - 10); return stand(F, { ...FRIEND_B.face, mouth: "smile" }, mix(1.4, -0.3, t), mix(-0.4, 0.2, t), Math.PI * 0.0, hold, { hipsUp: 0.03 * Math.abs(Math.sin(F * 0.3)), lean: 0.05 }); }
  return null;
};
export const friendCandle = (F: number): [number, number, number] | null => { const p = F >= s0(9) - 6 && F < s0(11) ? ramp(F, s0(9), s1(10) - 10) : -1; return p < 0 ? null : [mix(1.4, -0.3, p) + 0.32, 0.98, mix(-0.4, 0.2, p) + 0.2]; };

/** Mary in the glass (reflection group, local units): far in the corner, then step by step up to the glass */
export const maryRefl = (F: number): { x: number; z: number; show: boolean; face: Face; arm: boolean } => {
  const hx = heroAt(Math.min(F, s0(9) - 8)).x, rx = (F < s0(15) ? -0.4 : -0.2) * 0.8 / 0.42;
  const ox = rx + 0.9;
  const base = { ...MARY.face, mouth: "line" as const };
  if (F >= s0(1) + 70 && F < s1(1)) return { x: ox, z: -2.4, show: true, face: base, arm: false };
  if (F >= s0(5) && F < s0(9) - 6) { const t = ramp(F, s0(5) + 18, s0(6) + 40); return { x: ox, z: mix(-2.4, -0.4, t), show: true, face: base, arm: false }; }
  if (F >= s0(11) && F < s0(13)) { const t = ramp(F, s0(11), SCRATCH); return { x: mix(ox, rx + 0.3, t), z: mix(-0.4, 1.7, t), show: true, face: { ...base, mouth: "smile" as const }, arm: F >= SCRATCH - 8 }; }
  if (F >= BLINK + 20 && F < s0(17) - 6) { const t = ramp(F, RUN - 4, s1(16)); return { x: rx + 0.95, z: mix(-2.4, -0.2, t), show: true, face: { ...base, mouth: F >= RUN + 10 ? ("smile" as const) : ("line" as const) }, arm: false }; }
  return { x: 0, z: 0, show: false, face: base, arm: false };
};
export const reflHero = (F: number): { show: boolean; face: Face; x: number } => {
  const x = (F < s0(15) ? -0.4 : -0.2) * 0.8 / 0.42;
  const frozen = F >= s0(16) && F < s0(17) - 6;
  const show = (F >= s0(1) && F < s0(9) - 6) || (F >= s0(11) && F < PULL + 8) || (F >= s0(13) && F < s0(17) - 6);
  let face: Face = heroFace(frozen ? s0(16) - 1 : F);
  if (F >= s0(15) && F < s0(17) - 6) face = closed(BLINK + 20, F) ? { ...scared, eyes: "line" } : { ...scared, eyes: "O" };   // the reflection blinks a second late
  return { show, face, x };
};
export const maryReal = (F: number): Pose3 | null => {
  if (F < s0(17) - 6) return null; const t = ramp(F, s0(17) - 6, s1(18));
  return stand(F, { ...MARY.face, mouth: F >= s0(18) ? "smile" : "line" }, -0.1 + 0.3, mix(-2.0, -1.0, t), 0, (c: V3) => ({ R: local(c, 0, 0.7, 1.2, 0.5), L: local(c, 0, -0.7, 1.2, 0.5) }), { lean: 0.08, hipsUp: 0.015 * Math.sin(F * 0.12) });
};
export const worldState = (F: number): S => {
  const h = heroAt(F), fc = friendCandle(F);
  const fog = F < s0(4) ? 0.05 : F < s0(6) ? mix(0.05, 0.36, ramp(F, s0(4), s1(5))) : F < s0(9) ? 0.36 : F < s0(11) ? 0.06 : F < s0(13) ? 0.4 : F < s0(15) ? 0.1 : 0.4;
  const dread = F < s0(1) + 70 ? 0.3 : F < s0(5) ? 0.4 : F < s0(9) - 6 ? 1 : F < s0(11) ? 0 : F < s0(13) ? 1 : F < s0(15) ? 0 : 1;
  const shiver = F >= s0(15) && F < s0(16) ? 0.4 + 0.25 * Math.sin(F * 1.7) : 1;
  const cd: [number, number, number] = fc ?? [h.x + 0.32, 0.98, h.z + 0.2];
  const hv = F >= SCRATCH - 6 && F < s0(12) + 40, k = ramp(F, SCRATCH - 6, SCRATCH + 4);
  return { candleAt: cd, fog, flicker: shiver, dread, hand: { vis: hv, x: mix(0.15, -0.35, k), y: mix(1.5, 1.35, k), k: mix(0.7, 1.5, k), splay: k } };
};
export const flashAt = (F: number): number => (F >= SCRATCH + 2 && F < SCRATCH + 16 ? 0.85 * (1 - (F - SCRATCH - 2) / 14) : F >= s0(17) && F < s0(17) + 10 ? 0.35 * (1 - (F - s0(17)) / 10) : 0);
