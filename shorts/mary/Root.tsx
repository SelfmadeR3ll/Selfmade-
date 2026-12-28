import React from "react";
import { Composition } from "remotion";
import { MaryStill } from "./Still";
import { MaryShort, type MapItem } from "./MaryShort";
import { FPS, WIDTH, HEIGHT, type Shot } from "./layout";
import { TOTAL } from "./words";
const S = (pos: [number, number, number], target: [number, number, number], fov: number): Shot => ({ pos, target, fov });
export const Root: React.FC = () => (<>
  <Composition id="MaryMirror" component={MaryStill} durationInFrames={1} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ beat: "mirror" as const, shot: S([0, 1.2, 3.2], [0, 1.2, -1.4], 46), f: 20 }} />
  <Composition id="MaryThumb" component={MaryStill} durationInFrames={1} fps={FPS} width={1280} height={720} defaultProps={{ beat: "behind" as const, shot: S([0.35, 1.3, 3.0], [0.2, 1.3, -0.6], 38), f: 20 }} />
  <Composition id="MaryShort" component={MaryShort} durationInFrames={TOTAL} fps={FPS} width={WIDTH} height={HEIGHT} />
  <Composition id="MaryMap" component={MaryShort} durationInFrames={10} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ map: [{ F: 0 }] as MapItem[], audio: false }}
    calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, ((props as { map?: MapItem[] }).map ?? []).length) })} />
</>);
