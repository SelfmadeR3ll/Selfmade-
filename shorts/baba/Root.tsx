import React from "react";
import { Composition } from "remotion";
import { CharonStill as BabaStill } from "./Still";
import { BabaShort, type MapItem } from "./BabaShort";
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
</>);
