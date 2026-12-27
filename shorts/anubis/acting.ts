// Anubis Short · ACTING as pure functions of the frame (D units, group space) + the world state (scale tilt, heart, Ammit).
import { local, type Pose3, type V3, type Face } from "../../kit/character/skeleton";
import { ramp, mix3 } from "../../kit/character/motion";
import { YOU, JACKAL, THOTH } from "./cast";
import { stand } from "./pose";
import { SENT } from "./words";
import { heartRest, type S } from "./world";

export const sNo = (F: number) => { let n = 1; for (const s of SENT) if (F >= s.f0 - 4) n = s.n; return n; };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerp3 = (a: [number, number, number], b: [number, number, number], t: number): [number, number, number] => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const fear = (b: Face, k = 1): Face => ({ ...b, eyes: "O", mouth: "o", lid: 0, mouthScale: 0.8 + 0.4 * k, brows: { ang: 0.35, height: 0.1 } });
export const YOU_AT = { x: 1.12, z: -1.75 }, GOD_AT = { x: -0.85, z: -1.9 }, THOTH_AT = { x: 1.9, z: -3.0 };

/** the scale: balanced-ish, then the heart pulls its pan down from the moment "the scale starts to tip" */
export const worldState = (F: number): S => {
  const tilt = F < 1335 ? 0.1 - 0.03 * ramp(F, 600, 700) : lerp(0.07, 0.44, ramp(F, 1335, 1740)) + 0.012 * Math.sin(F * 0.5) * ramp(F, 1335, 1400);
  const pull = ramp(F, 327, 345) * (1 - ramp(F, 345, 400)), toHand = ramp(F, 345, 395), toPan = ramp(F, 420, 484);
  const chest: [number, number, number] = [YOU_AT.x, 1.0, YOU_AT.z + 0.2], hand: [number, number, number] = [-0.35, 1.4, -1.75], rest = heartRest(tilt);
  let heart: S["heart"] = "pan", at: [number, number, number] = hand;
  if (F < 330) heart = "none"; else if (F < 484) { heart = "free"; at = F < 420 ? lerp3(chest, hand, toHand) : lerp3(hand, rest, toPan); at[1] += 0.06 * Math.sin(F * 0.4) + 0.1 * (1 - Math.abs(2 * (F < 420 ? toHand : toPan) - 1)); void pull; }
  const sn = sNo(F), beatRate = F < 893 ? 0.2 : F < 1335 ? 0.26 : 0.26 + 0.14 * ramp(F, 1335, 1740);
  const glow = (F >= 1142 && F < 1330) ? ramp(F, 1142, 1170) * (1 - ramp(F, 1290, 1330)) : 0;
  void sn;
  return { tilt, heart, heartAt: at, beatRate, glow, ammitX: lerp(0.55, -0.15, ramp(F, 1335, 1460)), jaw: 0.1 + 0.62 * ramp(F, 1640, 1690) + 0.05 * Math.sin(F * 0.3) * ramp(F, 1335, 1640), ammitLift: 0.05 * ramp(F, 1640, 1690) };
};
export const youPose = (F: number): Pose3 => {
  const s = sNo(F), k = F >= 1335 ? 0.6 + 0.4 * ramp(F, 1335, 1700) : 0.5;
  const recoil = ramp(F, 332, 346) * (1 - ramp(F, 346, 400)), shake = s === 5 ? 0.5 : s >= 14 ? 0.3 + 0.9 * ramp(F, 1335, 1740) : s === 4 ? 0.8 : 0;
  const oath = s === 8 ? 0.5 + 0.5 * Math.sin((F - 712) / 14) : 0, hands = ramp(F, 1219, 1240) * (1 - ramp(F, 1335, 1350));
  const arms = (c: V3) => {
    let R: V3 = local(c, 0, 0.62, -0.1, 0.1), L: V3 = local(c, 0, -0.62, -0.1, 0.1);
    if (s === 4 || s === 5) { R = mix3(R, local(c, 0, -0.1, 0.7, 0.45), recoil + ramp(F, 346, 380)); L = mix3(L, local(c, 0, -0.55, 0.45, 0.4), recoil + ramp(F, 346, 380)); }
    if (s === 8) R = mix3(local(c, 0, 0.62, -0.1, 0.1), local(c, 0, 0.55, 1.35, 0.25), ramp(F, 716, 736) * (0.7 + 0.3 * oath));
    if (F >= 1219 && F < 1350) { R = mix3(R, local(c, 0, 0.18, 0.7, 0.55), hands); L = mix3(L, local(c, 0, -0.18, 0.7, 0.55), hands); }
    if (s === 16) { R = local(c, 0, 0.1, 0.65, 0.5); L = local(c, 0, -0.1, 0.65, 0.5); }
    if (s === 17) { R = local(c, 0, 0.9, 0.6, 0.1); L = local(c, 0, -0.9, 0.6, 0.1); }
    return { R, L };
  };
  return stand(F, fear(YOU.face, k), YOU_AT.x, YOU_AT.z, 0, arms, { tilt: -0.04 - 0.22 * recoil - 0.1 * (s === 17 ? 1 : 0), shake, hipsUp: 0.04 * recoil, blink: [40, 90] });
};
export const godPose = (F: number): Pose3 => {
  const s = sNo(F), face: Face = { ...JACKAL.face, lid: 0.15 };
  const sweep = ramp(F, 215, 240) * (1 - ramp(F, 300, 322)), reach = ramp(F, 332, 352) * (1 - ramp(F, 418, 440)), place = ramp(F, 420, 480) * (1 - ramp(F, 484, 500));
  const arms = (c: V3) => {
    let R: V3 = local(c, 0, 0.62, -0.1, 0.1), L: V3 = local(c, 0, -0.62, -0.1, 0.1);
    L = mix3(L, local(c, 0, -1.15, 0.5, 0.3), sweep); L = mix3(L, local(c, 0, -1.3, 0.95, 0.35), reach); L = mix3(L, local(c, 0, -0.75, 0.95, 0.45), place * 0.5 + reach * 0.0);
    if (s >= 6 && s <= 9) { R = mix3(R, local(c, 0, 0.15, 0.45, 0.45), 0.8); L = mix3(L, local(c, 0, -0.15, 0.45, 0.45), 0.8 * (1 - 0.0)); }
    if (s >= 14) { L = mix3(L, local(c, 0, -1.2, 0.9, 0.2), ramp(F, 1335, 1360)); }
    return { R, L };
  };
  return stand(F, face, GOD_AT.x, GOD_AT.z, 0.1, arms, { tilt: 0.02, blink: [70, 150] });
};
export const thothPose = (F: number): Pose3 => {
  const pen = ramp(F, 1470, 1490) * (1 - ramp(F, 1515, 1530)), scribble = Math.sin(F * 0.9) * 0.12;
  const arms = (c: V3) => ({ R: mix3(local(c, 0.2, 0.62 + scribble, 0.3, 0.4), local(c, 0.2, 0.6, 1.5, 0.3), pen), L: local(c, 0.2, -0.45, 0.35, 0.4) });
  return stand(F, { ...THOTH.face }, THOTH_AT.x, THOTH_AT.z, -0.25, arms, { tilt: 0.05, blink: [55, 120] });
};
export const castAt = () => [{ id: "you" }];
