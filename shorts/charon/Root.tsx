import React from "react";
import { Composition } from "remotion";
import { CharonStill } from "./Still";
import { CharonShort, type MapItem } from "./CharonShort";
import { FPS, WIDTH, HEIGHT, type Shot } from "./layout";
import { TOTAL } from "./words";
const wide: Shot = { pos: [0.1, 1.55, 5.6], target: [0.15, 1.05, -2.0], fov: 48 };
export const Root: React.FC = () => (<>
  <Composition id="CharonStill" component={CharonStill} durationInFrames={1} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ shot: wide, f: 20 }} />
  <Composition id="CharonThumb" component={CharonStill} durationInFrames={1} fps={FPS} width={1280} height={720} defaultProps={{ shot: { pos: [0.5, 1.5, 3.4], target: [0.5, 1.55, -1.0], fov: 40 } as Shot, f: 20 }} />
  <Composition id="CharonShort" component={CharonShort} durationInFrames={TOTAL} fps={FPS} width={WIDTH} height={HEIGHT} />
  <Composition id="CharonMap" component={CharonShort} durationInFrames={10} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ map: [{ F: 0 }] as MapItem[], audio: false }}
    calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, ((props as { map?: MapItem[] }).map ?? []).length) })} />
</>);
