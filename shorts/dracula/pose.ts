// Dracula Short · POSES as pure functions of the frame. D units, group space. (still-stage: standing poses only)
import { local, DIM, type Pose3, type V3, type Face } from "../../kit/character/skeleton";
import { blinkAt } from "../../kit/character/motion";
import type { Style3 } from "../../kit/character/build";
import { YOU, BROTHER, GENTLEMAN } from "./cast";
import { OFFSET, DOOR, HALL, m2D, type Place } from "./layout";
const FREE_TOE = 0.45, FREE_TOE_LIFT = DIM.foot * Math.sin(FREE_TOE);
const dl = (turn: number, right: number, up: number, front: number): V3 => local([0, 0, 0], turn, right, up, front);
type Arms = { R: V3; L: V3 };
/** a standing person at world (x, z) metres on a surface `lift` metres high, facing `turn`, arms given in local (right, up, front) D relative to the hips */
export function stand(f: number, base: Face, x: number, z: number, turn: number, arms: (c: V3) => Arms, o: { lean?: number; tilt?: number; shake?: number; blink?: [number, number]; hipsUp?: number; lift?: number } = {}): Pose3 {
  const g = turn, at: [number, number] = [m2D(x), m2D(z)], w = 1 as const, sh = (o.shake ?? 0) * Math.sin(f * 1.4), lift = m2D(o.lift ?? 0);
  const c = local([at[0], 1.21 + lift + (o.hipsUp ?? 0) + 0.02 * Math.abs(sh), at[1]], g, 0.1 * w, 0, 0), floor: V3 = [at[0], 0.034 + lift, at[1]];
  const support = { p: local(floor, g, 0.3 * w, 0, 0), heading: g - 0.5 * w }, free = { p: local(floor, g, -(0.36 + 0.12) * w, FREE_TOE_LIFT, 0.22), heading: g + 0.5 * w, toe: FREE_TOE };
  const a = arms(c);
  return { hips: c, turn: g, lean: [0, o.lean ?? 0.04], bend: [0, 0.04 + 0.008 * Math.sin(f * 0.2)], head: { turn: 0, tilt: (o.tilt ?? 0) + 0.12 * sh, dy: 0 },
    footR: support, footL: free, kneePoleR: dl(g, 0.9, 0, 0.45), kneePoleL: dl(g, -0.25, 0, 1), handR: a.R, handL: a.L, elbowPoleR: dl(g, 1, -0.2, -0.3), elbowPoleL: dl(g, -1, -0.2, -0.3),
    face: { ...base, blink: blinkAt(f, o.blink ?? [26, 58]) } };
}
const relaxed = (turn: number) => (c: V3): Arms => ({ R: local(c, turn, 0.62, -0.1, 0.1), L: local(c, turn, -0.62, -0.1, 0.1) });
import { ramp, mix3, stepWalk, talk, MOUTHS, type StepPlan } from "../../kit/character/motion";
import { SENT, WORDS } from "./words";
/** the sentence number (1..21) that F is in, or just after */
export const sNo = (F: number) => { let n = 1; for (const s of SENT) if (F >= s.f0 - 4) n = s.n; return n; };
export const KNOCK = [340, 356, 372], KNOCK2 = [1856, 1868, 1880];
const flinch = (F: number, ks: number[]) => ks.reduce((a, k) => a + (F >= k ? Math.exp(-(F - k) / 5) : 0), 0);
const speak = (F: number, face: Face, n: number, drop = 0): Face => { const s = SENT[n - 1], tk = talk(F, WORDS.slice(s.i0, s.i1 + 1 - drop)); return tk.talking ? { ...face, mouth: "talk", talk: tk.mouth } : face; };
const handsDown = (turn: number) => (c: V3): Arms => ({ R: local(c, turn, 0.62, -0.1, 0.1), L: local(c, turn, -0.62, -0.1, 0.1) });
const FEAR = (b: Face): Face => ({ ...b, eyes: "O", mouth: "o", lid: 0, mouthScale: 1.1, brows: { ang: 0.35, height: 0.1 } });
export const GENT_WALK: StepPlan = { f0: 1610, origin: [m2D(0), m2D(DOOR.z - 0.4)], heading: 0, L: 0.715, width: 0.17, steps: 5, height: 1.21, drop: 0.12 };

export const doorState = (F: number, bi: number) => ({
  open: bi === 5 ? 1.75 * ramp(F, 1488, 1548) : 0, lamp: bi === 6 ? 1 - ramp(F, 1826, 1838) : 1,
  glowStep: bi === 4 ? ramp(F, 1097, 1112) * (1 - ramp(F, 1285, 1302)) * (0.78 + 0.22 * Math.sin(F * 0.32)) : 0,
  glowHall: bi === 5 ? ramp(F, 1612, 1622) * (1 - ramp(F, 1640, 1662)) : 0 });

const you = (F: number, bi: number): Pose3 | null => {
  const s = sNo(F), worried: Face = { ...YOU.face, lid: 0.1 };
  if (bi <= 3) {
    const x = -0.3, z = DOOR.z + 0.5, fl = s === 3 ? Math.min(1, flinch(F, KNOCK)) : 0;
    let face: Face = fl > 0.25 ? FEAR(worried) : s >= 6 && s <= 7 ? { ...FEAR(worried), mouth: "line", mouthScale: 0.9 } : s === 8 ? { ...worried, mouth: "smile", mouthScale: 0.8 } : worried;
    const hand = ramp(F, 562, 600) * (1 - ramp(F, 790, 810)), tremble = s >= 6 && s <= 7 ? 0.5 : 0;
    const p = stand(F, face, x, z, 0.04, (c) => ({ R: mix3(local(c, 0.04, 0.62, -0.1, 0.1), local(c, 0, -0.15, 0.8, -0.75), hand), L: local(c, 0.04, -0.62, -0.1, 0.1) }), { tilt: -0.05 - 0.2 * fl, shake: tremble, hipsUp: 0.05 * fl });
    return s === 4 ? { ...p, head: { ...(p.head ?? {}), turn: 0.3 * Math.sin(F * 0.3), tilt: 0, dy: 0 } } : p;
  }
  if (bi === 5) { const sn = s, face: Face = sn <= 15 ? { ...YOU.face, mouth: "smile", mouthScale: 0.9, lid: 0 } : sn <= 17 ? { ...YOU.face, eyes: "moon", lid: 0, mouth: "line", brows: { ang: 0.3, height: 0.1 } } : FEAR(YOU.face);
    return stand(F, face, 1.0, -1.4, -0.05, handsDown(-0.05), { shake: sn >= 18 ? 0.8 : 0, tilt: 0.04 }); }
  return null;
};
const brother = (F: number, bi: number): Pose3 | null => {
  const s = sNo(F), base: Face = { ...BROTHER.face, lid: 0 };
  if (bi <= 3) { const laugh = s === 4 || (s === 5 && F < 575), ha = Math.floor(F / 5) % 2 ? "A" : "O";
    const face: Face = laugh ? { ...base, mouth: "talk", talk: MOUTHS[ha] } : base;
    return stand(F, face, 0.95, -1.35, -0.05, (c) => ({ R: local(c, -0.05, 0.62, laugh ? 0.4 : -0.1, 0.1), L: local(c, -0.05, -0.62, laugh ? 0.5 : -0.1, 0.2) }), { shake: laugh ? 1 : 0, tilt: laugh ? 0.12 : 0, blink: [26, 70] }); }
  if (bi === 5) { const hx = -0.85, z = DOOR.z + 0.4, reach = ramp(F, 1468, 1490) * (1 - ramp(F, 1552, 1570)), wave = ramp(F, 1545, 1560) * (1 - ramp(F, 1600, 1615));
    let face: Face = s === 17 ? speak(F, { ...base, mouth: "smile" }, 17, 2) : s >= 18 ? FEAR(base) : { ...base, mouth: "smile" };
    return stand(F, face, hx, z, 0.08, (c) => ({ R: mix3(local(c, 0.08, 0.62, -0.1, 0.1), local(c, 0, 0.9, 0.85, -0.5), reach), L: mix3(local(c, 0.08, -0.62, -0.1, 0.1), local(c, 0, -0.95, 0.5 + 0.2 * Math.sin(F * 0.5), 0.5), wave) }), { shake: s >= 18 ? 0.8 : 0, tilt: 0.05 }); }
  return null;
};
const gentleman = (F: number, bi: number): Pose3 | null => {
  const s = sNo(F);
  if (bi === 4) { const touch = ramp(F, 1105, 1122) * (1 - ramp(F, 1260, 1285)), face: Face = s >= 12 && s <= 13 ? { ...GENTLEMAN.face, mouth: "line", lid: 0.2, mouthScale: 0.7, brows: { ang: 0.35, height: 0.02 } } : GENTLEMAN.face;
    return stand(F, face, 30, DOOR.z + 0.55, 0, (c) => ({ R: mix3(local(c, 0, 0.5, 0.35, 0.3), local(c, 0, 0.18, 0.95, -0.7), touch), L: local(c, 0, -0.62, -0.1, 0.1) }), { lift: 0.16, tilt: 0.1 + 0.1 * touch, lean: 0.02 }); }
  if (bi === 5) { const w = stepWalk(GENT_WALK, F), sw = 0.28 * w.forwardR;
    return { hips: w.hips, turn: 0, lean: [0, 0.04 * w.env], footR: w.footR, footL: w.footL, handR: local(w.hips, 0, 0.5, 0.3, 0.12 - sw), handL: local(w.hips, 0, -0.5, 0.3, 0.12 + sw),
      elbowPoleR: dl(0, 1, -0.3, -0.4), elbowPoleL: dl(0, -1, -0.3, -0.4), kneePoleR: dl(0, 0.2, 0, 1), kneePoleL: dl(0, -0.2, 0, 1), head: { turn: 0, tilt: 0.1, dy: 0 }, face: { ...GENTLEMAN.face, mouth: "smile", mouthScale: 1.0, blink: blinkAt(F, [30, 90]) } }; }
  return null;
};
/** the cast of a place at frame F (bi = which block is being drawn) */
export const castAt = (F: number, place: Place, bi: number): { pose: Pose3; style: Style3 }[] => {
  const out: { pose: Pose3; style: Style3 }[] = [], y = you(F, bi), b = brother(F, bi), g = gentleman(F, bi);
  if (place === "hall") { if (y) out.push({ pose: y, style: YOU.style }); if (b) out.push({ pose: b, style: BROTHER.style }); if (g) out.push({ pose: g, style: GENTLEMAN.style }); }
  if (place === "step" && g) out.push({ pose: g, style: GENTLEMAN.style });
  return out;
};
