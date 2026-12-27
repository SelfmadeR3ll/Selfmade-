// Anubis Short · extra heads: the jackal's ears and Thoth's beak, added on top of a built character (head position from the solved skeleton).
import * as THREE from "three";
import { INK } from "../../kit/ink";
/** the jackal's two tall ears, added on top of the built head (the head position comes from the solved skeleton) */
export const addEars = (g: THREE.Group, gold: string) => {
  const head = (g.userData.joints?.head ?? null) as THREE.Vector3 | null; if (!head) return;
  for (const s of [-1, 1]) {
    const ear = new THREE.Group(), cone = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.78, 4), new THREE.MeshBasicMaterial({ color: "#2b2833" })), inner = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.54, 4), new THREE.MeshBasicMaterial({ color: gold }));
    const shell = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.78, 4), new THREE.MeshBasicMaterial({ color: INK.color, side: THREE.BackSide })); shell.scale.set(1.28, 1.1, 1.28);
    inner.position.set(0, -0.06, 0.1); inner.scale.set(1, 1, 0.5); ear.add(shell, cone, inner);
    ear.position.set(head.x + s * 0.27, head.y + 0.62, head.z - 0.05); ear.rotation.z = -s * 0.12; ear.rotation.y = Math.PI / 4; g.add(ear);
  }
};

/** Thoth's long curved ibis beak, pointing to the side (the face card stays turned to the camera) */
export const addBeak = (g: THREE.Group) => {
  const head = (g.userData.joints?.head ?? null) as THREE.Vector3 | null; if (!head) return;
  const mk = (r: number, h: number, mat: THREE.Material) => new THREE.Mesh(new THREE.ConeGeometry(r, h, 8), mat);
  const beak = new THREE.Group(), cone = mk(0.1, 0.78, new THREE.MeshBasicMaterial({ color: "#f7f2e6" })), shell = mk(0.1, 0.78, new THREE.MeshBasicMaterial({ color: INK.color, side: THREE.BackSide })); shell.scale.set(1.35, 1.06, 1.35);
  const tip = mk(0.045, 0.3, new THREE.MeshBasicMaterial({ color: "#15131c" })); tip.position.y = -0.4; tip.rotation.z = 0.0;
  beak.add(shell, cone, tip); beak.rotation.z = Math.PI / 2 + 0.45; beak.position.set(head.x + 0.62, head.y - 0.12, head.z + 0.05); g.add(beak);
};
