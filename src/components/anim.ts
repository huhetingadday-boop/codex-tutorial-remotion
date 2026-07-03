import { interpolate, spring } from "remotion";

// 统一的入场：弹性上浮 + 淡入
export const enter = (
  frame: number,
  fps: number,
  delay = 0,
  distance = 40,
) => {
  const s = spring({
    frame: frame - delay,
    fps,
    config: { damping: 200, mass: 0.9, stiffness: 120 },
  });
  const opacity = interpolate(frame - delay, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return { opacity, translateY: (1 - s) * distance, scale: 0.9 + s * 0.1, s };
};

// 弹入（图标用）
export const pop = (frame: number, fps: number, delay = 0) => {
  const s = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, mass: 0.8, stiffness: 130 },
  });
  const opacity = interpolate(frame - delay, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return { opacity, scale: s };
};

// 场景末尾淡出
export const outFade = (
  frame: number,
  total: number,
  len = 12,
) =>
  interpolate(frame, [total - len, total], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
