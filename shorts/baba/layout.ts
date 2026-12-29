// Baba Yaga Short · LAYOUT (metres, x right, y up, z towards the camera). 1 D (head width) = D_SCALE m.
export const FPS = 30, WIDTH = 1080, HEIGHT = 1920;
export const D_SCALE = 0.5;
export const HUT = { x: 0, z: -4.2, leg: 1.3 };
export const FENCE = { z: -2.2, gate: 0.9 };
export type Shot = { pos: [number, number, number]; target: [number, number, number]; fov: number };
export const m2D = (m: number) => m / D_SCALE;
