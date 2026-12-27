// Anubis Short · SHOTS: twelve blocks, each ONE continuous camera glide in the one hall. 12-frame dissolves join them.
import type { Shot } from "./layout";
type K = { f: number } & Shot;
export interface Block { f0: number; f1: number; keys: K[] }
const k = (f: number, pos: [number, number, number], target: [number, number, number], fov: number): K => ({ f, pos, target, fov });
const MACRO = k(0, [0.55, 1.55, -0.9], [0.62, 1.55, -2.3], 36);
export const BLOCKS: Block[] = [
  { f0: 0, f1: 106, keys: [MACRO, k(105, [0.3, 1.5, 0.6], [0.3, 1.5, -2.3], 44)] },
  { f0: 106, f1: 327, keys: [k(106, [0.8, 1.5, 2.2], [0.3, 1.5, -2], 50), k(200, [0.0, 1.45, 2.9], [0, 1.5, -2], 52), k(326, [-0.5, 1.45, 3.0], [-0.3, 1.45, -2], 50)] },
  { f0: 327, f1: 490, keys: [k(327, [0.2, 1.3, 1.7], [0.15, 1.2, -1.8], 46), k(420, [0.1, 1.35, 1.2], [0.1, 1.3, -1.9], 42), k(489, [-0.1, 1.4, 0.8], [-0.5, 1.35, -2.2], 38)] },
  { f0: 490, f1: 712, keys: [k(490, [0.0, 1.45, 1.9], [0, 1.4, -2.3], 44), k(600, [0.0, 1.45, 1.8], [0, 1.4, -2.3], 44), k(711, [0.4, 1.5, 0.6], [0.45, 1.45, -2.3], 34)] },
  { f0: 712, f1: 893, keys: [k(712, [-0.4, 1.4, 0.3], [1.12, 1.3, -1.75], 36), k(800, [-0.35, 1.4, 0.1], [1.12, 1.3, -1.75], 33), k(892, [0.5, 1.5, 1.9], [-0.4, 1.9, -4.2], 48)] },
  { f0: 893, f1: 1219, keys: [k(893, [0.15, 1.35, 1.2], [-0.5, 1.3, -2.3], 40), k(1140, [0.1, 1.3, -0.2], [-0.6, 1.3, -2.3], 30), k(1218, [0.1, 1.3, -0.3], [-0.6, 1.3, -2.3], 29)] },
  { f0: 1219, f1: 1335, keys: [k(1219, [-0.4, 1.35, 0.4], [1.12, 1.3, -1.75], 36), k(1334, [-0.35, 1.35, 0.1], [1.12, 1.3, -1.75], 32)] },
  { f0: 1335, f1: 1456, keys: [k(1335, [0.8, 0.45, 0.4], [0.1, 0.7, -2.0], 52), k(1455, [0.3, 0.5, -0.5], [0.0, 0.7, -2.0], 44)] },
  { f0: 1456, f1: 1531, keys: [k(1456, [1.4, 1.5, 0.4], [1.75, 1.45, -3.0], 38), k(1530, [1.35, 1.5, 0.1], [1.75, 1.45, -3.0], 34)] },
  { f0: 1531, f1: 1647, keys: [k(1531, [-0.4, 1.35, 0.5], [1.12, 1.3, -1.75], 36), k(1646, [-0.35, 1.35, 0.1], [1.12, 1.3, -1.75], 30)] },
  { f0: 1647, f1: 1746, keys: [k(1647, [0.1, 1.2, 2.6], [0.0, 1.2, -1.8], 52), k(1745, [0.0, 1.2, 1.9], [0.0, 1.2, -1.8], 48)] },
  { f0: 1746, f1: 1808, keys: [k(1746, [0.82, 1.85, -0.9], [0.9, 1.85, -2.3], 36), k(1807, [0.82, 1.85, -0.9], [0.9, 1.85, -2.3], 36)] },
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
