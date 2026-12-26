// Pinhead Short · SHOTS: which place is on screen at each frame and where the camera is. Pure functions of the frame.
// Rows follow pinhead-short-production-sheet.md. Every shot moves (a slow push and a small orbit); the last frame joins frame 0.
import { SENT, TOTAL } from "./words";
export type Place = "room" | "market" | "hall" | "inside";
export type Kind = "macro" | "medium" | "wide" | "low" | "top";
export type V = [number, number, number];
export type CamShot = { pos: V; target: V; fov: number };
type Spec = { place: Place; kind: Kind; w?: number; az?: number };
const S = (place: Place, kind: Kind, w = 1, az?: number): Spec => ({ place, kind, w, az });
const R = (k: Kind, w = 1, az?: number) => S("room", k, w, az), M = (k: Kind, w = 1, az?: number) => S("market", k, w, az), H = (k: Kind, w = 1, az?: number) => S("hall", k, w, az), I = (k: Kind, w = 1, az?: number) => S("inside", k, w, az);
/** per sentence (1-20): the shots, as fractions of that sentence's span (sentence start to the next sentence's start) */
export const ROWS: Spec[][] = [
  [R("macro", 0.35, 0.15), R("medium", 0.35, -0.2), R("wide", 0.3, 0.3)],                       // 1 hook: giant cube first
  [R("low", 0.34, 0.5), R("macro", 0.33, -0.5), R("medium", 0.33, 0.2)],                         // 2
  [R("medium", 0.4, -0.15), R("macro", 0.3, 0.7), R("wide", 0.3, 0.1)],                           // 3
  [M("wide", 0.4, 0.5), M("medium", 0.3, 0.2), M("macro", 0.3, -0.4)],                            // 4 market, mockery
  [M("medium", 0.5, -0.3), M("medium", 0.5, 0.45)],                                              // 5
  [R("macro", 0.4, 0.8), R("medium", 0.3, 0.25), R("top", 0.3, 0)],                               // 6
  [R("macro", 0.25, 0.2), R("macro", 0.25, -0.6), R("medium", 0.25, 0.1), R("wide", 0.25, 0.4)],  // 7 click slide twist
  [R("wide", 0.35, 0.3), R("macro", 0.2, -0.3), H("medium", 0.25, 0.2), H("wide", 0.2, -0.3)],    // 8 walls fold open -> hall
  [H("macro", 0.3, 0.4), H("medium", 0.4, -0.2), H("wide", 0.3, 0.3)],                            // 9 chains
  [H("macro", 0.35, -0.5), H("medium", 0.35, 0.1), H("macro", 0.3, 0.6)],                         // 10
  [H("medium", 0.4, 0.2), M("wide", 0.25, 0.2), H("medium", 0.35, -0.2)],                         // 11 nobody comes (market flash)
  [H("macro", 0.35, 0.3), H("medium", 0.35, -0.3), H("macro", 0.3, 0.5)],                         // 12 why
  [H("macro", 0.3, 0.1), I("wide", 0.35, 0.2), I("top", 0.35, 0.5)],                           // 13 contract: dive in
  [I("top", 0.4, 0), I("wide", 0.3, 0.3), I("top", 0.3, 0.9)],                                // 14 clauses
  [I("wide", 0.3, 0.2), I("top", 0.35, 0.6), I("wide", 0.35, 0.5)],                            // 15 feel
  [I("top", 0.35, 0.3), I("wide", 0.35, -0.3), I("top", 0.3, 1.2)],                           // 16 price (padlock)
  [H("macro", 0.3, 0.3), H("medium", 0.4, -0.15), H("wide", 0.3, 0.2)],                           // 17 visitors
  [H("macro", 0.3, -0.4), H("medium", 0.4, 0.1), H("wide", 0.3, 0.4)],                            // 18 face folds
  [H("macro", 0.3, 0.2), H("medium", 0.4, -0.1), H("wide", 0.3, 0.3)],                            // 19 left standing
  [R("macro", 1, 0.15)],                                                                           // 20 loop: ends exactly on frame 0
];
/** anchors per place (world metres): obj = the cube, sub = the characters, wide = centre of the set, R = wide distance */
export const ANCH: Record<Place, { obj: V; sub: V; wide: V; R: number }> = {
  room: { obj: [0, 0.95, -0.05], sub: [0, 1.3, -1.0], wide: [0, 1.1, -0.5], R: 2.9 },
  market: { obj: [30, 0.98, 0], sub: [30.1, 1.3, -0.5], wide: [30, 1.2, -0.3], R: 3.4 },
  hall: { obj: [60, 1.45, -0.1], sub: [60, 1.3, -0.1], wide: [60, 1.3, -1.0], R: 4.2 },
  inside: { obj: [90, 0.35, -0.6], sub: [90, 0.5, 0], wide: [90, 1.3, 0], R: 3.0 },
};
type Seg = { f0: number; f1: number; spec: Spec; row: number; idx: number };
export const SEGS: Seg[] = (() => { const out: Seg[] = [];
  SENT.forEach((s, r) => { const end = r + 1 < SENT.length ? SENT[r + 1].f0 : TOTAL, start = r === 0 ? 0 : s.f0, specs = ROWS[r], tot = specs.reduce((a, b) => a + (b.w ?? 1), 0); let f = start;
    specs.forEach((spec, i) => { const f1 = i === specs.length - 1 ? end : f + Math.round(((end - start) * (spec.w ?? 1)) / tot); out.push({ f0: f, f1, spec, row: r + 1, idx: i }); f = f1; }); });
  return out; })();
let FORCED: number | null = null;
/** render a frame as if still inside shot number `i` (used for the dissolve tails); null = normal */
export const forceSeg = (i: number | null) => { FORCED = i; };
export const segAt = (F: number) => FORCED !== null ? SEGS[FORCED] : (SEGS.find((s) => F >= s.f0 && F < s.f1) ?? SEGS[SEGS.length - 1]);
/** hard cut to the market for a flash inside row 11 ("the friends who laughed"): handled by the ROWS above (M wide) */
export const placeAt = (F: number): Place => segAt(F).spec.place;

const ease = (u: number) => u * u * (3 - 2 * u), add = (a: V, b: V): V => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const camFor = (place: Place, kind: Kind, az: number, u: number): CamShot => {
  const A = ANCH[place], Z = kind === "wide" ? 1 : place === "inside" ? 1.5 : place === "hall" ? 1.25 : 1, d = (r: number, a: number, y = 0): V => [Math.sin(a) * r * Z, y * Z, Math.cos(a) * r * Z], k = ease(u), a = az + 0.14 * k;
  if (kind === "macro") return { pos: add(A.obj, d(0.95 - 0.3 * k, a, 0.18)), target: add(A.obj, [0, 0.02, 0]), fov: 52 };
  if (kind === "low") return { pos: add(A.obj, d(1.5 - 0.25 * k, a, -0.45 + 0.1 * k)), target: add(A.obj, [0, 0.12, 0]), fov: 56 };
  if (kind === "top") return { pos: add(A.obj, d(0.35, a, 1.7 - 0.3 * k)), target: A.obj, fov: 50 };
  if (kind === "medium") return { pos: add(A.sub, d(2.1 - 0.35 * k, a, 0.25)), target: A.sub, fov: 46 };
  return { pos: add(A.wide, d(A.R - 0.4 * k, a, 0.8)), target: A.wide, fov: 48 - 2 * k };
};
const mixV = (a: V, b: V, t: number): V => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
/** the camera at frame F. The last 24 frames glide to exactly the frame-0 camera (loop). */
export const camAt = (F: number): CamShot => {
  const sg = segAt(F), u = Math.min(1, Math.max(0, (F - sg.f0) / Math.max(1, sg.f1 - sg.f0 - 1))), az = sg.spec.az ?? 0;
  let c = camFor(sg.spec.place, sg.spec.kind, az, u);
  if (F >= sg.f1) { const c1 = camFor(sg.spec.place, sg.spec.kind, az, 1), c0 = camFor(sg.spec.place, sg.spec.kind, az, 0.9), e = (F - (sg.f1 - 1)) / Math.max(1, (sg.f1 - sg.f0 - 1) * 0.1);   // keep drifting at the shot's own speed
    c = { pos: add(c1.pos, [(c1.pos[0] - c0.pos[0]) * e, (c1.pos[1] - c0.pos[1]) * e, (c1.pos[2] - c0.pos[2]) * e]), target: c1.target, fov: c1.fov + (c1.fov - c0.fov) * e }; }
  if (sg.row === 20) { const c0 = camAt0, k = ease(Math.min(1, Math.max(0, (F - (TOTAL - 36)) / 35))); c = { pos: mixV(c.pos, c0.pos, k), target: mixV(c.target, c0.target, k), fov: c.fov + (c0.fov - c.fov) * k }; }
  return c;
};
const camAt0: CamShot = camFor("room", "macro", 0.15, 0);
