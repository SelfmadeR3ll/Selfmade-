import React from "react";
import { Composition } from "remotion";
import { CharonStill as BabaStill } from "./Still";
import { BabaShort, type MapItem } from "./BabaShort";
import { BabaStory, TOTAL as STOTAL } from "./Story";
import { BabaThumb } from "./Thumb";
import { BabaSet } from "./Sets";
import { BabaSheet } from "./Sheet";
import { TOTAL } from "./words";
import { FPS, WIDTH, HEIGHT, type Shot } from "./layout";
const wide: Shot = { pos: [0.2, 1.7, 7.6], target: [0.2, 1.7, -3.0], fov: 46 };
export const Root: React.FC = () => (<>
  <Composition id="BabaStill" component={BabaStill} durationInFrames={1} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ shot: wide, f: 20 }} />
  <Composition id="BabaRiders" component={BabaStill} durationInFrames={1} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ shot: { pos: [0.0, 3.4, 11.5], target: [0.0, 1.0, -2.0], fov: 46 } as Shot, f: 20, riders: true }} />
  <Composition id="BabaShort" component={BabaShort} durationInFrames={TOTAL} fps={FPS} width={WIDTH} height={HEIGHT} />
  <Composition id="BabaMap" component={BabaShort} durationInFrames={10} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ map: [{ F: 0 }] as MapItem[] }}
    calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, ((props as { map?: MapItem[] }).map ?? []).length) })} />
  <Composition id="SheetPeople" component={BabaSheet} durationInFrames={1} fps={FPS} width={1920} height={1080} defaultProps={{ mode: "people" as const }} />
  <Composition id="SheetRiders" component={BabaSheet} durationInFrames={1} fps={FPS} width={1920} height={1080} defaultProps={{ mode: "riders" as const }} />
  <Composition id="Set-house" component={BabaSet} durationInFrames={1} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ id: "house" as const }} />
  <Composition id="Set-forest" component={BabaSet} durationInFrames={1} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ id: "forest" as const }} />
  <Composition id="Set-hut" component={BabaSet} durationInFrames={1} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ id: "hut" as const }} />
  <Composition id="Set-grain" component={BabaSet} durationInFrames={1} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ id: "grain" as const }} />
  <Composition id="Set-dawn" component={BabaSet} durationInFrames={1} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ id: "dawn" as const }} />
  <Composition id="Set-sun" component={BabaSet} durationInFrames={1} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ id: "sun" as const }} />
  <Composition id="Set-burn" component={BabaSet} durationInFrames={1} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ id: "burn" as const }} />
  <Composition id="BabaStory" component={BabaStory} durationInFrames={STOTAL} fps={FPS} width={WIDTH} height={HEIGHT} />
  <Composition id="StoryMap" component={BabaStory} durationInFrames={10} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ map: [{ F: 0 }] }} calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, (props as any).map.length) })} />
  <Composition id="BabaThumb" component={BabaThumb} durationInFrames={1} fps={FPS} width={1280} height={720} />
</>);
