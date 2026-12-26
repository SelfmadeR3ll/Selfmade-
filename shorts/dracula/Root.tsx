import React from "react";
import { Composition } from "remotion";
import { DraculaStill } from "./Still";
import { FPS, WIDTH, HEIGHT, type Place, type Shot } from "./layout";
const hall: Shot = { pos: [0.2, 1.45, 3.4], target: [0.15, 1.3, -1.3], fov: 54 }, step: Shot = { pos: [30.7, 1.3, 2.6], target: [30, 1.25, -2.0], fov: 52 };
export const Root: React.FC = () => (<>
  <Composition id="DraculaStill" component={DraculaStill} durationInFrames={1} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ place: "hall" as Place, shot: hall, f: 20 }} />
  <Composition id="DraculaStep" component={DraculaStill} durationInFrames={1} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ place: "step" as Place, shot: step, f: 20 }} />
</>);
