// Bloody Mary Short · LAYOUT (metres, x right, y up, z towards the camera). 1 D (head width) = D_SCALE m.
export const FPS = 30, WIDTH = 1080, HEIGHT = 1920;
export const D_SCALE = 0.5;
export const m2D = (m: number) => m / D_SCALE;
export const ROOM = { w: 4.6, back: -2.4, h: 3.0 };
export const MIRROR = { x: 0.0, w: 1.7, y0: 0.35, y1: 2.75, depth: 1.5 };
export type Shot = { pos: [number, number, number]; target: [number, number, number]; fov: number };
