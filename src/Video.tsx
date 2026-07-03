import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { Grid } from "./components/Grid";
import { SceneWrap } from "./components/SceneWrap";
import { FPS } from "./theme";
import {
  makeTitle,
  S_Abilities,
  S_Agent,
  S_Barrier,
  S_Build,
  S_CCSwitch,
  S_ConfigDeepSeek,
  S_Detail,
  S_DownloadCCSwitch,
  S_DownloadCodex,
  S_Engineer,
  S_GetKey,
  S_Goal,
  S_Hook,
  S_Login,
  S_Outro1,
  S_Outro2,
  S_Problem,
  S_Restart,
  S_RouteExplain,
  S_RouteSwitch,
  S_Trend,
} from "./scenes";

const s = (sec: number) => Math.round(sec * FPS);

// 时间线：[组件, 秒数]
const TIMELINE: [React.FC, number][] = [
  [S_Hook, 6],
  [S_Trend, 6.5],
  [S_Agent, 6.5],
  [S_Abilities, 7],
  [S_Engineer, 4.5],
  [S_Build, 5.5],
  [S_Barrier, 6.5],
  [S_Goal, 6.5],
  [makeTitle("第一部分", "下载安装 Codex"), 3.5],
  [S_DownloadCodex, 6.5],
  [makeTitle("第二部分", "登录方式说明"), 3.5],
  [S_Login, 6.5],
  [makeTitle("第三部分", "为什么需要 CCSwitch"), 3.5],
  [S_Problem, 6.5],
  [S_CCSwitch, 6.5],
  [makeTitle("第四部分", "下载安装 CCSwitch"), 3.5],
  [S_DownloadCCSwitch, 6.5],
  [makeTitle("第五部分", "配置 DeepSeek & API Key"), 3.5],
  [S_ConfigDeepSeek, 7],
  [S_GetKey, 7.5],
  [makeTitle("第六部分", "配置并开启本地路由"), 3.5],
  [S_RouteExplain, 7],
  [S_RouteSwitch, 6.5],
  [makeTitle("第七部分", "重启 Codex 并测试"), 3.5],
  [S_Restart, 7],
  [S_Detail, 7],
  [S_Outro1, 6],
  [S_Outro2, 7],
];

export const TOTAL_FRAMES = TIMELINE.reduce((a, [, sec]) => a + s(sec), 0);

export const CodexTutorial: React.FC = () => {
  let cursor = 0;
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Grid />
      {TIMELINE.map(([Comp, sec], i) => {
        const dur = s(sec);
        const from = cursor;
        cursor += dur;
        return (
          <Sequence key={i} from={from} durationInFrames={dur}>
            <SceneWrap durationInFrames={dur}>
              <Comp />
            </SceneWrap>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
