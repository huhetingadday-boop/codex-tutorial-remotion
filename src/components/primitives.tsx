import React from "react";
import { Img, staticFile } from "remotion";
import { COLORS, FONT } from "../theme";

// 倾斜粗体大字（图标下方标签风格）—— 用 skew 伪斜体还原原视频质感
export const Slanted: React.FC<{
  children: React.ReactNode;
  size?: number;
  color?: string;
  weight?: number;
  style?: React.CSSProperties;
}> = ({ children, size = 56, color = COLORS.white, weight = 800, style }) => (
  <div
    style={{
      fontFamily: FONT,
      fontWeight: weight,
      fontSize: size,
      color,
      transform: "skewX(-9deg)",
      letterSpacing: 1,
      whiteSpace: "nowrap",
      ...style,
    }}
  >
    {children}
  </div>
);

// 白色圆角 App 卡片 + 居中 logo
export const AppCard: React.FC<{
  size?: number;
  bg?: string;
  padding?: number;
  children: React.ReactNode;
  glow?: string;
}> = ({ size = 190, bg = "#ffffff", padding, children, glow }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size * 0.26,
      background: bg,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: padding ?? size * 0.2,
      boxShadow: glow
        ? `0 20px 60px -12px ${glow}, 0 0 0 1px rgba(255,255,255,0.06)`
        : "0 20px 50px -14px rgba(0,0,0,0.6)",
    }}
  >
    {children}
  </div>
);

export const LogoImg: React.FC<{ file: string; size?: number }> = ({
  file,
  size = 110,
}) => (
  <Img
    src={staticFile(`logos/${file}`)}
    style={{ width: size, height: size, objectFit: "contain" }}
  />
);

// Codex 专属图标（紫色渐变卡片 + 终端符号），官方无 svg，代码还原
export const CodexIcon: React.FC<{ size?: number }> = ({ size = 190 }) => (
  <AppCard size={size} padding={size * 0.14} glow="rgba(107,92,255,0.5)">
    <div
      style={{
        width: "100%",
        height: "100%",
        borderRadius: size * 0.2,
        background: `radial-gradient(120% 120% at 30% 20%, ${COLORS.codex2}, ${COLORS.codex} 55%, #4b3fd6 100%)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "inset 0 2px 10px rgba(255,255,255,0.25)",
      }}
    >
      <span
        style={{
          fontFamily: "ui-monospace, Menlo, monospace",
          fontSize: size * 0.28,
          fontWeight: 800,
          color: "#fff",
          letterSpacing: -2,
          transform: "translateX(-2px)",
        }}
      >
        {">_"}
      </span>
    </div>
  </AppCard>
);

// 蓝色标签胶囊
export const Pill: React.FC<{
  children: React.ReactNode;
  size?: number;
  color?: string;
}> = ({ children, size = 40, color = COLORS.tagBlue }) => (
  <div
    style={{
      background: color,
      color: "#fff",
      fontFamily: FONT,
      fontWeight: 800,
      fontSize: size,
      padding: `${size * 0.28}px ${size * 0.55}px`,
      borderRadius: 12,
      letterSpacing: 2,
      boxShadow: "0 8px 22px -8px rgba(59,91,253,0.7)",
      whiteSpace: "nowrap",
    }}
  >
    {children}
  </div>
);

// 特性行（图标 + 文案）
export const FeatureRow: React.FC<{
  icon: string;
  children: React.ReactNode;
  size?: number;
}> = ({ icon, children, size = 46 }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: 22,
      fontFamily: FONT,
      fontWeight: 700,
      fontSize: size,
      color: "#fff",
    }}
  >
    <span style={{ fontSize: size * 1.05 }}>{icon}</span>
    <span>{children}</span>
  </div>
);

// 绿色对勾徽标
export const Check: React.FC<{ size?: number }> = ({ size = 56 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size,
      background: COLORS.green,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      boxShadow: "0 6px 18px -6px rgba(34,197,94,0.8)",
    }}
  >
    <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 24 24" fill="none">
      <path
        d="M5 13l4 4L19 7"
        stroke="#fff"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

export const Plus: React.FC<{ size?: number }> = ({ size = 90 }) => (
  <div
    style={{
      fontFamily: FONT,
      fontWeight: 300,
      fontSize: size,
      color: "#fff",
      lineHeight: 1,
    }}
  >
    +
  </div>
);
