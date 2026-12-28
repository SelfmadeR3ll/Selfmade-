import React from "react";
import { Composition } from "remotion";
import { CharonStill } from "./Still";
import { FPS, WIDTH, HEIGHT, type Shot } from "./layout";
const wide: Shot = { pos: [0.1, 1.55, 5.6], target: [0.15, 1.05, -2.0], fov: 48 };
export const Root: React.FC = () => (<>
  <Composition id="CharonStill" component={CharonStill} durationInFrames={1} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ shot: wide, f: 20 }} />
</>);
