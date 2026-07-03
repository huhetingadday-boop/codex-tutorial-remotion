import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT } from "../theme";

// 上升趋势数据点（0..1 归一化，整体向上）
const PTS = [
  0.18, 0.22, 0.2, 0.3, 0.28, 0.42, 0.38, 0.34, 0.46, 0.44, 0.5, 0.62, 0.58,
  0.66, 0.72, 0.78, 0.74, 0.86, 0.92, 1.0,
];

export const TrendChart: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardW = 760;
  const cardH = 620;
  const chartW = 660;
  const chartH = 300;
  const chartX = 50;
  const chartY = 260;

  // 折线绘制进度
  const grow = interpolate(frame, [12, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // 数字滚动
  const num = Math.round(
    interpolate(frame, [10, 55], [0, 12235851], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const toXY = (v: number, i: number) => {
    const x = chartX + (i / (PTS.length - 1)) * chartW;
    const y = chartY + chartH - v * chartH;
    return [x, y] as const;
  };
  const line = PTS.map((v, i) => {
    const [x, y] = toXY(v, i);
    return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
  const area =
    `M${chartX},${chartY + chartH} ` +
    PTS.map((v, i) => {
      const [x, y] = toXY(v, i);
      return `L${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(" ") +
    ` L${chartX + chartW},${chartY + chartH} Z`;

  const revealW = chartX + grow * chartW;
  // 移动光点位置
  const li = Math.min(PTS.length - 1, grow * (PTS.length - 1));
  const i0 = Math.floor(li);
  const i1 = Math.min(PTS.length - 1, i0 + 1);
  const t = li - i0;
  const [x0, y0] = toXY(PTS[i0], i0);
  const [x1, y1] = toXY(PTS[i1], i1);
  const dotX = x0 + (x1 - x0) * t;
  const dotY = y0 + (y1 - y0) * t;

  return (
    <div
      style={{
        width: cardW,
        height: cardH,
        background: COLORS.cardBg,
        borderRadius: 30,
        boxShadow: "0 40px 100px -30px rgba(0,0,0,0.8)",
        fontFamily: FONT,
        padding: 40,
        color: "#1c1c1e",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* 头部 */}
      <div style={{ display: "flex", alignItems: "baseline", gap: 24 }}>
        <span style={{ fontSize: 40, fontWeight: 800 }}>Codex</span>
        <span style={{ fontSize: 44, fontWeight: 800, marginLeft: "auto" }}>
          {num.toLocaleString("en-US")}
        </span>
        <span style={{ fontSize: 34, fontWeight: 800, color: COLORS.red }}>
          32.03% ▲
        </span>
      </div>
      <div
        style={{
          height: 1,
          background: "rgba(0,0,0,0.08)",
          margin: "26px 0 22px",
        }}
      />
      <div style={{ fontSize: 30, fontWeight: 800, marginBottom: 20 }}>
        指数趋势
      </div>
      <div style={{ display: "flex", gap: 14, marginBottom: 8 }}>
        {["近7天", "近30天", "全部"].map((tab, i) => (
          <span
            key={tab}
            style={{
              fontSize: 24,
              fontWeight: 700,
              padding: "10px 20px",
              borderRadius: 12,
              background: i === 1 ? "#d7f5e3" : "rgba(0,0,0,0.05)",
              color: i === 1 ? "#12a150" : "#555",
            }}
          >
            {tab}
          </span>
        ))}
      </div>

      {/* 图表 */}
      <svg
        width={cardW - 80}
        height={chartH + 90}
        style={{ position: "absolute", left: 40, top: chartY - 20 }}
        viewBox={`0 ${chartY - 20} ${cardW - 80} ${chartH + 90}`}
      >
        <defs>
          <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#34d17e" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#34d17e" stopOpacity="0.02" />
          </linearGradient>
          <clipPath id="reveal">
            <rect
              x={0}
              y={0}
              width={revealW}
              height={chartY + chartH + 60}
            />
          </clipPath>
        </defs>
        {/* 横向刻度线 */}
        {[0, 0.25, 0.5, 0.75, 1].map((g) => (
          <line
            key={g}
            x1={chartX}
            x2={chartX + chartW}
            y1={chartY + chartH - g * chartH}
            y2={chartY + chartH - g * chartH}
            stroke="rgba(0,0,0,0.06)"
            strokeWidth={1.5}
          />
        ))}
        <g clipPath="url(#reveal)">
          <path d={area} fill="url(#areaFill)" />
          <path
            d={line}
            fill="none"
            stroke="#20b869"
            strokeWidth={5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        {grow > 0.02 && grow < 0.999 && (
          <circle cx={dotX} cy={dotY} r={9} fill="#12a150" />
        )}
      </svg>
    </div>
  );
};
