// Baba Yaga Short · THE CAST (data only). Original designs from public-domain folklore.
import type { Style3 } from "../../kit/character/build";
import type { Face } from "../../kit/character/skeleton";
const SHADE: [number, number, number] = [0.8, 0.8, 0.96];
export interface CastMember { id: string; style: Style3; face: Face }
const STY = (top: string, band: string, skin: string, hair: string | null, extra: Partial<Style3> = {}): Style3 => ({ stripeA: top, stripeB: "#F8EEDF", bandana: top, dots: "#F8EEDF", skin, skinShade: SHADE,
  clothes: [{ t: "plain", color: top }, { t: "band", s0: 0.3, s1: 0.44, color: band }], hat: null, ...(hair ? { hair: { color: hair, theta: 0.9 } } : {}), ...extra } as Style3);
/** YOU: the series' purple pyjamas. */
export const HERO: CastMember = { id: "hero", style: STY("#7a5cc4", "#e8d4ff", "#FFF3E3", "#3b2a22", { width: 1.05 }), face: { eyes: "O", lid: 0, mouth: "o", mouthScale: 0.8, brows: { ang: 0.3, height: 0.1 } } };
/** BABA YAGA: tall and bent, green-grey skin, a long grey wild-hair hood, a moss-green dress with a rust sash, a wide grin. Original design. */
export const BABA: CastMember = { id: "baba", style: { ...STY("#8a3a30", "#3a2a22", "#b9c4a0", "#ecece8", { width: 1.15, size: 1.45 }), hair: { color: "#ecece8", theta: 2.35, amp: 0.25, spikes: 14, tufts: 10, vol: 0.05 }, coatTail: { color: "#6d6a66", lining: "#4a4844", length: 1.1 }, mark: { t: "hooknose" } } as Style3, face: { eyes: "chevron", lid: 0, mouth: "smile", mouthScale: 1.4, brows: { ang: -0.6, height: 0.12 } } };
/** THE RIDERS: a white, a red and a black cloaked rider. Faceless hoods. */
const RIDER = (c: string, b: string, skin: string, hair: string): CastMember => ({ id: "rider_" + c, style: { ...STY(c, b, skin, hair, { width: 1.1, size: 1.5 }), hair: { color: hair, theta: 2.5 } } as Style3, face: { eyes: "blank", lid: 0, mouth: "line", mouthScale: 0.9, brows: { ang: 0, height: 0 } } });
export const WHITE: CastMember = RIDER("#eef0f6", "#c9ccd8", "#dcdfe8", "#e8eaf2");
export const RED: CastMember = RIDER("#c8312f", "#f0c040", "#d9a273", "#7a1d1d");
export const BLACK: CastMember = RIDER("#16171f", "#6a1a3a", "#8d8f9c", "#08080c");
