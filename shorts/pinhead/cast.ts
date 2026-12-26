// Pinhead Short · THE CAST (data only). Invented designs: no names, logos or symbols from any existing series.
import type { Style3 } from "../../kit/character/build";
import type { Face } from "../../kit/character/skeleton";

const SKIN = "#FFF3E3";
export interface CastMember { id: string; style: Style3; face: Face }

/** the CAPTAIN: a weary soldier in a long dark-green greatcoat, a light shirt, a brass belt band, short hair and a mustache. No hat (the kit has no peaked cap). */
export const CAPTAIN: CastMember = {
  id: "captain",
  style: { stripeA: "#3d5a3a", stripeB: "#F8EEDF", bandana: "#3d5a3a", dots: "#F8EEDF", skin: SKIN, skinShade: [0.82, 0.78, 0.94] as [number, number, number], width: 1.16,
    clothes: [{ t: "plain", color: "#3f5b3c" }, { t: "open", s0: 0.4, s1: 1.28, a0: 0.1, a1: 0.28, inner: "#F3E9D6" }, { t: "band", s0: 0.3, s1: 0.44, color: "#b08a34" },
      { t: "buttons", ang: 0.5, s0: 0.56, s1: 1.0, n: 3, r: 0.04, color: "#d9a93e" }, { t: "buttons", ang: -0.5, s0: 0.56, s1: 1.0, n: 3, r: 0.04, color: "#d9a93e" }],
    hat: null, hair: { color: "#2e2320", theta: 0.95 }, mark: { t: "mustache" },
    coatTail: { color: "#3f5b3c", lining: "#2a3d29", length: 1.0 } },
  face: { eyes: "moon", lid: 0.6, mouth: "line", mouthTilt: 0.1, mouthScale: 0.9, brows: { ang: 0.1, height: -0.02 }, eyesY: 0.035 },
};
