import React from "react";
import { Composition } from "remotion";
import { MaryStill } from "./Still";
import { FPS, WIDTH, HEIGHT, type Shot } from "./layout";
const S = (pos: [number, number, number], target: [number, number, number], fov: number): Shot => ({ pos, target, fov });
export const Root: React.FC = () => (<>
  <Composition id="MaryDare" component={MaryStill} durationInFrames={1} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ beat: "dare" as const, shot: S([0.5, 1.15, 3.7], [0.4, 1.15, -1], 46), f: 20 }} />
  <Composition id="MaryMirror" component={MaryStill} durationInFrames={1} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ beat: "mirror" as const, shot: S([0, 1.2, 3.2], [0, 1.2, -1.4], 46), f: 20 }} />
  <Composition id="MaryAppear" component={MaryStill} durationInFrames={1} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ beat: "appear" as const, shot: S([0.1, 1.3, 2.6], [0, 1.3, -2.4], 42), f: 20 }} />
  <Composition id="MaryBehind" component={MaryStill} durationInFrames={1} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ beat: "behind" as const, shot: S([0.1, 1.15, 3.6], [-0.05, 1.2, -1.2], 46), f: 20 }} />
</>);
