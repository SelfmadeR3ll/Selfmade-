// Pinhead Short · SHOTS: which place is on screen at each frame and where the camera is. Pure functions of the frame.
// Rows follow pinhead-short-production-sheet.md. Every shot moves (a slow push and a small orbit); the last frame joins frame 0.
import { SENT, TOTAL } from "./words";
export type Place = "room" | "market" | "hall" | "inside";
export type V = [number, number, number];
export type CamShot = { pos: V; target: V; fov: number };
type Spec = { place: Place };
/** anchors per place (world metres): obj = the cube, sub = the characters, wide = centre of the set, R = wide distance */
export const ANCH: Record<Place, { obj: V; sub: V; wide: V; R: number }> = {
  room: { obj: [0, 0.95, -0.05], sub: [0, 1.3, -1.0], wide: [0, 1.1, -0.5], R: 2.9 },
  market: { obj: [30, 0.98, 0], sub: [30.1, 1.3, -0.5], wide: [30, 1.2, -0.3], R: 3.4 },
  hall: { obj: [60, 1.45, -0.1], sub: [60, 1.3, -0.1], wide: [60, 1.3, -1.0], R: 4.2 },
  inside: { obj: [90, 0.35, -0.6], sub: [90, 0.5, 0], wide: [90, 1.3, 0], R: 3.0 },
};
export type Kind = "macro" | "medium" | "wide" | "low" | "top" | "cube";
/** a camera key: at frame f the camera is "kind" at azimuth az. Between keys the camera glides (smoothstep), so a place is ONE continuous shot. */
type Key = { f: number; kind: Kind; az: number };
const r0 = (n: number) => SENT[n - 1].f0;           // first frame of sentence n
type Block = { place: Place; f0: number; f1: number; keys: Key[]; row0: number };
/** nine blocks = twelve shots: three blocks hold two shots each with the camera travelling straight on (no cut) */
export const BLOCKS: Block[] = [
  { place: "room", row0: 1, f0: 0, f1: r0(4), keys: [{ f: 0, kind: "macro", az: 0.15 }, { f: r0(2) + 20, kind: "medium", az: -0.2 }, { f: r0(4), kind: "medium", az: 0.15 }] },
  { place: "market", row0: 4, f0: r0(4), f1: r0(6), keys: [{ f: r0(4), kind: "wide", az: 0.5 }, { f: r0(5), kind: "medium", az: -0.3 }, { f: r0(6), kind: "medium", az: 0.4 }] },
  { place: "room", row0: 6, f0: r0(6), f1: r0(9), keys: [{ f: r0(6), kind: "macro", az: 0.8 }, { f: r0(7), kind: "macro", az: 0.2 }, { f: r0(8), kind: "medium", az: 0.25 }, { f: r0(9), kind: "wide", az: 0.35 }] },
  { place: "hall", row0: 9, f0: r0(9), f1: r0(11), keys: [{ f: r0(9), kind: "medium", az: 0.25 }, { f: r0(10), kind: "medium", az: -0.1 }, { f: r0(11), kind: "macro", az: -0.3 }] },
  { place: "market", row0: 11, f0: r0(11), f1: r0(12), keys: [{ f: r0(11), kind: "wide", az: 0.2 }, { f: r0(12), kind: "wide", az: 0.55 }] },
  { place: "hall", row0: 12, f0: r0(12), f1: r0(14), keys: [{ f: r0(12), kind: "cube", az: 0.95 }, { f: r0(14), kind: "cube", az: 1.25 }] },
  { place: "inside", row0: 14, f0: r0(14), f1: r0(17), keys: [{ f: r0(14), kind: "top", az: 0 }, { f: r0(15), kind: "top", az: 0.6 }, { f: r0(16), kind: "wide", az: -0.3 }, { f: r0(17), kind: "wide", az: 0.3 }] },
  { place: "hall", row0: 17, f0: r0(17), f1: r0(20), keys: [{ f: r0(17), kind: "wide", az: 0.3 }, { f: r0(18), kind: "medium", az: -0.15 }, { f: r0(19), kind: "low", az: 0.15 }, { f: r0(20), kind: "wide", az: 0.35 }] },
  { place: "room", row0: 20, f0: r0(20), f1: TOTAL, keys: [{ f: r0(20), kind: "macro", az: 0.45 }, { f: TOTAL, kind: "macro", az: 0.15 }] },
];
type Seg = { f0: number; f1: number; spec: Spec; row: number; idx: number };
export const SEGS: Seg[] = BLOCKS.map((b, i) => ({ f0: b.f0, f1: b.f1, spec: { place: b.place }, row: b.row0, idx: i }));
const rowAt = (F: number) => { let r = 1; for (const s of SENT) if (F >= s.f0) r = s.n; return r; };
let FORCED: number | null = null;
/** render a frame as if still inside block `i` (used for the dissolve tails); null = normal */
export const forceSeg = (i: number | null) => { FORCED = i; };
export const blockAt = (F: number) => FORCED !== null ? BLOCKS[FORCED] : (BLOCKS.find((b) => F >= b.f0 && F < b.f1) ?? BLOCKS[BLOCKS.length - 1]);
/** same shape the other files use: .row is the row being spoken at F (frozen at the block's last row for tails) */
export const segAt = (F: number) => { const b = blockAt(F), i = BLOCKS.indexOf(b); return { f0: b.f0, f1: b.f1, spec: { place: b.place }, row: FORCED !== null ? rowAt(b.f1 - 1) : rowAt(F), idx: i }; };
export const placeAt = (F: number): Place => blockAt(F).place;

const ease = (u: number) => u * u * (3 - 2 * u), add = (a: V, b: V): V => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const camFor = (place: Place, kind: Kind, az: number, u: number): CamShot => {
  const A = ANCH[place], Z = kind === "wide" ? 1 : place === "inside" ? 1.5 : place === "hall" ? 1.25 : 1, d = (r: number, a: number, y = 0): V => [Math.sin(a) * r * Z, y * Z, Math.cos(a) * r * Z], k = ease(u), a = az + 0.14 * k;
  if (kind === "macro") return { pos: add(A.obj, d(0.95 - 0.3 * k, a, 0.18)), target: add(A.obj, [0, 0.02, 0]), fov: 52 };
  if (kind === "cube") { const C: V = place === "hall" ? [60, 1.3, -1.0] : A.obj; return { pos: add(C, d(1.1 - 0.25 * k, a, 0.25)), target: add(C, [0, 0.02, 0]), fov: 50 }; }
  if (kind === "low") return { pos: add(A.obj, d(1.5 - 0.25 * k, a, -0.45 + 0.1 * k)), target: add(A.obj, [0, 0.12, 0]), fov: 56 };
  if (kind === "top") return { pos: add(A.obj, d(0.35, a, 1.7 - 0.3 * k)), target: A.obj, fov: 50 };
  if (kind === "medium") return { pos: add(A.sub, d(2.1 - 0.35 * k, a, 0.25)), target: A.sub, fov: 46 };
  return { pos: add(A.wide, d(A.R - 0.4 * k, a, 0.8)), target: A.wide, fov: 48 - 2 * k };
};
const mixV = (a: V, b: V, t: number): V => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const mixC = (a: CamShot, b: CamShot, t: number): CamShot => ({ pos: mixV(a.pos, b.pos, t), target: mixV(a.target, b.target, t), fov: a.fov + (b.fov - a.fov) * t });
/** the camera at frame F: one smooth path through the block's keys; after the block's end it keeps drifting (for the dissolve tails) */
export const camAt = (F: number): CamShot => {
  const b = blockAt(F), K = b.keys, kc = (k: Key) => camFor(b.place, k.kind, k.az, 0);
  const last = K.length - 1;
  if (F >= K[last].f) { const A = kc(K[last - 1]), B = kc(K[last]), e = (F - K[last].f) / Math.max(1, K[last].f - K[last - 1].f); return { pos: add(B.pos, [(B.pos[0] - A.pos[0]) * e, (B.pos[1] - A.pos[1]) * e, (B.pos[2] - A.pos[2]) * e]), target: B.target, fov: B.fov + (B.fov - A.fov) * e }; }
  let i = 0; while (i < last - 1 && F >= K[i + 1].f) i++;
  return mixC(kc(K[i]), kc(K[i + 1]), ease(Math.min(1, Math.max(0, (F - K[i].f) / Math.max(1, K[i + 1].f - K[i].f)))));
};
