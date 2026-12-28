import React from "react";
import { Composition } from "remotion";
import { MaryStill } from "./Still";
import { FPS, WIDTH, HEIGHT, type Shot } from "./layout";
const wide: Shot = { pos: [0.0, 1.2, 3.2], target: [0.0, 1.2, -1.4], fov: 46 };
export const Root: React.FC = () => (<>
  <Composition id="MaryStill" component={MaryStill} durationInFrames={1} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ shot: wide, f: 20 }} />
</>);
