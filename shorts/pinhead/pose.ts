// Pinhead Short · POSES as pure functions of the frame (same frame in, same pose out). D units, group space.
import { local, DIM, type Pose3, type V3, type Face } from "../../kit/character/skeleton";
import { blinkAt } from "../../kit/character/motion";
import type { Style3 } from "../../kit/character/build";
import { CAPTAIN, FRIEND_A, FRIEND_B, VISITOR } from "./cast";
import { TABLE, CAPTAIN_AT, D_SCALE, m2D } from "./layout";
import { SENT, TOTAL, WORDS } from "./words";
import { talk } from "../../kit/character/motion";
import { segAt, type Place } from "./shots";
import { OFFSET } from "./places";

export const HAND_R = 0.08 * D_SCALE;
const FREE_TOE = 0.45, FREE_TOE_LIFT = DIM.foot * Math.sin(FREE_TOE);
const dl = (turn: number, right: number, up: number, front: number): V3 => local([0, 0, 0], turn, right, up, front);
const rowF0 = (r: number) => SENT[r - 1].f0, ramp = (F: number, a: number, b: number) => Math.min(1, Math.max(0, (F - a) / Math.max(1, b - a)));

type Arms = { R: V3; L: V3 };
/** a standing person at world (x, z) metres, facing `turn`, with arms given in local (right, up, front) D relative to the hips */
function stand(f: number, base: Face, x: number, z: number, turn: number, arms: (c: V3) => Arms, o: { lean?: number; tilt?: number; shake?: number; blink?: [number, number]; hipsUp?: number } = {}): Pose3 {
  const g = turn, at: [number, number] = [m2D(x), m2D(z)], w = 1 as const, sh = (o.shake ?? 0) * Math.sin(f * 1.4);
  const c = local([at[0], 1.21 + (o.hipsUp ?? 0) + 0.02 * Math.abs(sh), at[1]], g, 0.1 * w, 0, 0), floor: V3 = [at[0], 0.034, at[1]];
  const support = { p: local(floor, g, 0.3 * w, 0, 0), heading: g - 0.5 * w }, free = { p: local(floor, g, -(0.36 + 0.12) * w, FREE_TOE_LIFT, 0.22), heading: g + 0.5 * w, toe: FREE_TOE };
  const a = arms(c);
  return { hips: c, turn: g, lean: [0, o.lean ?? 0.04], bend: [0, 0.04 + 0.008 * Math.sin(f * 0.2)], head: { turn: 0, tilt: (o.tilt ?? 0) + 0.12 * sh, dy: 0 },
    footR: support, footL: free, kneePoleR: dl(g, 0.9, 0, 0.45), kneePoleL: dl(g, -0.25, 0, 1), handR: a.R, handL: a.L, elbowPoleR: dl(g, 1, -0.2, -0.3), elbowPoleL: dl(g, -1, -0.2, -0.3),
    face: { ...base, blink: blinkAt(f, o.blink ?? [26, 58]) } };
}
const down = (turn: number) => (c: V3): Arms => ({ R: local(c, turn, 0.62, -0.1, 0.1), L: local(c, turn, -0.62, -0.1, 0.1) });

/** the captain behind the table, both hands flat on it (rows 1-3, 6, 7) */
export function captainTable(f: number): Pose3 {
  const g = 0.04, y = m2D(TABLE.top + HAND_R + 0.001), zt = m2D(TABLE.at[1] - TABLE.d / 2 + 0.12), W = f < 20 ? 0 : Math.sin(f * 0.2);
  const rw = segAt(f).row, fc: Face = rw <= 3 ? { ...CAPTAIN.face, lid: 0.8, brows: { ang: -0.15, height: -0.03 } } : rw === 6 ? { ...CAPTAIN.face, mouth: "smirk", lid: 0.35 } : rw === 7 ? { ...CAPTAIN.face, lid: 0.1, brows: { ang: -0.2, height: 0.06 }, mouth: "line" } : CAPTAIN.face;
  const p = stand(f, fc, CAPTAIN_AT[0], CAPTAIN_AT[1], g, () => ({ R: [m2D(0.3), y, zt], L: [m2D(-0.3), y, zt] }), { lean: 0.1, tilt: 0.08 });
  return { ...p, bend: [0, 0.08 + 0.008 * W], head: { ...(p.head ?? {}), tilt: 0.14 + 0.05 * Math.sin(f * 0.08), turn: 0.12 * Math.sin(f * 0.05), dy: -0.03 } };
}
export const captainAt = (place: Place, F: number): Pose3 | null => {
  const f = F, row = segAt(F).row;
  if (place === "room") { if (row === 20) return null; const t = row >= 7 ? ramp(F, rowF0(7), rowF0(8)) : 0;     // row 7: the hands twist the cube
    const p = captainTable(f); if (row === 7) { const s = Math.sin(f * 0.9) * 0.05; return { ...p, handR: [p.handR[0] - m2D(0.18) * t, p.handR[1] + m2D(0.18) + s * 4, p.handR[2] + m2D(0.28) * t], handL: [p.handL[0] + m2D(0.12) * t, p.handL[1] + m2D(0.22), p.handL[2] + m2D(0.28) * t] }; } return p; }
  if (place === "market") return stand(f, { ...CAPTAIN.face, mouth: "smirk" }, OFFSET.market + 0.1, -0.9, 3.1416 * 0 + 0.1, (c) => ({ R: local(c, 0.1, 0.5, 0.35, 0.65), L: local(c, 0.1, -0.5, -0.1, 0.1) }), { lean: 0.06 });
  if (place === "hall") { if (row >= 19) return null; const k = row === 18 ? ramp(F, rowF0(18), rowF0(19)) : row < 18 ? 0 : 1, rowK = row >= 9 ? 1 : 0;
    const face: Face = { ...CAPTAIN.face, eyes: row >= 9 ? "O" : "moon", mouth: row >= 9 ? "o" : "line", lid: 0.9, mouthScale: 1.2 };
    const th = 0.04 * Math.sin(f * 2.2) * rowK * (1 + 2 * k);
    return stand(f, face, OFFSET.hall, -0.1, 0, (c) => ({ R: local(c, 0, 0.9, 0.55 + 0.2 * rowK, 0.25), L: local(c, 0, -0.9, 0.55 + 0.2 * rowK, 0.25) }), { shake: 0.8 * rowK, tilt: th - 0.2 * k, lean: -0.1 * rowK }); }
  return null;
};
export const friend = (which: "A" | "B", F: number): Pose3 => {
  const A = which === "A", row = segAt(F).row, f = F, laugh = row === 4 || row === 5 || row === 11, x = OFFSET.market + (A ? -1.2 : 1.25), turn = A ? 0.55 : -0.55;
  const i0 = SENT[4].i0, tk = A && row === 5 ? talk(f, WORDS.slice(i0, i0 + 3)) : null, fa: Face = tk?.talking ? { ...FRIEND_A.face, mouth: "talk", talk: tk.mouth, eyes: "moon" } : { ...(A ? FRIEND_A : FRIEND_B).face, mouth: laugh ? "laugh" : "smile", eyes: laugh ? "arc" : "moon" };
  return stand(f, fa, x, -0.9, turn,
    (c) => ({ R: local(c, turn, 0.55, 0.3 + (laugh ? 0.2 * Math.sin(f * 1.2) : 0), 0.4), L: local(c, turn, -0.55, laugh ? 0.5 : -0.1, 0.3) }), { shake: laugh ? 1 : 0, tilt: A ? 0.1 : -0.1, blink: A ? [30, 66] : [38, 70] });
};
/** the visitor: walks in from the dark (row 17), stands over the captain, then stands alone (row 19) */
export const visitorAt = (F: number): Pose3 | null => {
  const row = segAt(F).row; if (row < 17 || row > 19) return null;
  const k = row === 17 ? ramp(F, rowF0(17), rowF0(18)) : 1, z = -4 + 3.2 * k - (row === 19 ? 0.2 * ramp(F, rowF0(19), TOTAL) : 0), at = row === 19 ? -0.1 : -0.8;
  const zz = row === 19 ? at + (z - at) * 0 : z;
  return stand(F, VISITOR.face, OFFSET.hall + (row === 19 ? 0 : 0.5), row === 19 ? -0.1 : Math.min(zz, -0.8), 0, (c) => ({ R: local(c, 0, 0.7, 0.05, 0.12), L: local(c, 0, -0.7, 0.05, 0.12) }), { hipsUp: 0.28, lean: 0.02, blink: [70, 140] });
};
export const castAt = (F: number, place: Place): { pose: Pose3; style: Style3 }[] => {
  const out: { pose: Pose3; style: Style3 }[] = [], c = captainAt(place, F); if (c) out.push({ pose: c, style: CAPTAIN.style });
  if (place === "market") out.push({ pose: friend("A", F), style: FRIEND_A.style }, { pose: friend("B", F), style: FRIEND_B.style });
  if (place === "hall") { const v = visitorAt(F); if (v) out.push({ pose: v, style: VISITOR.style }); }
  return out;
};

/** the visitor's head centre in world metres (for the pin grid laid over its face) */
export const visitorHeadM = (F: number): [number, number, number] | null => { const v = visitorAt(F); if (!v) return null;
  return [v.hips[0] * D_SCALE, (v.hips[1] + DIM.chin + DIM.headH / 2 + 0.02) * D_SCALE, v.hips[2] * D_SCALE]; };
