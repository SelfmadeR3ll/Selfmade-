// Bloody Mary Short · THE CAST (data only). Original designs.
import type { Style3 } from "../../kit/character/build";
import type { Face } from "../../kit/character/skeleton";
const SHADE: [number, number, number] = [0.8, 0.8, 0.96];
export interface CastMember { id: string; style: Style3; face: Face }
const STY = (top: string, band: string, skin: string, hair: string | null, extra: Partial<Style3> = {}): Style3 => ({ stripeA: top, stripeB: "#F8EEDF", bandana: top, dots: "#F8EEDF", skin, skinShade: SHADE,
  clothes: [{ t: "plain", color: top }, { t: "band", s0: 0.3, s1: 0.44, color: band }], hat: null, ...(hair ? { hair: { color: hair, theta: 0.9 } } : {}), ...extra } as Style3);
/** YOU: sleepover pyjamas (purple top, pale collar), messy brown hair, wide worried eyes. */
export const HERO: CastMember = { id: "hero", style: STY("#7a5cc4", "#e8d4ff", "#FFF3E3", "#3b2a22", { width: 1.05 }), face: { eyes: "O", lid: 0, mouth: "o", mouthScale: 0.8, brows: { ang: 0.3, height: 0.1 } } };
/** BLOODY MARY: a pale grey-white figure with long black hair and a torn night-gown, glowing blank eyes. Original design. */
export const MARY: CastMember = { id: "mary", style: { ...STY("#c9ccd8", "#7a2a34", "#c9c4cc", "#17121a", { width: 1.2, size: 1.3 }), hair: { color: "#17121a", theta: 1.9 } } as Style3, face: { eyes: "blank", lid: 0, mouth: "line", mouthScale: 0.8, brows: { ang: 0, height: 0 } } };
/** two FRIENDS at the door (pyjamas, giggling). */
export const FRIEND_A: CastMember = { id: "fa", style: STY("#3fa39a", "#f4ead0", "#f0cba8", "#6b3f1f", { width: 1.0 }), face: { eyes: "moon", lid: 0.1, mouth: "smile", mouthScale: 1.0, brows: { ang: 0, height: 0.05 } } };
export const FRIEND_B: CastMember = { id: "fb", style: STY("#d86a8c", "#f4ead0", "#e0b48c", "#1d1b26", { width: 1.0 }), face: { eyes: "moon", lid: 0.1, mouth: "smile", mouthScale: 1.0, brows: { ang: 0, height: 0.05 } } };
