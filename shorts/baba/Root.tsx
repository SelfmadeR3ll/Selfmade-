import React from "react";
import { Composition } from "remotion";
import { CharonStill as BabaStill } from "./Still";
import { FPS, WIDTH, HEIGHT, type Shot } from "./layout";
const wide: Shot = { pos: [0.2, 1.7, 7.6], target: [0.2, 1.7, -3.0], fov: 46 };
export const Root: React.FC = () => (<>
  <Composition id="BabaStill" component={BabaStill} durationInFrames={1} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ shot: wide, f: 20 }} />
  <Composition id="BabaRiders" component={BabaStill} durationInFrames={1} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ shot: { pos: [0.0, 1.9, 11.5], target: [0.0, 1.5, -2.0], fov: 48 } as Shot, f: 20, riders: true }} />
</>);
