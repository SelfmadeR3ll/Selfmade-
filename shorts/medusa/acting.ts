// Medusa Short · ACTING: every pose and prop is a pure function of the frame. D units in group space, metres in the world.
import { local, type V3, type Pose3 } from "../../kit/character/skeleton";
import { ramp, mix } from "../../kit/character/motion";
import { stand } from "./pose";
import { HERO, MEDUSA, SISTER, STATUE, CHRYSAOR, ATHENA, SOLDIER, type CastMember } from "./cast";
import type { S, P3 } from "./world";

const rest = (c: V3) => ({ R: local(c, 0, 0.62, -0.1, 0.1), L: local(c, 0, -0.62, -0.1, 0.1) });
export const CUT = 1170, WAKE = 1357, VANISH = 1405, BACK = 1540, STONE0 = 1560, STONE1 = 1618;   // key frames from the narration
/** where YOU stand: arrive past the statues, take the shield, walk backwards to the ledge, then vanish and return */
export const heroAt = (F: number): { x: number; z: number; show: boolean } => {
  if (F < 463) return { x: 1.5, z: 2.3, show: F >= 338 };
  if (F < 553) return { x: mix(1.5, 0.6, ramp(F, 463, 548)), z: mix(2.3, 0.9, ramp(F, 463, 548)), show: true };
  if (F < 832) return { x: 0.6, z: 0.9, show: true };
  if (F < 1126) return { x: mix(0.6, 0.55, ramp(F, 832, 1115)), z: mix(0.9, -2.0, ramp(F, 832, 1115)), show: true };
  if (F < VANISH) return { x: 0.55, z: -2.0, show: true };
  if (F < BACK) return { x: 0.55, z: -2.0, show: false };
  return { x: 0.3, z: 0.5, show: true };
};
const sleepFace = (c: CastMember, F: number) => (F >= WAKE ? { ...c.face, eyes: "O" as const, mouth: "o" as const, mouthScale: 2.0, lid: 0, brows: { ang: 0.4, height: 0.15 } } : c.face);
const breathe = (F: number, k: number) => 0.012 * Math.sin(F * 0.09 + k);

export const heroPose = (F: number): Pose3 | null => {
  const h = heroAt(F); if (!h.show) return null;
  const sword = F >= 1080 && F < 1240, raise = ramp(F, 1080, 1125), slash = ramp(F, 1150, 1170), walking = F >= 832 && F < 1126;
  const sh = F >= 706 && F < VANISH, f2 = F >= BACK && F < 1700;
  const armsR = sh ? local([0, 0, 0], 0, 0.7, 0.55, 0.45) : null; void armsR;
  const arms = (c: V3) => ({ R: sh ? local(c, 0, 0.7, 0.55, 0.45) : f2 ? local(c, 0, 0.6, 0.9, 0.35) : local(c, 0, 0.62, -0.1, 0.1),
    L: sword ? local(c, 0, -0.65, mix(0.9, 1.9, raise) - 1.4 * slash, mix(0.2, 0.35, raise) + 0.3 * slash) : local(c, 0, -0.62, -0.1, 0.1) });
  const face = F >= CUT ? { ...HERO.face, eyes: "O" as const, mouth: "line" as const, mouthScale: 0.9, brows: { ang: -0.2, height: 0.05 } } : HERO.face;
  return stand(F, face, h.x, h.z, 0, arms, { tilt: -0.05, hipsUp: walking ? 0.03 * Math.abs(Math.sin(F * 0.3)) : 0, lean: walking ? -0.06 : 0.04 });
};
export const shieldPos = (F: number): P3 => { const h = heroAt(F); return [h.x - 0.32, 1.0, h.z + 0.25]; };
export const medPose = (F: number): Pose3 | null => {
  if (F >= 1215) return null;
  const fall = ramp(F, CUT, CUT + 20);
  return stand(F, F >= CUT ? { ...MEDUSA.face, eyes: "blank" as const } : sleepFace(MEDUSA, F), 0.0, -3.0, 0, rest, { lean: 0.12 - 1.55 * fall + breathe(F, 0), tilt: 0.35 * (1 - fall), lift: 0.34 });
};
export const sisterPose = (F: number, i: 0 | 1): Pose3 => {
  const wake = F >= WAKE, sh = wake ? 1 : 0;
  return stand(F, sleepFace(SISTER, F), i ? 1.25 : -1.25, -3.2, 0, wake ? (c: V3) => ({ R: local(c, 0, 0.7, 1.1, 0.3), L: local(c, 0, -0.7, 1.1, 0.3) }) : rest, { lean: i ? 0.14 : 0.1, tilt: wake ? 0 : 0.35, lift: 0.34, shake: 0.5 * sh, hipsUp: wake ? 0.04 : breathe(F, i * 2) });
};
export const statuePose = (F: number, i: number): Pose3 => {
  const P: [number, number, number][] = [[-0.6, -0.3, 0.35], [-1.35, -1.0, 0.3], [1.35, -1.0, -0.3], [1.85, -1.7, -0.35]], [x, z, t] = P[i];
  return stand(F, STATUE.face, x, z, t, (c: V3) => ({ R: local(c, t, 0.14, 1.9, 0.6), L: local(c, t, -0.14, 1.9, 0.6) }), { lean: -0.1 });
};
export const chrysaorPose = (F: number): Pose3 | null => {
  if (F < 1228 || F >= 1530) return null; const up = ramp(F, 1228, 1290);
  return stand(F, CHRYSAOR.face, 0.95, -3.1, 0, (c: V3) => ({ R: local(c, 0, 0.8, 1.2, 0.3), L: local(c, 0, -0.8, 1.2, 0.3) }), { lift: mix(-1.6, 0.34, up) });
};
export const soldierAt = { x: -0.75, z: 0.4 };
export const stoning = (F: number) => ramp(F, STONE0, STONE1);
export const soldierPose = (F: number): Pose3 | null => {
  if (F < 1537) return null; const t = stoning(F);
  return stand(F, SOLDIER(t).face, soldierAt.x, soldierAt.z, 0.25, (c: V3) => ({ R: local(c, 0.25, 0.3, mix(-0.1, 1.5, ramp(F, STONE0 - 10, STONE0 + 12)), mix(0.1, 0.5, ramp(F, STONE0 - 10, STONE0 + 12))), L: local(c, 0.25, -0.3, mix(-0.1, 1.5, ramp(F, STONE0 - 10, STONE0 + 12)), mix(0.1, 0.5, ramp(F, STONE0 - 10, STONE0 + 12))) }), { shake: t < 1 ? 0.4 * (1 - t) : 0 });
};
export const athenaPose = (F: number): Pose3 | null => {
  if (F < 1650) return null; const lift = ramp(F, 1650, 1676) - 1;
  return stand(F, ATHENA.face, 1.15, -0.2, -0.15, (c: V3) => ({ R: local(c, -0.15, 0.55, 0.5, 0.5), L: local(c, -0.15, -0.62, -0.1, 0.1) }), { hipsUp: 0, lift: 0 * lift });
};

export const worldState = (F: number): S => {
  const h = heroAt(F), sp = shieldPos(F), swing = ramp(F, 1150, 1170), raise = ramp(F, 1080, 1125);
  const headA: P3 = [0.0, 1.62, -3.0], handA: P3 = [h.x + 0.35, 1.25, h.z - 0.1];
  const fly = ramp(F, CUT + 4, CUT + 36), sackAt: P3 = F < 1530 ? [mix(h.x + 0.35, 1.9, ramp(F, 1470, 1528)), 0.35 + 0.35 * Math.abs(Math.sin(F * 0.55)) + 0.9 * (1 - ramp(F, 1470, 1480)) * 0 , mix(h.z, 2.2, ramp(F, 1470, 1528))] : [0.9, 1.0, 0.5];
  const pegT = ramp(F, 1228, 1345);
  return {
    shield: { at: sp, vis: F >= 706 && F < VANISH },
    blade: { at: [h.x + 0.28, 1.2, h.z - 0.2], rot: mix(-0.6, 0.15, raise) + 1.75 * swing, vis: F >= 1080 && F < 1215 },
    peg: { at: [mix(0.1, -1.9, pegT), mix(0.9, 3.0, pegT) + 0.2 * Math.sin(F * 0.4), mix(-2.6, -3.0, pegT)], vis: F >= 1226 && F < 1350, flap: F * 0.55 },
    head: { at: F < 1470 ? ([mix(headA[0], handA[0], fly), mix(headA[1], handA[1], fly) + 0.5 * Math.sin(Math.PI * fly), mix(headA[2], handA[2], fly)] as P3) : F < 1537 ? sackAt : [h.x + 0.35, 1.2, h.z + 0.1], vis: F >= CUT + 4 && F < 1500 || F >= BACK && F < 1746, glow: F >= 1560 && F < 1746, k: 0.8 * (F >= 1470 && F < 1500 ? 1 - ramp(F, 1480, 1500) : 1) },
    sack: { at: sackAt, vis: F >= 1480 && F < 1530, glow: F >= 1500 ? 0.5 : 0 },
    puff: { at: F >= 706 && F < 730 ? [sp[0], sp[1], sp[2] + 0.2] : F >= CUT && F < CUT + 22 ? [0.0, 1.3, -3.0] : [h.x, 1.1, h.z], k: F >= 706 && F < 730 ? ramp(F, 706, 730) : F >= CUT && F < CUT + 22 ? ramp(F, CUT, CUT + 22) : F >= VANISH && F < VANISH + 24 ? ramp(F, VANISH, VANISH + 24) : 0 },
    shield2: { at: [1.15 - 0.1, 0.95, 0.1], vis: F >= 1700 },
  };
};
export { MEDUSA, SISTER };
