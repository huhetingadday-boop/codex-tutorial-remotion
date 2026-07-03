import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONT, H } from "../theme";

// 底部字幕 —— 承载解说文案，半透明白，还原视频字幕质感
export const Caption: React.FC<{
  children: React.ReactNode;
  delay?: number;
}> = ({ children, delay = 4 }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame - delay, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const y = interpolate(frame - delay, [0, 10], [16, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: H * 0.08,
        display: "flex",
        justifyContent: "center",
        padding: "0 8%",
        opacity,
        transform: `translateY(${y}px)`,
      }}
    >
      <div
        style={{
          fontFamily: FONT,
          fontWeight: 700,
          fontSize: 46,
          lineHeight: 1.35,
          color: COLORS.white,
          textAlign: "center",
          maxWidth: "84%",
          textShadow: "0 3px 14px rgba(0,0,0,0.85)",
          letterSpacing: 1,
        }}
      >
        {children}
      </div>
    </div>
  );
};
