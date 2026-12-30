// La Llorona Short · numbers shared by the world, the sets and the poses.
export const FPS = 30, WIDTH = 1080, HEIGHT = 1920;
export const D_SCALE = 0.5;
export type Shot = { pos: [number, number, number]; target: [number, number, number]; fov: number };
export const m2D = (m: number) => m / D_SCALE;
