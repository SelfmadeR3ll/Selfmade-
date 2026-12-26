// Dracula Short · THE CAST (data only). Invented designs: no names, logos or looks from any existing film or series.
import type { Style3 } from "../../kit/character/build";
import type { Face } from "../../kit/character/skeleton";
const SKIN = "#FFF3E3", SHADE: [number, number, number] = [0.82, 0.78, 0.94];
export interface CastMember { id: string; style: Style3; face: Face }
const STY = (top: string, band: string, skin: string, hair: string, extra: Partial<Style3> = {}): Style3 => ({ stripeA: top, stripeB: "#F8EEDF", bandana: top, dots: "#F8EEDF", skin, skinShade: SHADE,
  clothes: [{ t: "plain", color: top }, { t: "band", s0: 0.3, s1: 0.44, color: band }], hat: null, hair: { color: hair, theta: 0.9 }, ...extra } as Style3);
/** YOU: a young person in a cream nightshirt under a teal cardigan, messy brown hair. */
export const YOU: CastMember = { id: "you", style: STY("#3f8a8c", "#e8d6b0", SKIN, "#6b4a2e", { width: 1.05 }), face: { eyes: "moon", lid: 0.15, mouth: "line", mouthScale: 0.9, brows: { ang: 0.15, height: 0.04 } } };
/** the BROTHER (the mocker): an orange jumper, yellow hair, a big easy smile. */
export const BROTHER: CastMember = { id: "brother", style: STY("#d4693a", "#2e2347", "#F6DDBF", "#e0b24a", { width: 1.18 }), face: { eyes: "moon", lid: 0.2, mouth: "smile", mouthScale: 1.1, brows: { ang: -0.1, height: 0.05 } } };
/** the GENTLEMAN: an original stand-in. Pale grey skin, slicked black hair, a long black coat with a high red-lined collar, a polite smile. */
export const GENTLEMAN: CastMember = { id: "gentleman", style: STY("#15131c", "#a8262e", "#d3d6e4", "#0c0a10", { width: 0.95, coatTail: { color: "#15131c", lining: "#a8262e", length: 1.4 },
  clothes: [{ t: "plain", color: "#15131c" }, { t: "open", s0: 0.4, s1: 1.28, a0: 0.1, a1: 0.28, inner: "#a8262e" }, { t: "band", s0: 0.3, s1: 0.44, color: "#a8262e" }],
  hair: { color: "#0c0a10", theta: 0.78 } }), face: { eyes: "moon", lid: 0.4, mouth: "smile", mouthScale: 0.8, brows: { ang: 0.2, height: 0 } } };
