// Charon Short · THE CAST (data only). Original designs.
import type { Style3 } from "../../kit/character/build";
import type { Face } from "../../kit/character/skeleton";
const SHADE: [number, number, number] = [0.8, 0.8, 0.96];
export interface CastMember { id: string; style: Style3; face: Face }
const STY = (top: string, band: string, skin: string, hair: string | null, extra: Partial<Style3> = {}): Style3 => ({ stripeA: top, stripeB: "#F8EEDF", bandana: top, dots: "#F8EEDF", skin, skinShade: SHADE,
  clothes: [{ t: "plain", color: top }, { t: "band", s0: 0.3, s1: 0.44, color: band }], hat: null, ...(hair ? { hair: { color: hair, theta: 0.9 } } : {}), ...extra } as Style3);
/** YOU: the same purple pyjamas as the series (you died in your sleep clothes), wide scared eyes. */
export const HERO: CastMember = { id: "hero", style: STY("#7a5cc4", "#e8d4ff", "#FFF3E3", "#3b2a22", { width: 1.05 }), face: { eyes: "O", lid: 0, mouth: "o", mouthScale: 0.8, brows: { ang: 0.3, height: 0.1 } } };
/** CHARON: tall, grey-green skin, a black hood (long dark hair drawn down over the head), a black robe with a pale rope belt, hollow glowing eyes. Original design. */
export const CHARON: CastMember = { id: "charon", style: { ...STY("#1b1d28", "#8d8f9c", "#aab7b0", "#08080c", { width: 1.15, size: 1.6 }), hair: { color: "#08080c", theta: 2.5 } } as Style3, face: { eyes: "blank", lid: 0, mouth: "line", mouthScale: 0.9, brows: { ang: 0, height: 0 } } };

const SOULHAIR = ["#2a2a33", "#5b4a3a", "#8a8a96", "#1d1b26", "#6b5a4a"];
/** the waiting souls: pale blue-grey, sad. */
export const SOUL = (i: number): CastMember => ({ id: "soul" + i, style: STY("#8f9cb8", "#69758f", "#cdd6e4", SOULHAIR[i % 5], { width: 1.0 }), face: { eyes: "line", lid: 0, mouth: "line", mouthScale: 0.8, brows: { ang: 0.5, height: 0.15 } } });
/** the strong hero of the old story (original): orange tunic, tan skin, wide shoulders. */
export const STRONG: CastMember = { id: "strong", style: STY("#d9772b", "#f0e2c0", "#d9a273", "#3a2415", { width: 1.5, size: 1.25 }), face: { eyes: "chevron", lid: 0, mouth: "o", mouthScale: 1.2, brows: { ang: -0.5, height: 0.05 } } };
/** the man who argued over the fare (original): green tunic, round glasses-free face, big gestures. */
export const MAN: CastMember = { id: "man", style: STY("#4a9a5c", "#f4ead0", "#f0c9a0", "#3a3a40", { width: 1.0 }), face: { eyes: "O", lid: 0, mouth: "o", mouthScale: 1.1, brows: { ang: -0.4, height: 0.1 } } };
