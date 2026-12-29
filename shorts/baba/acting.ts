// Baba Yaga Short · ACTING: every pose and prop is a pure function of the frame. Metres in the world.
import { local, type V3, type Pose3, type Face } from "../../kit/character/skeleton";
import { ramp, mix } from "../../kit/character/motion";
import { stand } from "./pose";
import { HERO, BABA, WHITE, RED, BLACK } from "./cast";
import { WORDS, SENT, TOTAL } from "./words";
import { FENCE } from "./layout";
import type { S, R } from "./world";

export const st = (n: number) => (n <= 1 ? 0 : n > 11 ? TOTAL + 1 : SENT[n - 1][0] - 6);   // first frame of the block for sentence n
export const inS = (F: number, n: number) => F >= st(n) && F < st(n + 1);
const s0 = (n: number) => SENT[n - 1][0], s1 = (n: number) => SENT[n - 1][1];
const kw = (p: string, min = 0) => WORDS.find((w) => w.f0 >= min && w.t.toLowerCase().replace(/[^a-z]/g, "").startsWith(p))!;
export const W2 = { white: kw("white", s0(2)).f0, red: kw("red", s0(2)).f0, black: kw("black", s0(2)).f0 };
export const W5 = { slavic: kw("slavic", s0(5)).f0, iron: kw("iron", s0(5)).f0, hooked: kw("hooked", s0(5)).f0, mortar: kw("mortar", s0(5)).f0 };
export const W4 = { one: kw("one", s0(3)).f0, two: kw("two", s0(3)).f0, three: kw("three", s0(3)).f0 };
export const EATS = kw("eats", s0(7)).f0, HOOVES = kw("hooves", s0(8)).f0, TURN = kw("turn", s0(9)).f0, ALREADY = kw("already", s0(9)).f0, SPINS = kw("spins", s0(10)).f0, SWINGS = kw("swings", s0(10)).f0;
export const LINE = [-2.3, 0.0, 2.3];
const pop = (F: number, f0: number) => (F >= f0 && F < f0 + 14 ? 0.2 * Math.sin((Math.PI * (F - f0)) / 14) : 0);
const holdArms = (c: V3) => ({ R: local(c, 0, 0.5, 0.2, 0.6), L: local(c, 0, -0.5, 0.2, 0.6) });
const pockets = (c: V3) => ({ R: local(c, 0, 0.45, -0.25, 0.35), L: local(c, 0, -0.45, -0.25, 0.35) });
const demand = (c: V3) => ({ R: local(c, 0, 0.55, 0.45, 1.0), L: local(c, 0, -0.62, -0.2, 0.1) });
const up = (c: V3) => ({ R: local(c, 0, 0.7, 1.5, 0.3), L: local(c, 0, -0.7, 1.5, 0.3) });

export const riderState = (F: number, i: number): R => {
  const idle = 0.02 * Math.sin(F * 0.15 + i);
  let r: R = { x: LINE[i], z: -0.9, y: idle, vis: true, ry: 0, gait: F * 0.12, amp: 0.04 };
  if (inS(F, 5) || inS(F, 6) || inS(F, 7) || inS(F, 10)) r.vis = false;
  if (inS(F, 2)) r.y += i === 0 ? pop(F, W2.white) : i === 1 ? pop(F, W2.red) : pop(F, W2.black);
  if (inS(F, 8)) { r.vis = i === 2; r.x = mix(-6, 0.9, ramp(F, s0(8) - 4, s1(8) - 12)); r.z = -1.3; r.y = 0.12 * Math.abs(Math.sin(F * 0.8)); r.gait = F * 0.8; r.amp = ramp(F, s1(8) - 12, s1(8) - 4) < 1 ? 0.7 : 0.15; }
  if (inS(F, 9)) { r.vis = i === 2; r.x = 0.6; r.z = 1.7; r.y = 0.02 * Math.sin(F * 0.3); }
  return r;
};
export const riderPose = (F: number, i: number): Pose3 | null => {
  const r = riderState(F, i); if (!r.vis) return null; const cm = [WHITE, RED, BLACK][i];
  const lean = i === 2 && (inS(F, 4) || inS(F, 9)) ? 0.35 * ramp(F, st(inS(F, 4) ? 4 : 9), st(inS(F, 4) ? 4 : 9) + 30) : 0.04;
  return stand(F, cm.face, r.x, r.z, 0, holdArms, { lift: 0.22 + Math.max(0, r.y), lean, tilt: i === 2 && inS(F, 4) ? 0.12 : 0 });
};
export const heroPose = (F: number): Pose3 | null => {
  if (inS(F, 2) || inS(F, 5) || inS(F, 6)) return null;
  const scared = inS(F, 8) || inS(F, 9) || F >= EATS - 4 && inS(F, 7);
  const face: Face = { ...HERO.face, eyes: "O", mouth: "o" };
  let x = -0.2, z = 5.5; if (inS(F, 7)) { x = -0.1; z = 1.3; } if (inS(F, 8)) { x = -0.5; z = 1.0; } if (inS(F, 9)) { x = -0.6; z = 1.0; } if (inS(F, 10)) { x = -0.3; z = 0.8; }
  const arms = inS(F, 7) && F >= EATS - 4 ? up : inS(F, 9) ? up : pockets;
  return stand(F, face, x, z, 0, arms, { tilt: -0.05, shake: scared ? 0.35 : 0 });
};
export const babaPose = (F: number): Pose3 | null => {
  if (!inS(F, 5) && !inS(F, 7)) return null; const t = inS(F, 5) ? 0 : ramp(F, EATS - 6, EATS + 10), back = ramp(F, EATS + 30, EATS + 50);
  const x = mix(0.9, 0.9, t), z = mix(FENCE.z + 0.9, 0.3, t), lean = 0.3 + 0.2 * t;
  const face: Face = { ...BABA.face, mouth: F >= EATS - 2 && F < EATS + 40 ? ("o" as const) : ("smile" as const), mouthScale: F >= EATS - 2 && F < EATS + 40 ? 2.2 : 1.4 };
  return stand(F, face, x, z, 0, demand, { lean, tilt: 0.16, bendX: 0.15, shake: F >= EATS && F < EATS + 30 ? 0.3 : 0 + back * 0 });
};
export const worldState = (F: number): S => {
  const sp = ramp(F, SPINS - 4, SWINGS - 4);
  return { flicker: inS(F, 10) && F >= SWINGS ? 0.8 : 1, riders: [0, 1, 2].map((i) => riderState(F, i)),
    hutY: inS(F, 6) ? 0.1 * Math.abs(Math.sin(F * 0.28)) : 0, hutSway: inS(F, 6) ? 0.03 * Math.sin(F * 0.28) : 0, hutGait: F * 0.28, hutAmp: inS(F, 6) ? 0.45 : inS(F, 10) && F < SWINGS ? 0.25 : 0, hutRot: inS(F, 10) ? Math.PI * 2 * sp : 0, flare: inS(F, 10) ? ramp(F, SWINGS - 2, SWINGS + 14) : 0 };
};
export const flashAt = (F: number): number => (F >= HOOVES && F < HOOVES + 8 ? 0.3 * (1 - (F - HOOVES) / 8) : F >= ALREADY && F < ALREADY + 12 ? 0.8 * (1 - (F - ALREADY) / 12) : F >= SWINGS && F < SWINGS + 10 ? 0.5 * (1 - (F - SWINGS) / 10) : 0);
export const shakeAt = (F: number): number => (inS(F, 8) ? 0.02 + 0.07 * ramp(F, s0(8), s1(8) + 10) : F >= ALREADY && F < ALREADY + 18 ? 0.08 * Math.exp(-(F - ALREADY) / 7) : F >= EATS && F < EATS + 14 ? 0.05 : F < 12 ? 0.04 * (1 - F / 12) : 0);
