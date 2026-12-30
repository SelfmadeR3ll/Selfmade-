// La Llorona Short · THE SETTINGS (set stills). One composition, seven settings.
import React, { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { buildCharacter, disposeCharacter, type Env } from "../../kit/character/build";
import { mountWorld, S0, skyTex, pier, orbs, shoes, ripples, adobe, reeds, aura } from "./world";
import { stand } from "./pose";
import { local, type V3 } from "../../kit/character/skeleton";
import { HERO, LLORONA, BRIDE, HUSBAND, OTHER, MOM, type CastMember } from "./cast";
import { inkOutline } from "../../kit/ink";
import { worldMat } from "../../kit/light";

export type SetId = "home" | "river" | "wedding" | "shoes" | "wander" | "face" | "help" | "run";
const Inner: React.FC<{ id: SetId }> = ({ id }) => {
  const { camera, scene, gl, advance, invalidate } = useThree(), cam = camera as THREE.PerspectiveCamera;
  const W = useMemo(() => mountWorld(scene, gl), [scene, gl]);
  const [handle] = useState(() => delayRender("set"));
  useEffect(() => { advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); continueRender(handle); }); }); }, [handle, advance]);
  const CAMS: Record<SetId, [V3, V3, number]> = { home: [[0, 1.9, 10.6], [0, 2.8, 0.0], 46], river: [[0, 2.0, 10.8], [0, 2.5, -2.0], 46], wedding: [[0, 1.9, 10.6], [0, 2.3, 0.0], 46], shoes: [[0, 1.6, 9.4], [0, 1.9, 0], 46], wander: [[0, 1.9, 10.4], [0, 2.3, 0], 46], face: [[0, 1.8, 9.0], [0, 2.1, 0], 44], help: [[0, 1.6, 9.0], [0, 1.8, 0], 46], run: [[0, 1.9, 10.6], [0, 2.2, 0], 46] };
  const [pos, tgt, fov] = CAMS[id];
  cam.position.set(...pos); cam.up.set(0, 1, 0); cam.lookAt(new THREE.Vector3(...tgt)); cam.fov = fov; cam.near = 0.05; cam.far = 200; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  W.update(20, cam, S0);
  const envFor = (g: THREE.Object3D): Env => { const cd = g.worldToLocal(cam.position.clone()), kd = W.L.sunDir.clone(); return { cam: [cd.x, cd.y, cd.z], light: [kd.x, kd.y, kd.z], shadow: "#0c1a30", shadowStrength: 0.5, shadowLength: 1.0 }; };
  useLayoutEffect(() => {
    const gs: THREE.Group[] = [], ex: THREE.Object3D[] = [], add = (o: THREE.Object3D) => { scene.add(o); ex.push(o); return o; };
    const pockets = (c: V3) => ({ R: local(c, 0, 0.45, -0.25, 0.35), L: local(c, 0, -0.45, -0.25, 0.35) });
    const hips = (c: V3) => ({ R: local(c, 0, 0.72, -0.05, 0.12), L: local(c, 0, -0.72, -0.05, 0.12) });
    const out = (c: V3) => ({ R: local(c, 0, 0.5, 0.2, 0.6), L: local(c, 0, -0.5, 0.2, 0.6) });
    const reach = (c: V3) => ({ R: local(c, 0, 0.45, 0.45, 1.1), L: local(c, 0, -0.45, 0.45, 1.1) });
    const face2 = (c: V3) => ({ R: local(c, 0, 0.25, 1.0, 0.7), L: local(c, 0, -0.25, 1.0, 0.7) });
    const flee = (c: V3) => ({ R: local(c, 0, 0.7, 0.1, -0.6), L: local(c, 0, -0.7, 0.4, 0.9) });
    const put = (cm: CastMember, x: number, z: number, a: (c: V3) => any, face = cm.face, o: any = {}, turn = 0) => { gs.push(buildCharacter(stand(20, face, x, z, turn, a, o), cm.style, envFor(W.chars))); };
    const skyPlane = (tex: THREE.Texture) => { const o = W.W.g.children[0] as THREE.Mesh; (o.material as THREE.MeshBasicMaterial).map = tex; (o.material as THREE.MeshBasicMaterial).needsUpdate = true; };
    const lamp = (c: string, i: number, x: number, y: number, z: number, d = 9) => { const l = new THREE.PointLight(c, i, d, 1.4); l.position.set(x, y, z); add(l); return l; };
    const wail = { eyes: "arc" as const, mouth: "o" as const, mouthScale: 1.8, mouthOpen: 1, brows: { ang: 0.8, height: 0.15 } };

    if (id === "river") {   // the hook: you on the bank path, a wail from the pier
      const p = pier(6.5); p.position.set(1.6, 0, -2.0); add(p); const o = orbs(6, 3, 7, 4, -5); add(o);
      put(HERO, -1.0, 3.2, pockets, { ...HERO.face, mouth: "o", mouthScale: 0.9 }, { tilt: -0.05 });
      put(LLORONA, 1.6, -6.6, reach, wail, { lean: 0.02 });
      lamp("#9ec8ff", 9, 1.6, 2.4, -4.6, 10);
    } else if (id === "wedding") {   // before: the bride at her door, the husband walking away with another woman
      skyPlane(skyTex("#2a1840", "#a8486a", "#f2a060", false)); scene.background = new THREE.Color("#2a1840");
      const h = adobe(); h.position.set(-1.5, 0, 0.2); add(h); lamp("#ffb060", 6, -1.2, 1.6, 2.8, 8);
      put(BRIDE, -1.3, 2.6, hips, { ...BRIDE.face, mouth: "o", mouthScale: 0.9 }, { tilt: 0.06 });
      put(HUSBAND, 0.6, 3.5, pockets, HUSBAND.face, { lean: -0.04 });
      put(OTHER, 1.6, 3.2, out, OTHER.face, { tilt: -0.04 });
    } else if (id === "shoes") {   // the water takes the children: only ripples and two small shoes
      skyPlane(skyTex("#3a4660", "#7c8aa0", "#c9c5c0", false)); scene.background = new THREE.Color("#3a4660"); W.W.fogs.forEach((f) => ((f.material as THREE.MeshBasicMaterial).opacity += 0.1));
      const s = shoes(); s.position.set(0.1, 0.05, -1.6); s.scale.setScalar(3.4); add(s); add(ripples(4, 0.1, -3.1, 0.35)); inkOutline(s, { width: 0.02, min: 2.5, max: 5 });
      put(BRIDE, -0.8, 1.6, face2, { ...BRIDE.face, eyes: "arc", mouth: "o", mouthScale: 1.2, brows: { ang: 0.8, height: 0.15 } }, { tilt: 0.1 });
    } else if (id === "wander") {   // now: the ghost walks the bank at night, lost lights drift over the water
      add(orbs(14, 9, 9, 6, -2)); put(LLORONA, 0.2, 2.2, reach, wail, { lean: 0.05, tilt: 0.1 }); lamp("#9ec8ff", 10, 0.2, 2.6, 4, 9);
      const p = pier(5); p.position.set(-3.6, 0, -2.0); add(p);
    } else if (id === "face") {   // she turns and sees you
      add(orbs(8, 5, 8, 4, -3)); put(LLORONA, 0.9, 2.1, reach, { ...LLORONA.face, mouth: "o", mouthScale: 1.1, brows: { ang: 0.4, height: 0.12 } }, { lean: 0.05 }, -0.15);
      put(HERO, -1.0, 3.0, pockets, { ...HERO.face, eyes: "big", mouth: "o", mouthScale: 1.0, brows: { ang: 0.5, height: 0.16 } }, { tilt: -0.08, lean: -0.08 }); lamp("#9ec8ff", 9, 0, 2.8, 4.5, 9);
    } else if (id === "help") {   // help her: her fingers like ice, the river rising to your knees
      const fl = new THREE.Mesh(new THREE.PlaneGeometry(16, 11), new THREE.MeshStandardMaterial({ color: "#1d5b78", transparent: true, opacity: 0.72, roughness: 0.2, emissive: "#0d3a58", emissiveIntensity: 0.6 })); fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0.42, 1.5); add(fl);
      for (let i = 0; i < 5; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.5 + i * 0.45, 0.014, 4, 40), new THREE.MeshBasicMaterial({ color: "#d6ecff", transparent: true, opacity: 0.55 - i * 0.09, depthWrite: false })); t.rotation.x = Math.PI / 2; t.position.set(0, 0.44, 2.3); add(t); }
      add(orbs(6, 13, 7, 3, 0)); put(LLORONA, 0.7, 2.0, (c) => ({ R: local(c, 0, 0.1, 0.1, 1.4), L: local(c, 0, -0.6, 0.3, 1.0) }), { ...LLORONA.face, mouth: "o", mouthScale: 0.9, brows: { ang: 0.3, height: 0.12 } }, { lean: 0.08 }, -0.3);
      put(HERO, -0.7, 2.6, (c) => ({ R: local(c, 0, 0.3, 0.3, 1.3), L: local(c, 0, -0.45, -0.25, 0.35) }), { ...HERO.face, eyes: "big", mouth: "o", mouthScale: 1.3, brows: { ang: 0.6, height: 0.16 } }, { lean: -0.06 }, 0.2);
    } else if (id === "run") {   // run: you flee along the path, her wail rings behind you
      put(HERO, 1.1, 4.2, flee, { ...HERO.face, eyes: "big", mouth: "o", mouthScale: 1.4, brows: { ang: 0.7, height: 0.17 } }, { lean: 0.35, tilt: -0.1, lift: 0.05 });
      put(LLORONA, -1.7, 0.4, reach, wail, { lean: 0.05 });
      for (let i = 0; i < 4; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.7 + i * 0.6, 0.03, 6, 40), new THREE.MeshBasicMaterial({ color: "#bfe4ff", transparent: true, opacity: 0.6 - i * 0.12, depthWrite: false, toneMapped: false })); r.position.set(-1.3, 1.9, 1.2 + i * 0.4); add(r); }
      add(orbs(8, 21, 9, 3, -0.5)); lamp("#9ec8ff", 8, 0, 2.6, 5, 9);
    }
    if (id !== "home") { for (const sx of [-1, 1]) { const r = reeds(16, sx * 7 + 3, 2.2); r.position.set(sx * 1.55, 0, 7.4); r.scale.setScalar(0.75); add(r); } }
    if (id === "home") {   // line 4: every parent knows her name
      skyPlane(skyTex("#12142e", "#2a2a5a", "#8a6a7a")); const h = adobe("#b8946e"); h.position.set(-0.8, 0, -0.4); h.scale.setScalar(1.25); add(h); lamp("#ffb060", 8, -0.6, 1.8, 3.2, 9);
      put(MOM, -0.7, 2.7, (c) => ({ R: local(c, 0, 0.8, 0.5, 0.9), L: local(c, 0, -0.72, -0.05, 0.12) }), { ...MOM.face, mouth: "line", brows: { ang: 0.6, height: 0.15 } }, { lean: 0.05, tilt: 0.06 });
      put(HERO, 0.7, 3.4, pockets, { ...HERO.face, eyes: "big", mouth: "o", mouthScale: 0.7 }, { tilt: -0.05 });
    }
    const ghost = (x: number, z: number, y = 1.5, s = 1) => { const a = aura(1.1 * s); a.position.set(x, y, z - 0.4); add(a); };
    if (id === "river") ghost(1.6, -6.6, 2.0, 1.4); if (id === "wander") ghost(0.2, 2.2); if (id === "face") ghost(0.9, 2.1); if (id === "help") ghost(0.7, 2.0); if (id === "run") ghost(-1.7, 0.4);
    gs.forEach((g) => W.chars.add(g)); W.siteLight(W.chars); invalidate();
    return () => { gs.forEach((g) => { W.chars.remove(g); disposeCharacter(g); }); ex.forEach((o) => o.parent?.remove(o)); };
  });
  return null;
};
export const LlSet: React.FC<{ id: SetId }> = ({ id }) => {
  const { width, height } = useVideoConfig();
  return (<AbsoluteFill style={{ backgroundColor: "#070d1e" }}>
    <ThreeCanvas width={width} height={height} shadows gl={{ antialias: true, stencil: false }} camera={{ fov: 46, near: 0.05, far: 200 }}><Inner id={id} /></ThreeCanvas>
  </AbsoluteFill>);
};
