import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT } from "../theme";

// 分段大标题卡（第X部分）
export const SectionTitle: React.FC<{ index: string; title: string }> = ({
  index,
  title,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 200, stiffness: 90 } });
  const s2 = spring({
    frame: frame - 8,
    fps,
    config: { damping: 18, stiffness: 110 },
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 30,
      }}
    >
      <div
        style={{
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: 40,
          letterSpacing: 8,
          color: COLORS.codex2,
          opacity: s,
          transform: `translateY(${(1 - s) * -20}px)`,
        }}
      >
        {index}
      </div>
      <div
        style={{
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: 128,
          color: "#fff",
          transform: `skewX(-8deg) scale(${0.85 + s2 * 0.15})`,
          opacity: s2,
          textShadow: "0 10px 40px rgba(0,0,0,0.6)",
          whiteSpace: "nowrap",
        }}
      >
        {title}
      </div>
      <div
        style={{
          width: 220 * s,
          height: 8,
          borderRadius: 8,
          background: `linear-gradient(90deg, ${COLORS.codex}, ${COLORS.deepseek})`,
        }}
      />
    </div>
  );
};
