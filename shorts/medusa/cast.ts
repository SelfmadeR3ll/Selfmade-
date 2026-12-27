// Medusa Short · THE CAST (data only). Original designs: no look taken from any film, game or series.
import type { Style3 } from "../../kit/character/build";
import type { Face } from "../../kit/character/skeleton";
const SKIN = "#FFF3E3", SHADE: [number, number, number] = [0.82, 0.8, 0.94];
export interface CastMember { id: string; style: Style3; face: Face }
const STY = (top: string, band: string, skin: string, hair: string | null, extra: Partial<Style3> = {}): Style3 => ({ stripeA: top, stripeB: "#F8EEDF", bandana: top, dots: "#F8EEDF", skin, skinShade: SHADE,
  clothes: [{ t: "plain", color: top }, { t: "band", s0: 0.3, s1: 0.44, color: band }], hat: null, ...(hair ? { hair: { color: hair, theta: 0.9 } } : {}), ...extra } as Style3);
/** YOU (the hero): a short blue tunic with a bronze belt, a red cape, dark curly hair. */
export const HERO: CastMember = { id: "hero", style: STY("#3f6fb0", "#c98a3e", SKIN, "#3b2a22", { width: 1.05, coatTail: { color: "#c8442f", lining: "#8a2a22", length: 0.9 } }), face: { eyes: "O", lid: 0, mouth: "o", mouthScale: 0.8, brows: { ang: 0.3, height: 0.1 } } };
/** MEDUSA: sea-green skin, a dark green dress with a gold belt, asleep; her snakes are added in the scene. */
export const MEDUSA: CastMember = { id: "medusa", style: STY("#24473f", "#e3b13c", "#a9d0a2", null, { width: 1.15, size: 1.1 }), face: { eyes: "moon", lid: 0.95, mouth: "line", mouthScale: 0.7, brows: { ang: 0, height: 0 } } };
/** the two immortal SISTERS: bigger, duller, bronze-grey skin, asleep. */
export const SISTER: CastMember = { id: "sister", style: STY("#3a3a2e", "#9a7a3a", "#8fb09a", null, { width: 1.3, size: 1.35 }), face: { eyes: "moon", lid: 0.95, mouth: "line", mouthScale: 0.9, brows: { ang: 0, height: 0 } } };
/** a STATUE: everyone who looked. Stone grey, stuck in a frightened pose. */
export const STATUE: CastMember = { id: "statue", style: STY("#5d666c", "#4f585e", "#6b757b", "#59626a", { width: 1.05 }), face: { eyes: "O", lid: 0, mouth: "o", mouthScale: 1.1, brows: { ang: 0.35, height: 0.12 } } };
