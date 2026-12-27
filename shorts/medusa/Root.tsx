import React from "react";
import { Composition } from "remotion";
import { MedusaStill } from "./Still";
import { FPS, WIDTH, HEIGHT, type Shot } from "./layout";
const wide: Shot = { pos: [0, 1.5, 5.4], target: [0, 1.3, -2.5], fov: 47 };
export const Root: React.FC = () => (<>
  <Composition id="MedusaStill" component={MedusaStill} durationInFrames={1} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ shot: wide, f: 20 }} />
</>);
