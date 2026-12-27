import React from "react";
import { Composition } from "remotion";
import { AnubisStill } from "./Still";
import { FPS, WIDTH, HEIGHT, type Shot } from "./layout";
const wide: Shot = { pos: [0, 1.35, 3.3], target: [0, 1.45, -2.0], fov: 52 };
export const Root: React.FC = () => (<>
  <Composition id="AnubisStill" component={AnubisStill} durationInFrames={1} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ shot: wide, f: 20 }} />
</>);
