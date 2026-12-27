import React from "react";
import { Composition } from "remotion";
import { DraculaStill } from "./Still";
import { DraculaShort, type MapItem } from "./DraculaShort";
import { FPS, WIDTH, HEIGHT, FRAMES, type Place, type Shot } from "./layout";
const hall: Shot = { pos: [0.2, 1.45, 3.4], target: [0.15, 1.3, -1.3], fov: 54 }, step: Shot = { pos: [30.7, 1.3, 2.6], target: [30, 1.25, -2.0], fov: 52 };
export const Root: React.FC = () => (<>
  <Composition id="DraculaStill" component={DraculaStill} durationInFrames={1} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ place: "hall" as Place, shot: hall, f: 20 }} />
  <Composition id="DraculaStep" component={DraculaStill} durationInFrames={1} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ place: "step" as Place, shot: step, f: 20 }} />
  <Composition id="DraculaThumb" component={DraculaStill} durationInFrames={1} fps={FPS} width={1280} height={720} defaultProps={{ place: "hall" as Place, shot: { pos: [0.0, 1.52, -1.35], target: [-0.42, 1.5, -2.6], fov: 40 } as Shot, f: 0 }} />
  <Composition id="DraculaShort" component={DraculaShort} durationInFrames={FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />
  <Composition id="DraculaMap" component={DraculaShort} durationInFrames={10} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ map: [{ F: 0 }] as MapItem[], audio: false }}
    calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, ((props as { map?: MapItem[] }).map ?? []).length) })} />
</>);
