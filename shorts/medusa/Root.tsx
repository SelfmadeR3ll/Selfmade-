import React from "react";
import { Composition } from "remotion";
import { MedusaStill } from "./Still";
import { MedusaShort, type MapItem } from "./MedusaShort";
import { TOTAL } from "./words";
import { FPS, WIDTH, HEIGHT, type Shot } from "./layout";
const wide: Shot = { pos: [0, 1.5, 5.4], target: [0, 1.3, -2.5], fov: 47 };
export const Root: React.FC = () => (<>
  <Composition id="MedusaStill" component={MedusaStill} durationInFrames={1} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ shot: wide, f: 20 }} />
  <Composition id="MedusaThumb" component={MedusaStill} durationInFrames={1} fps={FPS} width={1280} height={720} defaultProps={{ shot: { pos: [0.1, 1.3, 3.0], target: [-0.05, 1.3, 0.9], fov: 36 } as Shot, f: 20 }} />
  <Composition id="MedusaShort" component={MedusaShort} durationInFrames={TOTAL} fps={FPS} width={WIDTH} height={HEIGHT} />
  <Composition id="MedusaMap" component={MedusaShort} durationInFrames={10} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ map: [{ F: 0 }] as MapItem[], audio: false }}
    calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, ((props as { map?: MapItem[] }).map ?? []).length) })} />
</>);
