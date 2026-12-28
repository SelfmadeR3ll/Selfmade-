// Bloody Mary Short · SHOTS: twelve blocks, each ONE continuous camera glide in the one bathroom. 12-frame dissolves join them.
import type { Shot } from "./layout";
import { SENT, TOTAL } from "./words";
type K = { f: number } & Shot;
export interface Block { f0: number; f1: number; keys: K[] }
const k = (f: number, pos: [number, number, number], target: [number, number, number], fov: number): K => ({ f, pos, target, fov });
const st = (s: number) => (s === 1 ? 0 : SENT[s - 1][0] - 6);          // block start = 6 frames before the sentence
const GROUPS: [number, number][] = [[1, 1], [2, 2], [3, 3], [4, 5], [6, 8], [9, 10], [11, 11], [12, 12], [13, 14], [15, 15], [16, 16], [17, 18]];
const KEYS: [number, number, number][][] = [
  [[-0.2, 1.35, 1.8], [-0.4, 1.35, -2.4], [34]] as never, [[0.5, 1.15, 3.9], [0.4, 1.15, -1], [48]] as never,
];
const A = (p: [number, number, number], t: [number, number, number], fov: number) => ({ p, t, fov });
const CAM: { a: ReturnType<typeof A>; b: ReturnType<typeof A> }[] = [
  { a: A([-0.2, 1.35, 2.7], [-0.4, 1.35, -2.4], 36), b: A([0, 1.3, 3.4], [-0.2, 1.3, -2.0], 44) },
  { a: A([0.5, 1.15, 3.9], [0.4, 1.15, -1], 48), b: A([0.6, 1.2, 3.4], [0.5, 1.2, -1], 44) },
  { a: A([-0.1, 1.25, 3.6], [-0.3, 1.25, -1.4], 46), b: A([-0.3, 1.3, 2.8], [-0.4, 1.3, -2], 40) },
  { a: A([0.1, 1.3, 3.5], [0, 1.3, -2.4], 44), b: A([0.1, 1.3, 3.0], [0, 1.3, -2.6], 40) },
  { a: A([0.05, 1.3, 3.3], [0, 1.3, -2.4], 40), b: A([0, 1.3, 2.8], [0, 1.3, -2.6], 34) },
  { a: A([0.3, 1.2, 4.2], [0.2, 1.1, -1.2], 46), b: A([0.2, 1.2, 3.5], [0, 1.1, -1.2], 44) },
  { a: A([0.1, 1.3, 3.3], [0, 1.3, -2.5], 42), b: A([0.1, 1.3, 2.8], [0, 1.35, -2.6], 38) },
  { a: A([0, 1.3, 3.7], [0, 1.2, -2.6], 46), b: A([0, 1.25, 3.1], [0, 1.2, -3.0], 42) },
  { a: A([0.8, 1.25, 3.8], [0.2, 1.1, -1.2], 46), b: A([-0.4, 1.25, 3.6], [-0.2, 1.1, -1.2], 46) },
  { a: A([0, 1.3, 3.3], [-0.1, 1.3, -2.4], 42), b: A([-0.05, 1.3, 2.8], [-0.1, 1.3, -2.6], 38) },
  { a: A([0.6, 1.2, 4.2], [0.5, 1.15, -0.8], 48), b: A([0.9, 1.2, 3.6], [0.6, 1.15, -0.8], 46) },
  { a: A([0.1, 1.15, 3.9], [-0.05, 1.2, -1.0], 46), b: A([0.15, 1.2, 3.1], [0.1, 1.25, -0.6], 38) },
];
void KEYS;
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
