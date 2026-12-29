// Baba Yaga Short · SHOTS: eleven blocks, each ONE continuous camera glide in the one forest. 12-frame dissolves join them.
import type { Shot } from "./layout";
import { SENT, TOTAL } from "./words";
type K = { f: number } & Shot;
export interface Block { f0: number; f1: number; keys: K[] }
const k = (f: number, pos: [number, number, number], target: [number, number, number], fov: number): K => ({ f, pos, target, fov });
const st = (s: number) => (s === 1 ? 0 : SENT[s - 1][0] - 6);
const A = (p: [number, number, number], t: [number, number, number], fov: number) => ({ p, t, fov });
const CAM: { a: ReturnType<typeof A>; b: ReturnType<typeof A> }[] = [
  { a: A([0.0, 3.4, 11.8], [0.0, 1.0, -2.0], 46), b: A([0.0, 3.0, 10.4], [0.0, 1.3, -1.6], 42) },
  { a: A([-2.6, 2.6, 9.0], [-2.3, 1.5, -1.0], 40), b: A([2.6, 2.6, 9.0], [2.3, 1.5, -1.0], 40) },
  { a: A([0.0, 3.4, 11.8], [0.0, 1.0, -2.0], 46), b: A([0.0, 3.0, 11.0], [0.0, 1.2, -1.8], 44) },
  { a: A([1.2, 1.7, 5.2], [2.3, 1.8, -0.9], 40), b: A([2.1, 1.9, 3.4], [2.3, 2.1, -0.9], 30) },
  { a: A([0.6, 1.9, 5.0], [1.1, 1.8, -0.9], 38), b: A([0.9, 2.0, 3.6], [1.0, 2.0, -0.9], 32) },
  { a: A([0.3, 0.9, 3.4], [0.0, 1.9, -4.2], 52), b: A([0.1, 1.2, 1.2], [0.0, 2.2, -4.2], 48) },
  { a: A([0.4, 1.9, 5.4], [0.4, 1.9, -1.0], 42), b: A([0.4, 2.0, 4.2], [0.35, 2.1, -0.4], 38) },
  { a: A([-0.25, 1.6, 5.6], [-0.1, 1.5, -1.0], 44), b: A([-0.2, 1.5, 4.4], [-0.05, 1.6, -1.0], 40) },
  { a: A([-0.2, 0.8, 5.2], [0.3, 1.9, 1.6], 46), b: A([0.0, 0.9, 4.3], [0.4, 2.0, 1.6], 42) },
  { a: A([0.3, 1.6, 3.8], [0.0, 2.2, -4.2], 46), b: A([0.1, 1.5, 5.4], [0.0, 2.1, -3.6], 50) },
  { a: A([0.0, 3.4, 11.8], [0.0, 1.0, -2.0], 46), b: A([0.0, 3.2, 11.0], [0.0, 1.1, -1.8], 45) },
];
export const BLOCKS: Block[] = CAM.map((c, i) => {
  const f0 = st(i + 1), f1 = i === CAM.length - 1 ? TOTAL + 1 : st(i + 2);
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
