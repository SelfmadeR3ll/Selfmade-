// Pinhead Short · POSES as pure functions of the frame (same frame in, same pose out). D units, group space.
import { local, DIM, type Pose3, type V3, type Face } from "../../kit/character/skeleton";
import { blinkAt } from "../../kit/character/motion";
import { CAPTAIN } from "./cast";
import { TABLE, CAPTAIN_AT, D_SCALE, m2D } from "./layout";

export const HAND_R = 0.08 * D_SCALE;
const FREE_TOE = 0.45, FREE_TOE_LIFT = DIM.foot * Math.sin(FREE_TOE);
const dl = (turn: number, right: number, up: number, front: number): V3 => local([0, 0, 0], turn, right, up, front);

/** the captain behind the table, both hands flat on it, weight on one leg, staring at the cube */
export function captainPose(f: number): Pose3 {
  const at: [number, number] = [m2D(CAPTAIN_AT[0]), m2D(CAPTAIN_AT[1])], g = 0.04, w = 1 as const;
  const c = local([at[0], 1.21, at[1]], g, 0.1 * w, 0, 0), floor: V3 = [at[0], 0.034, at[1]];
  const support = { p: local(floor, g, 0.3 * w, 0, 0), heading: g - 0.5 * w }, free = { p: local(floor, g, -(0.36 + 0.12) * w, FREE_TOE_LIFT, 0.22), heading: g + 0.5 * w, toe: FREE_TOE };
  const kneeA = dl(g, 0.9 * w, 0, 0.45), kneeB = dl(g, -0.25 * w, 0, 1);
  const y = m2D(TABLE.top + HAND_R + 0.001), zt = m2D(TABLE.at[1] - TABLE.d / 2 + 0.12);
  const breathe = 0.008 * Math.sin(f * 0.2);
  const face: Face = { ...CAPTAIN.face, blink: blinkAt(f, [26, 58]) };
  return { hips: c, turn: g, lean: [0, 0.1], bend: [0, 0.08 + breathe], head: { turn: 0.0, tilt: 0.08, dy: -0.02 },
    footR: support, footL: free, kneePoleR: kneeA, kneePoleL: kneeB,
    handR: [m2D(0.3), y, zt], handL: [m2D(-0.3), y, zt], elbowPoleR: dl(g, 1, -0.2, -0.3), elbowPoleL: dl(g, -1, -0.2, -0.3), face };
}
export const POSES = [{ id: "captain", pose: captainPose, style: CAPTAIN.style }];
