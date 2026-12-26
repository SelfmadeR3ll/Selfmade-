// Dracula Short · SHOTS: seven blocks, each ONE place and ONE continuous camera glide (no cuts inside a place). Dissolves join the blocks.
import type { Place, Shot } from "./layout";
type K = { f: number } & Shot;
export interface Block { place: Place; f0: number; f1: number; keys: K[] }
const k = (f: number, pos: [number, number, number], target: [number, number, number], fov: number): K => ({ f, pos, target, fov });
export const BLOCKS: Block[] = [
  { place: "hall", f0: 0, f1: 310, keys: [k(0, [0.5, 1.55, -1.0], [0.22, 1.5, -2.6], 55), k(215, [0.5, 1.55, -1.25], [0.22, 1.5, -2.6], 52), k(309, [0.2, 1.45, 3.4], [0.15, 1.3, -1.3], 54)] },
  { place: "hall", f0: 310, f1: 459, keys: [k(310, [0.2, 1.45, 3.4], [0.15, 1.3, -1.3], 54), k(450, [0.5, 1.5, 0.4], [0.2, 1.55, -2.6], 40)] },
  { place: "hall", f0: 459, f1: 635, keys: [k(459, [0.1, 1.4, 1.8], [0.3, 1.25, -1.6], 50), k(560, [-0.1, 1.3, 0.2], [-0.3, 1.1, -2.2], 44), k(626, [-0.1, 1.3, -0.5], [-0.3, 1.25, -2.1], 36)] },
  { place: "hall", f0: 635, f1: 854, keys: [k(635, [-0.1, 1.3, -0.5], [-0.3, 1.25, -2.1], 36), k(778, [-0.12, 1.3, -0.55], [-0.3, 1.25, -2.1], 35), k(853, [-0.12, 1.3, -0.6], [-0.3, 1.25, -2.1], 35)] },
  { place: "step", f0: 854, f1: 1400, keys: [k(854, [30.7, 1.3, 2.6], [30, 1.25, -2.0], 52), k(1000, [30.5, 1.35, 1.4], [30, 1.3, -2.0], 44), k(1097, [30.6, 0.55, 1.0], [30, 0.6, -2.3], 54), k(1217, [30.5, 1.2, 0.6], [30.05, 1.2, -2.3], 42), k(1302, [30.3, 1.45, -0.8], [30, 1.4, -2.0], 30), k(1399, [30.3, 1.45, -0.85], [30, 1.4, -2.0], 29)] },
  { place: "hall", f0: 1400, f1: 1810, keys: [k(1400, [0.2, 1.45, 3.4], [0.15, 1.3, -1.3], 54), k(1520, [0.1, 1.4, 2.8], [0, 1.2, -1.8], 50), k(1700, [0.3, 1.3, 2.0], [0.1, 1.2, -1.6], 44), k(1809, [0.4, 1.25, 1.4], [0.1, 1.3, -1.7], 38)] },
  { place: "hall", f0: 1810, f1: 1933, keys: [k(1810, [0.3, 1.55, -1.25], [0, 1.5, -2.6], 52), k(1932, [0.3, 1.55, -1.0], [0, 1.5, -2.6], 55)] },
];
let forced: number | null = null;
export const forceSeg = (i: number | null) => { forced = i; };
export const blockIndex = (F: number) => forced ?? Math.max(0, BLOCKS.findIndex((b) => F >= b.f0 && F < b.f1));
export const placeAt = (F: number): Place => BLOCKS[blockIndex(F)].place;
const sm = (t: number) => { const u = Math.min(1, Math.max(0, t)); return u * u * (3 - 2 * u); };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const camAt = (F: number): Shot => {
  const ks = BLOCKS[blockIndex(F)].keys; if (F <= ks[0].f) return ks[0]; if (F >= ks[ks.length - 1].f) return ks[ks.length - 1];
  let i = 0; while (F > ks[i + 1].f) i++; const a = ks[i], b = ks[i + 1], t = sm((F - a.f) / (b.f - a.f));
  const L3 = (p: [number, number, number], q: [number, number, number]): [number, number, number] => [lerp(p[0], q[0], t), lerp(p[1], q[1], t), lerp(p[2], q[2], t)];
  return { pos: L3(a.pos, b.pos), target: L3(a.target, b.target), fov: lerp(a.fov, b.fov, t) };
};
