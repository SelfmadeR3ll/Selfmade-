// Pinhead Short · THE CUBE: a black lacquered cube, six faces, each with a different maze of glowing gold lines. An invented puzzle design.
import * as THREE from "three";
import { roundedBox } from "../../kit/materials";

export const faceCanvas = (seed: number, glow: boolean) => {
  const S = 512, c = document.createElement("canvas"); c.width = c.height = S; const g = c.getContext("2d")!;
  let s = seed * 9301 + 49297; const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  g.fillStyle = glow ? "#000" : "#17110f"; g.fillRect(0, 0, S, S);
  g.strokeStyle = glow ? "#ffc84a" : "#e0a83a"; g.fillStyle = g.strokeStyle; g.lineWidth = 9; g.lineCap = "square"; g.lineJoin = "miter";
  g.strokeRect(34, 34, S - 68, S - 68);                                                // border
  // a right-angle maze: random runs along a 8x8 grid
  const N = 8, cell = (S - 140) / N, o = 70;
  for (let k = 0; k < 9; k++) { let x = Math.floor(rnd() * (N + 1)), y = Math.floor(rnd() * (N + 1)); g.beginPath(); g.moveTo(o + x * cell, o + y * cell);
    for (let j = 0; j < 4; j++) { const horiz = j % 2 === 0, d = (rnd() < 0.5 ? -1 : 1) * (1 + Math.floor(rnd() * 3));
      if (horiz) x = Math.max(0, Math.min(N, x + d)); else y = Math.max(0, Math.min(N, y + d)); g.lineTo(o + x * cell, o + y * cell); } g.stroke(); }
  for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(o + Math.floor(rnd() * (N + 1)) * cell, o + Math.floor(rnd() * (N + 1)) * cell, 13, 0, 7); g.fill(); }
  g.beginPath(); g.arc(S / 2, S / 2, 40, 0, 7); g.lineWidth = 8; g.stroke();            // a ring in the middle of each face
  return c;
};
export const tex = (c: HTMLCanvasElement, srgb = true) => { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };

/** the cube, origin at the centre of its base. `glow` 0-1 = how bright the gold lines are */
export const buildCube = (size: number, glow = 1) => {
  const g = new THREE.Group();
  const mats = [0, 1, 2, 3, 4, 5].map((i) => new THREE.MeshStandardMaterial({ map: tex(faceCanvas(i + 3, false)), emissiveMap: tex(faceCanvas(i + 3, true)),
    emissive: new THREE.Color("#ffb83a"), emissiveIntensity: 1.7 * glow, roughness: 0.32, metalness: 0.2 }));
  const cube = new THREE.Mesh(roundedBox(size, size, size, 0.012), mats); cube.position.y = size / 2; cube.castShadow = true; cube.receiveShadow = true; g.add(cube);
  g.rotation.y = 0.5; return g;
};
