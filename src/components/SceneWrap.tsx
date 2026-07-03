import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

// 场景容器：整体淡入淡出 + 居中布局。网格背景由外层统一提供（保持连续）。
export const SceneWrap: React.FC<{
  durationInFrames: number;
  children: React.ReactNode;
  center?: boolean;
}> = ({ durationInFrames, children, center = true }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [0, 10, durationInFrames - 12, durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  return (
    <AbsoluteFill
      style={{
        opacity,
        display: "flex",
        alignItems: center ? "center" : "stretch",
        justifyContent: center ? "center" : "flex-start",
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
