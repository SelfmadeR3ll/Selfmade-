// Medusa Short · SHOTS: twelve blocks, each ONE continuous camera glide in the one cave. 12-frame dissolves join them.
import type { Shot } from "./layout";
type K = { f: number } & Shot;
export interface Block { f0: number; f1: number; keys: K[] }
const k = (f: number, pos: [number, number, number], target: [number, number, number], fov: number): K => ({ f, pos, target, fov });
export const BLOCKS: Block[] = [
  { f0: 0, f1: 106, keys: [k(0, [-0.35, 1.5, 0.5], [-0.6, 1.5, -0.3], 26), k(105, [0, 1.5, 5.0], [0, 1.35, -2.5], 47)] },
  { f0: 106, f1: 338, keys: [k(106, [0, 1.45, 5.6], [0, 1.35, -2.6], 46), k(337, [0, 1.4, 3.6], [0, 1.5, -2.8], 42)] },
  { f0: 338, f1: 458, keys: [k(338, [0.5, 1.6, 0.0], [0.0, 1.9, -3.0], 36), k(457, [0.2, 1.75, -0.8], [0.0, 1.95, -3.0], 26)] },
  { f0: 458, f1: 553, keys: [k(458, [0.5, 1.5, 6.2], [0.4, 1.35, -0.5], 44), k(552, [0.5, 1.45, 5.2], [0.4, 1.35, 0.0], 44)] },
  { f0: 553, f1: 703, keys: [k(553, [0.7, 1.45, 3.0], [0.6, 1.35, 0.9], 30), k(702, [0.65, 1.45, 2.3], [0.6, 1.4, 0.9], 24)] },
  { f0: 703, f1: 832, keys: [k(703, [0.3, 1.25, 4.6], [0.4, 1.15, 0.9], 38), k(831, [0.4, 1.25, 4.0], [0.4, 1.2, 0.9], 36)] },
  { f0: 832, f1: 1120, keys: [k(832, [0.2, 1.3, 4.6], [0.4, 1.2, 0.9], 40), k(1000, [0.2, 1.35, 3.2], [0.3, 1.25, -0.5], 42), k(1119, [0.2, 1.4, 2.0], [0.3, 1.3, -2.0], 44)] },
  { f0: 1120, f1: 1213, keys: [k(1120, [0.25, 1.15, 1.2], [0.25, 1.35, -2.7], 46), k(1212, [0.2, 1.2, 0.9], [0.2, 1.4, -2.8], 44)] },
  { f0: 1213, f1: 1355, keys: [k(1213, [0.0, 1.3, 3.4], [0.0, 1.8, -3.0], 54), k(1354, [0.0, 1.4, 3.4], [-0.3, 2.2, -3.0], 54)] },
  { f0: 1355, f1: 1535, keys: [k(1355, [0.0, 1.5, 5.4], [0.0, 1.3, -2.6], 46), k(1534, [0.2, 1.5, 5.4], [0.3, 1.2, -0.3], 46)] },
  { f0: 1535, f1: 1750, keys: [k(1535, [0.2, 1.5, 5.4], [0.2, 1.25, 0.3], 50), k(1749, [0.25, 1.5, 4.8], [0.25, 1.3, 0.3], 50)] },
  { f0: 1750, f1: 1796, keys: [k(1750, [-0.5, 1.5, 3.8], [-0.75, 1.35, 0.4], 38), k(1795, [-0.5, 1.5, 3.3], [-0.75, 1.35, 0.4], 36)] },
];
let forced: number | null = null;
export const forceSeg = (i: number | null) => { forced = i; };
export const blockIndex = (F: number) => forced ?? Math.max(0, BLOCKS.findIndex((b) => F >= b.f0 && F < b.f1));
const sm = (t: number) => { const u = Math.min(1, Math.max(0, t)); return u * u * (3 - 2 * u); };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const camAt = (F: number): Shot => {
  const ks = BLOCKS[blockIndex(F)].keys; if (F <= ks[0].f) return ks[0]; if (F >= ks[ks.length - 1].f) return ks[ks.length - 1];
  let i = 0; while (F > ks[i + 1].f) i++; const a = ks[i], b = ks[i + 1]; if (b.f - a.f <= 1) return b; const t = sm((F - a.f) / (b.f - a.f));
  const L3 = (p: [number, number, number], q: [number, number, number]): [number, number, number] => [lerp(p[0], q[0], t), lerp(p[1], q[1], t), lerp(p[2], q[2], t)];
  return { pos: L3(a.pos, b.pos), target: L3(a.target, b.target), fov: lerp(a.fov, b.fov, t) };
};
