// Dracula Short · LAYOUT (metres, x right, y up, z towards the camera). 1 D (head width) = D_SCALE m.
export const FPS = 30, WIDTH = 1080, HEIGHT = 1920, FRAMES = 1933;
export const D_SCALE = 0.5;
export const m2D = (m: number) => m / D_SCALE;
export const OFFSET = { hall: 0, step: 30 } as const;
export type Place = keyof typeof OFFSET;
/** the front door is the same size inside and out */
export const DOOR = { w: 1.05, h: 2.15, z: -2.6 };
export const HALL = { w: 5.6, back: -2.6, h: 3.2 };
export type Shot = { pos: [number, number, number]; target: [number, number, number]; fov: number };
