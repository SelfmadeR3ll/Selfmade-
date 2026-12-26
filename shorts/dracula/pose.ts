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
/** the stills: a hand on the latch / a laugh in the hall, the gentleman waiting on the step */
export const stillCast = (place: Place, f = 20): { pose: Pose3; style: Style3 }[] => {
  const X = OFFSET[place];
  if (place === "hall") return [
    { pose: stand(f, { ...YOU.face, mouth: "line", lid: 0, brows: { ang: 0.3, height: 0.08 } }, X + 0.62, DOOR.z + 1.05, 0.05, (c) => ({ R: local(c, 0.05, 0.55, 0.7, 0.5), L: local(c, 0.05, -0.62, -0.1, 0.1) }), { tilt: -0.06 }), style: YOU.style },
    { pose: stand(f, { ...BROTHER.face, mouth: "smile", lid: 0 }, X - 0.7, DOOR.z + 1.3, 0.05, (c) => ({ R: local(c, -0.05, 0.62, 0.35, 0.3), L: local(c, -0.05, -0.62, 0.1, 0.2) }), { shake: 0.6, tilt: 0.1 }), style: BROTHER.style }];
  return [{ pose: stand(f, GENTLEMAN.face, X, DOOR.z + 0.55, 0, (c) => ({ R: local(c, 0, 0.45, 0.8, 0.4), L: local(c, 0, -0.62, -0.1, 0.1) }), { lift: 0.16, tilt: 0.1, lean: 0.02 }), style: GENTLEMAN.style }];
};
