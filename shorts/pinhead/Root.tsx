import React from "react";
import { Composition } from "remotion";
import { PinheadShort } from "./PinheadShort";
import { FRAMES, FPS, WIDTH, HEIGHT } from "./layout";
export const Root: React.FC = () => <Composition id="PinheadShort" component={PinheadShort} durationInFrames={FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />;
