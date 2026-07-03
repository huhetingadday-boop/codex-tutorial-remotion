import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { COLORS, W, H } from "../theme";

// 全屏深色网格背景 —— 缓慢漂移 + 轻微渐晕，还原教程视频质感
export const Grid: React.FC<{ drift?: boolean }> = ({ drift = true }) => {
  const frame = useCurrentFrame();
  const cell = 96;
  const shift = drift ? (frame * 0.25) % cell : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.screenBg }}>
      {/* 顶/底渐变，营造屏幕纵深 */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(120% 90% at 50% 42%, ${COLORS.screenBg} 0%, ${COLORS.screenBg2} 100%)`,
        }}
      />
      {/* 网格线 */}
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${COLORS.grid} 1.5px, transparent 1.5px), linear-gradient(90deg, ${COLORS.grid} 1.5px, transparent 1.5px)`,
          backgroundSize: `${cell}px ${cell}px`,
          backgroundPosition: `${shift}px ${shift}px`,
          maskImage:
            "radial-gradient(130% 100% at 50% 45%, #000 55%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(130% 100% at 50% 45%, #000 55%, transparent 100%)",
        }}
      />
      {/* 四周暗角 */}
      <AbsoluteFill
        style={{
          boxShadow: `inset 0 0 ${W * 0.12}px ${H * 0.06}px rgba(0,0,0,0.55)`,
        }}
      />
    </AbsoluteFill>
  );
};
