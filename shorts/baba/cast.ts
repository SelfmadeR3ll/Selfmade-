// Baba Yaga Short · THE CAST (data only). Original designs from public-domain folklore.
import type { Style3 } from "../../kit/character/build";
import type { Face } from "../../kit/character/skeleton";
const SHADE: [number, number, number] = [0.8, 0.8, 0.96];
export interface CastMember { id: string; style: Style3; face: Face }
const STY = (top: string, band: string, skin: string, hair: string | null, extra: Partial<Style3> = {}): Style3 => ({ stripeA: top, stripeB: "#F8EEDF", bandana: top, dots: "#F8EEDF", skin, skinShade: SHADE,
  clothes: [{ t: "plain", color: top }, { t: "band", s0: 0.3, s1: 0.44, color: band }], hat: null, ...(hair ? { hair: { color: hair, theta: 0.9 } } : {}), ...extra } as Style3);
/** YOU: a village girl in a blue sarafan, white apron, a folk headdress and a long dark braid. Original design. */
export const HERO: CastMember = { id: "hero", style: { ...STY("#2f5fa8", "#d6453a", "#f7dcc4", "#3b2417", { width: 1.0 }),
  clothes: [{ t: "plain", color: "#2f5fa8" }, { t: "panel", s0: 0.12, s1: 0.78, a: 0.5, color: "#f4efe4" }, { t: "band", s0: 0.34, s1: 0.45, color: "#d6453a" }],
  hat: { t: "kokoshnik", color: "#d6453a", pearl: "#fff6d8" }, hair: { color: "#3b2417", theta: 1.15 }, ponytail: { color: "#3b2417", band: "#d6453a", length: 1.5 } } as Style3,
  face: { eyes: "big", lid: 0, mouth: "o", mouthScale: 0.8, brows: { ang: 0.3, height: 0.12 } } };
/** THE STEPMOTHER: tall, pale, plum dress with a black fur collar, a tall hair bun with a gold pin, cold narrow eyes. Original design. */
export const STEPMOTHER: CastMember = { id: "stepmother", style: { ...STY("#4a1f3d", "#e0b040", "#f3dfd2", null, { width: 1.0, size: 1.22 }),
  clothes: [{ t: "plain", color: "#4a1f3d" }, { t: "open", s0: 0.1, s1: 0.8, a0: 0.3, a1: 0.12, inner: "#15090f" }, { t: "band", s0: 0.4, s1: 0.5, color: "#e0b040" }],
  hat: { t: "bun", color: "#1b1418", pin: "#e0b040" }, furCollar: { color: "#1a1218" }, earring: { side: 1, color: "#e0b040" }, coatTail: { color: "#34162c", lining: "#15090f", length: 1.2 } } as Style3,
  face: { eyes: "arc", lid: 0, mouth: "line", mouthScale: 0.9, brows: { ang: -0.75, height: 0.1 } } };
/** BABA YAGA: bent, white wild hair, hooked nose, iron teeth, red tunic, ragged grey skirt and shawl. Original design. */
export const BABA: CastMember = { id: "baba", style: { ...STY("#8a3a30", "#3a2a22", "#b9c4a0", "#ecece8", { width: 1.15, size: 1.45 }), hair: { color: "#ecece8", theta: 2.35, amp: 0.25, spikes: 14, tufts: 10, vol: 0.05 }, coatTail: { color: "#6d6a66", lining: "#4a4844", length: 1.1 }, furCollar: { color: "#5a5650" }, mark: { t: "hooknose" } } as Style3, face: { eyes: "chevron", lid: 0, mouth: "teeth", teethColor: "#8a96a6", mouthScale: 1.15, brows: { ang: -0.6, height: 0.12 } } };
const CLOAK = (c: string, lin: string) => ({ color: c, lining: lin, length: 1.25 });
/** THE WHITE RIDER, BRIGHT DAWN: pale gold, a halo, long golden hair, a white cloak, a calm smile. Original design. */
export const WHITE: CastMember = { id: "rider_white", style: { ...STY("#f3f1ea", "#e3b84a", "#fbeedd", null, { width: 1.1, size: 1.5 }), hat: { t: "crown", color: "#e3b84a", gem: "#fff2b0", rays: 0, halo: "#ffe28a" }, hair: { color: "#f0d890", theta: 2.3, amp: 0.2, tufts: 8, vol: 0.05 }, coatTail: CLOAK("#f6f4ee", "#e3b84a") } as Style3, face: { eyes: "arc", lid: 0, mouth: "smile", mouthScale: 1.0, brows: { ang: 0.2, height: 0.12 } } };
/** THE RED RIDER, THE ROUND SUN: tan skin, a gold ray crown, flame-orange hair, a crimson cloak, a fierce smirk. Original design. */
export const RED: CastMember = { id: "rider_red", style: { ...STY("#c8312f", "#f0c040", "#d9a273", null, { width: 1.1, size: 1.5 }), hat: { t: "crown", color: "#f0b429", gem: "#ff5a1f", rays: 9 }, hair: { color: "#ff7a1a", theta: 2.0, amp: 0.3, spikes: 12, vol: 0.05 }, coatTail: CLOAK("#a3201f", "#f0b429") } as Style3, face: { eyes: "chevron", lid: 0, mouth: "smirk", mouthScale: 1.1, brows: { ang: -0.5, height: 0.1 } } };
/** THE BLACK RIDER, DARK NIGHT: ash-grey skin, a deep hood, a glowing glare, a violet-black cloak. Original design. */
export const BLACK: CastMember = { id: "rider_black", style: { ...STY("#15161f", "#6a3a9a", "#8d90a8", null, { width: 1.1, size: 1.55 }), hat: { t: "hood", color: "#15161f", trim: "#6a3a9a", peak: 0.14 }, coatTail: CLOAK("#0d0d16", "#3a2a6a") } as Style3, face: { eyes: "ring", lid: 0, mouth: "line", mouthScale: 0.9, brows: null } };
