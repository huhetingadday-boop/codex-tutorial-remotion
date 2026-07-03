import React from "react";
import { Composition } from "remotion";
import { CodexTutorial, TOTAL_FRAMES } from "./Video";
import { FPS, W, H } from "./theme";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={CodexTutorial}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={W}
      height={H}
    />
  );
};
