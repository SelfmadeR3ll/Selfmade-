// Pinhead Short · LAYOUT: where things are, as plain numbers. Metres. x right, y up, z towards the camera. 1 D (head width) = D_SCALE m.
export const FPS = 30, WIDTH = 1080, HEIGHT = 1920, FRAMES = 1939;
export const D_SCALE = 0.5;
export const m2D = (m: number) => m / D_SCALE;

/** the table in the captain's room: top surface at TABLE.top, centred at TABLE.at */
export const TABLE = { at: [0, -0.1] as [number, number], w: 1.6, d: 0.85, top: 0.76 };
/** the cube stands in the middle of the table top */
export const CUBE = { at: [0, -0.05] as [number, number], size: 0.4 };
export const CANDLE = { at: [0.55, -0.15] as [number, number] };
export const CAPTAIN_AT: [number, number] = [0, -1.05];
export const ROOM = { w: 5.6, back: -2.4, h: 3.1 };

export type Shot = { pos: [number, number, number]; target: [number, number, number]; fov: number };
/** establishing frame (row 1 end / row 20 loop frame): wide, slightly high, pushing in slowly */
export const cam = (F: number): Shot => { const k = Math.min(1, F / (FRAMES - 1));
  return { pos: [0.5 - 0.2 * k, 1.85, 2.7 - 0.3 * k], target: [0, 1.12, -0.5], fov: 46 - 2 * k }; };
