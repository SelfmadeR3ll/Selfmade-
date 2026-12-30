// La Llorona Short · THE CAST (data only). Original designs from public folklore.
import type { Style3 } from "../../kit/character/build";
import type { Face } from "../../kit/character/skeleton";
const SHADE: [number, number, number] = [0.8, 0.8, 0.96];
export interface CastMember { id: string; style: Style3; face: Face }
const STY = (top: string, band: string, skin: string, hair: string | null, extra: Partial<Style3> = {}): Style3 => ({ stripeA: top, stripeB: "#F8EEDF", bandana: top, dots: "#F8EEDF", skin, skinShade: SHADE,
  clothes: [{ t: "plain", color: top }, { t: "band", s0: 0.3, s1: 0.44, color: band }], hat: null, ...(hair ? { hair: { color: hair, theta: 0.9 } } : {}), ...extra } as Style3);
/** YOU: a kid on the way home in a yellow rain jacket with the hood up, brown skin, wide eyes. Original design. */
export const HERO: CastMember = { id: "hero", style: { ...STY("#f2c230", "#2a6f97", "#b97a50", null, { width: 1.0, size: 0.95 }),
  clothes: [{ t: "plain", color: "#f2c230" }, { t: "band", s0: 0.14, s1: 0.2, color: "#2a6f97" }, { t: "buttons", ang: 0, s0: 0.3, s1: 0.8, n: 3, r: 0.03, color: "#8a5a10" }],
  hat: { t: "hood", color: "#f2c230", trim: "#d98a1a", peak: 0.1 } } as Style3,
  face: { eyes: "big", lid: 0, mouth: "o", mouthScale: 0.8, brows: { ang: 0.3, height: 0.12 } } };
/** LA LLORONA, the ghost: tall, moon-pale, a long white dress with a wet teal hem, a thin white veil, long black hair, a wide sorrowful wail. Original design. */
export const LLORONA: CastMember = { id: "llorona", style: { ...STY("#eef2f8", "#3a8f9a", "#b9cde6", "#0a0a12", { width: 1.05, size: 1.35 }),
  clothes: [{ t: "plain", color: "#eef2f8" }, { t: "band", s0: 0.0, s1: 0.16, color: "#3a8f9a" }, { t: "band", s0: 0.42, s1: 0.5, color: "#9fb4cc" }],
  hat: { t: "hood", color: "#f4f7fb", trim: "#9fb4cc", peak: 0.08 }, hair: { color: "#0a0a12", theta: 1.1, amp: 0.1, tufts: 6, vol: 0.05, fall: { phi: 1.6, width: 0.9, length: 0.5 } }, furCollar: { color: "#0a0a12" },
  coatTail: { color: "#e6ecf5", lining: "#3a8f9a", length: 1.7 } } as Style3,
  face: { eyes: "arc", lid: 0, mouth: "o", mouthScale: 1.7, mouthOpen: 1, brows: { ang: 0.8, height: 0.15 } } };
/** THE BRIDE: La Llorona before, warm-skinned, a white dress with red flowers, black hair, a flower in her hair. Original design. */
export const BRIDE: CastMember = { id: "bride", style: { ...STY("#fbf6ee", "#d6453a", "#c88a5a", "#14100e", { width: 1.05, size: 1.25 }),
  clothes: [{ t: "plain", color: "#fbf6ee" }, { t: "band", s0: 0.1, s1: 0.2, color: "#d6453a" }, { t: "band", s0: 0.44, s1: 0.52, color: "#d6453a" }],
  hair: { color: "#14100e", theta: 1.15, amp: 0.1, tufts: 4, vol: 0.05 }, furCollar: { color: "#14100e" }, hat: { t: "crown", color: "#d6453a", gem: "#f2c230", rays: 5 }, coatTail: { color: "#f4eee2", lining: "#e8dcc8", length: 1.4 } } as Style3,
  face: { eyes: "big", lid: 0, mouth: "o", mouthScale: 0.8, brows: { ang: 0.5, height: 0.13 } } };
/** THE HUSBAND: a rancher in a straw hat, brown vest, a self-satisfied smirk. Original design. */
export const HUSBAND: CastMember = { id: "husband", style: { ...STY("#6a4a2e", "#c8a050", "#c48a5e", null, { width: 1.05, size: 1.15 }),
  clothes: [{ t: "plain", color: "#efe6d2" }, { t: "open", s0: 0.1, s1: 0.8, a0: 0.3, a1: 0.12, inner: "#efe6d2" }, { t: "band", s0: 0.4, s1: 0.5, color: "#6a4a2e" }],
  hat: { t: "straw", color: "#d8b868", band: "#a8321f" } } as Style3,
  face: { eyes: "chevron", lid: 0, mouth: "smirk", mouthScale: 1.0, brows: { ang: -0.4, height: 0.1 } } };
/** THE OTHER WOMAN: a red dress with gold trim, a tall bun with a gold pin, a proud look. Original design. */
export const OTHER: CastMember = { id: "other", style: { ...STY("#b3262c", "#e0b040", "#e2b48c", null, { width: 1.0, size: 1.15 }),
  hat: { t: "bun", color: "#1b1418", pin: "#e0b040" }, earring: { side: 1, color: "#e0b040" } } as Style3,
  face: { eyes: "arc", lid: 0, mouth: "smirk", mouthScale: 0.9, brows: { ang: -0.3, height: 0.11 } } };
/** MOM: a warm orange shawl, grey hair in a bun, a stern worried look; she tells you never to go near the river. Original design. */
export const MOM: CastMember = { id: "mom", style: { ...STY("#d9822b", "#7a3a1a", "#b8764c", null, { width: 1.1, size: 1.1 }),
  clothes: [{ t: "plain", color: "#4a6f8a" }, { t: "panel", s0: 0.1, s1: 0.8, a: 0.55, color: "#e8d8b8" }, { t: "band", s0: 0.4, s1: 0.5, color: "#d9822b" }],
  hat: { t: "bun", color: "#9a9a9e", pin: "#d9822b" }, furCollar: { color: "#d9822b" } } as Style3,
  face: { eyes: "big", lid: 0, mouth: "line", mouthScale: 1.0, brows: { ang: 0.5, height: 0.13 } } };
