import React from "react";
import { Composition } from "remotion";
import { LlSet } from "./Sets";
import { LlSheet } from "./Sheet";
import { FPS, WIDTH, HEIGHT } from "./layout";
const ids = ["river", "wedding", "shoes", "wander", "face", "help", "run"] as const;
export const Root: React.FC = () => (<>
  <Composition id="LlSheetMain" component={LlSheet} durationInFrames={1} fps={FPS} width={1920} height={1080} defaultProps={{ mode: "main" as const }} />
  <Composition id="LlSheetSupport" component={LlSheet} durationInFrames={1} fps={FPS} width={1920} height={1080} defaultProps={{ mode: "support" as const }} />
  {ids.map((id) => <Composition key={id} id={`LlSet-${id}`} component={LlSet} durationInFrames={1} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ id }} />)}
</>);
