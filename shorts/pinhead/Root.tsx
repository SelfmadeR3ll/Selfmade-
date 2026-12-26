import React from "react";
import { Composition } from "remotion";
import { PinheadShort, type MapItem } from "./PinheadShort";
import { FRAMES, FPS, WIDTH, HEIGHT } from "./layout";
export const Root: React.FC = () => (<>
  <Composition id="PinheadShort" component={PinheadShort} durationInFrames={FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />
  <Composition id="PinheadMap" component={PinheadShort} durationInFrames={10} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ map: [{ F: 0 }] as MapItem[], audio: false }}
    calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, ((props as { map?: MapItem[] }).map ?? []).length) })} />
  <Composition id="ArtWide" component={PinheadShort} durationInFrames={1} fps={FPS} width={2560} height={1440} defaultProps={{ map: [{ F: 1500 }] as MapItem[], audio: false, noCaptions: true }} />
  <Composition id="ArtSquare" component={PinheadShort} durationInFrames={1} fps={FPS} width={1600} height={1600} defaultProps={{ map: [{ F: 0 }] as MapItem[], audio: false, noCaptions: true }} />
</>);
