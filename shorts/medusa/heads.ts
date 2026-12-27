// Medusa Short · snakes for the Gorgons' heads, added on top of a built character (head position from the solved skeleton).
import * as THREE from "three";
import { INK } from "../../kit/ink";
const rnd = (s: number) => { let x = Math.sin(s * 127.1) * 43758.5453; return x - Math.floor(x); };
export const addSnakes = (g: THREE.Group, n: number, seed: number, k = 1, time = 0) => {
  const head = (g.userData.joints?.head ?? null) as THREE.Vector3 | null; if (!head) return;
  const cols = ["#4f9a55", "#2f7a52", "#7fbf5a", "#3f8a4a"];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + rnd(seed + i) * 0.5, lift = 0.28 + 0.5 * rnd(seed + i * 3), len = (0.7 + 0.5 * rnd(seed + i * 7)) * k, sway = Math.sin(time * 0.16 + i * 1.7) * 0.2;
    const pts: THREE.Vector3[] = [], base = new THREE.Vector3(Math.sin(a) * 0.36, 0.38 + 0.1 * Math.cos(a), -0.05 - Math.cos(a) * 0.15).add(head);
    for (let j = 0; j <= 6; j++) { const u = j / 6; pts.push(new THREE.Vector3(base.x + Math.sin(a) * len * 0.8 * u + Math.sin(u * 5 + i) * 0.1 + sway * u, base.y + lift * len * Math.sin(u * 2.2) + u * len * 0.45, base.z + Math.cos(a) * 0.1 * u + 0.12 * Math.cos(u * 4 + i))); }
    const curve = new THREE.CatmullRomCurve3(pts), r = 0.05 * k;
    const body = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, r, 7, false), new THREE.MeshBasicMaterial({ color: cols[i % cols.length] }));
    const shell = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, r * 1.55, 7, false), new THREE.MeshBasicMaterial({ color: INK.color, side: THREE.BackSide }));
    const tip = curve.getPoint(1), hd = new THREE.Mesh(new THREE.SphereGeometry(r * 1.5, 10, 8), new THREE.MeshBasicMaterial({ color: cols[i % cols.length] })), hs = new THREE.Mesh(new THREE.SphereGeometry(r * 2.1, 10, 8), new THREE.MeshBasicMaterial({ color: INK.color, side: THREE.BackSide }));
    hd.position.copy(tip); hs.position.copy(tip); const eye = new THREE.Mesh(new THREE.SphereGeometry(r * 0.5, 6, 6), new THREE.MeshBasicMaterial({ color: "#ffe14a" })); eye.position.set(tip.x, tip.y + r * 0.4, tip.z + r * 1.2);
    g.add(body, shell, hd, hs, eye);
  }
};
