// Charon Short · SHOTS: twelve blocks, each ONE continuous camera glide on the one riverbank. 12-frame dissolves join them.
import type { Shot } from "./layout";
import { SENT, TOTAL } from "./words";
type K = { f: number } & Shot;
export interface Block { f0: number; f1: number; keys: K[] }
const k = (f: number, pos: [number, number, number], target: [number, number, number], fov: number): K => ({ f, pos, target, fov });
const st = (s: number) => (s === 1 ? 0 : SENT[s - 1][0] - 6);
const GROUPS: [number, number][] = [[1, 1], [2, 2], [3, 4], [5, 5], [6, 8], [9, 9], [10, 10], [11, 11], [12, 12], [13, 14], [15, 16], [17, 18]];
const A = (p: [number, number, number], t: [number, number, number], fov: number) => ({ p, t, fov });
const CAM: { a: ReturnType<typeof A>; b: ReturnType<typeof A> }[] = [
  { a: A([0.3, 1.7, 5.2], [0.45, 1.9, -2.2], 40), b: A([0.35, 1.7, 4.4], [0.5, 1.9, -2.2], 34) },
  { a: A([0.1, 1.55, 5.6], [0.15, 1.05, -2.0], 48), b: A([0.1, 1.5, 4.9], [0.15, 1.1, -2.0], 46) },
  { a: A([0.3, 1.5, 5.4], [0.3, 1.4, -2.2], 46), b: A([0.3, 1.6, 4.6], [0.35, 1.6, -2.3], 42) },
  { a: A([-0.1, 1.25, 3.6], [0.1, 1.2, 0.3], 42), b: A([0.0, 1.2, 3.0], [0.05, 1.15, 0.3], 38) },
  { a: A([0.3, 1.4, 4.8], [0.3, 1.3, -1.0], 46), b: A([0.4, 1.6, 3.6], [0.4, 1.6, -2.2], 38) },
  { a: A([-2.0, 1.3, 4.0], [-1.5, 1.2, -0.9], 46), b: A([1.8, 1.3, 4.0], [1.6, 1.2, -0.9], 46) },
  { a: A([-0.3, 1.5, 4.8], [0.4, 1.4, -2.2], 44), b: A([0.2, 1.5, 4.0], [0.5, 1.5, -2.2], 40) },
  { a: A([0.2, 1.4, 4.4], [0.3, 1.3, -1.4], 44), b: A([0.3, 1.4, 3.8], [0.4, 1.35, -1.4], 40) },
  { a: A([0.4, 1.6, 4.6], [0.5, 1.8, -2.2], 42), b: A([0.5, 1.7, 3.6], [0.5, 1.9, -2.2], 34) },
  { a: A([0.7, 1.3, 4.8], [0.6, 1.2, -2.2], 44), b: A([0.3, 1.4, 3.8], [0.1, 1.2, -1.2], 40) },
  { a: A([-0.05, 1.2, 3.4], [0.0, 1.2, 0.35], 40), b: A([0.0, 1.2, 4.2], [0.0, 1.2, -0.8], 44) },
  { a: A([0.3, 1.7, 3.6], [0.4, 1.8, -2.2], 38), b: A([0.2, 1.3, 3.6], [0.1, 1.3, -0.5], 42) },
];
export const BLOCKS: Block[] = GROUPS.map(([s0, s1], i) => {
  const f0 = st(s0), f1 = i === GROUPS.length - 1 ? TOTAL + 1 : st(GROUPS[i + 1][0]), c = CAM[i];
  return { f0, f1, keys: [k(f0, c.a.p, c.a.t, c.a.fov), k(f1 - 1, c.b.p, c.b.t, c.b.fov)] };
});
let forced: number | null = null;
export const forceSeg = (i: number | null) => { forced = i; };
export const blockIndex = (F: number) => forced ?? Math.max(0, BLOCKS.findIndex((b) => F >= b.f0 && F < b.f1));
const sm = (t: number) => { const u = Math.min(1, Math.max(0, t)); return u * u * (3 - 2 * u); };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const camAt = (F: number): Shot => {
  const ks = BLOCKS[blockIndex(F)].keys; if (F <= ks[0].f) return ks[0]; if (F >= ks[ks.length - 1].f) return ks[ks.length - 1];
  const a = ks[0], b = ks[1], t = sm((F - a.f) / (b.f - a.f));
  const L3 = (p: [number, number, number], q: [number, number, number]): [number, number, number] => [lerp(p[0], q[0], t), lerp(p[1], q[1], t), lerp(p[2], q[2], t)];
  return { pos: L3(a.pos, b.pos), target: L3(a.target, b.target), fov: lerp(a.fov, b.fov, t) };
};
