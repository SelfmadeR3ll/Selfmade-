// Anubis Short · THE CAST (data only). Original stand-ins: no look taken from any film, game or series.
import type { Style3 } from "../../kit/character/build";
import type { Face } from "../../kit/character/skeleton";
const SKIN = "#FFF3E3", SHADE: [number, number, number] = [0.82, 0.78, 0.94];
export interface CastMember { id: string; style: Style3; face: Face }
const STY = (top: string, band: string, skin: string, hair: string | null, extra: Partial<Style3> = {}): Style3 => ({ stripeA: top, stripeB: "#F8EEDF", bandana: top, dots: "#F8EEDF", skin, skinShade: SHADE,
  clothes: [{ t: "plain", color: top }, { t: "band", s0: 0.3, s1: 0.44, color: band }], hat: null, ...(hair ? { hair: { color: hair, theta: 0.9 } } : {}), ...extra } as Style3);
/** YOU: the person who has just died. A cream linen tunic, a teal collar, messy brown hair, worried eyes. */
export const YOU: CastMember = { id: "you", style: STY("#efe3c6", "#3f8a8c", SKIN, "#6b4a2e", { width: 1.05 }), face: { eyes: "moon", lid: 0, mouth: "line", mouthScale: 0.9, brows: { ang: 0.3, height: 0.1 } } };
/** the JACKAL-HEADED GOD (original stand-in): charcoal head with tall ears (added in the scene), a gold collar over a black kilt top, calm gold eyes. */
export const JACKAL: CastMember = { id: "jackal", style: STY("#1d1b26", "#e3b13c", "#5a5266", null, { width: 1.15, size: 1.12, clothes: [{ t: "plain", color: "#1d1b26" }, { t: "band", s0: 0.28, s1: 0.5, color: "#e3b13c" }] }),
  face: { eyes: "moon", lid: 0.25, mouth: "line", mouthScale: 0.8, brows: { ang: 0.15, height: 0 } } };
/** THOTH (original stand-in): a pale head with a long curved beak (added in the scene), a black wig band and a gold collar over a white linen tunic. */
export const THOTH: CastMember = { id: "thoth", style: STY("#f4ecd8", "#e3b13c", "#f3ecdc", "#15131c", { width: 0.98, hair: { color: "#15131c", theta: 0.62 } }), face: { eyes: "moon", lid: 0.1, mouth: "line", mouthScale: 0.6, brows: { ang: 0.1, height: 0 } } };
