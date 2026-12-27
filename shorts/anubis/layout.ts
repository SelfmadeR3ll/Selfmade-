// Anubis Short · LAYOUT (metres, x right, y up, z towards the camera). 1 D (head width) = D_SCALE m.
export const FPS = 30, WIDTH = 1080, HEIGHT = 1920;
export const D_SCALE = 0.5;
export const m2D = (m: number) => m / D_SCALE;
/** the Hall of Two Truths: the scale stands in the middle, the 42 judges are painted along the back wall */
export const HALL = { w: 8, back: -4.2, h: 3.6 };
export const SCALE = { x: 0, z: -2.3, beamY: 2.05, arm: 0.62, pillarH: 2.15 };
export type Shot = { pos: [number, number, number]; target: [number, number, number]; fov: number };
