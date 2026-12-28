// Charon Short · LAYOUT (metres, x right, y up, z towards the camera). 1 D (head width) = D_SCALE m.
export const FPS = 30, WIDTH = 1080, HEIGHT = 1920;
export const D_SCALE = 0.5;
export const m2D = (m: number) => m / D_SCALE;
export const RIVER = { bank: -1.7, far: -16 };
export const BOAT = { x: 0.7, z: -2.4, len: 3.4, w: 0.95 };
export type Shot = { pos: [number, number, number]; target: [number, number, number]; fov: number };
