import React from "react";
import { Composition } from "remotion";
import { AnubisStill } from "./Still";
import { AnubisShort, type MapItem } from "./AnubisShort";
import { TOTAL } from "./words";
import { FPS, WIDTH, HEIGHT, type Shot } from "./layout";
const wide: Shot = { pos: [0, 1.35, 3.3], target: [0, 1.45, -2.0], fov: 52 };
export const Root: React.FC = () => (<>
  <Composition id="AnubisStill" component={AnubisStill} durationInFrames={1} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ shot: wide, f: 20 }} />
  <Composition id="AnubisThumb" component={AnubisStill} durationInFrames={1} fps={FPS} width={1280} height={720} defaultProps={{ shot: { pos: [0.05, 1.3, 1.9], target: [0.05, 1.75, -2.0], fov: 46 } as Shot, f: 20 }} />
  <Composition id="AnubisShort" component={AnubisShort} durationInFrames={TOTAL} fps={FPS} width={WIDTH} height={HEIGHT} />
  <Composition id="AnubisMap" component={AnubisShort} durationInFrames={10} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ map: [{ F: 0 }] as MapItem[], audio: false }}
    calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, ((props as { map?: MapItem[] }).map ?? []).length) })} />
</>);
