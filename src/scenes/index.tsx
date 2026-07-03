import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT } from "../theme";
import { Caption } from "../components/Caption";
import {
  AppCard,
  Check,
  CodexIcon,
  FeatureRow,
  LogoImg,
  Pill,
  Plus,
  Slanted,
} from "../components/primitives";
import { TrendChart } from "../components/TrendChart";
import { SectionTitle } from "../components/SectionTitle";
import { enter, pop } from "../components/anim";

// ---------- 小工具 ----------
const Col: React.FC<{ gap?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({
  gap = 30,
  children,
  style,
}) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap, ...style }}>
    {children}
  </div>
);
const Row: React.FC<{ gap?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({
  gap = 60,
  children,
  style,
}) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap, ...style }}>
    {children}
  </div>
);

const useFps = () => useVideoConfig().fps;

// 图标 + 下方倾斜标签
const IconLabel: React.FC<{
  children: React.ReactNode;
  label: string;
  labelColor?: string;
  delay?: number;
  labelSize?: number;
}> = ({ children, label, labelColor, delay = 0, labelSize = 58 }) => {
  const frame = useCurrentFrame();
  const fps = useFps();
  const p = pop(frame, fps, delay);
  return (
    <Col gap={26} style={{ opacity: p.opacity, transform: `scale(${p.scale})` }}>
      {children}
      <Slanted size={labelSize} color={labelColor}>
        {label}
      </Slanted>
    </Col>
  );
};

// 竖排暗浮卡（信息条）
const InfoBar: React.FC<{ children: React.ReactNode; delay?: number; accent?: string }> = ({
  children,
  delay = 0,
  accent = COLORS.codex,
}) => {
  const frame = useCurrentFrame();
  const fps = useFps();
  const e = enter(frame, fps, delay, 30);
  return (
    <div
      style={{
        opacity: e.opacity,
        transform: `translateX(${(1 - e.s) * -40}px)`,
        display: "flex",
        alignItems: "center",
        gap: 24,
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.09)",
        borderLeft: `6px solid ${accent}`,
        borderRadius: 16,
        padding: "26px 40px",
        fontFamily: FONT,
        fontWeight: 700,
        fontSize: 48,
        color: "#fff",
        minWidth: 560,
      }}
    >
      {children}
    </div>
  );
};

// ============================================================
// 0. HOOK 开场
// ============================================================
export const S_Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const fps = useFps();
  const title = enter(frame, fps, 30, 30);
  const sub = enter(frame, fps, 42, 20);
  return (
    <Col gap={70}>
      <Row gap={90}>
        <IconLabel label="Codex" delay={4}>
          <CodexIcon size={230} />
        </IconLabel>
        <div style={{ opacity: pop(frame, fps, 12).opacity }}>
          <Plus size={110} />
        </div>
        <IconLabel label="DeepSeek" delay={18}>
          <AppCard size={230} glow="rgba(77,107,254,0.5)">
            <LogoImg file="deepseek.svg" size={150} />
          </AppCard>
        </IconLabel>
        <Col gap={20} style={{ marginLeft: 30, opacity: enter(frame, fps, 26, 20).opacity }}>
          <Pill size={44}>无需订阅</Pill>
          <Pill size={44} color={COLORS.deepseek}>
            国内直连
          </Pill>
        </Col>
      </Row>
      <Col gap={22} style={{ marginTop: 20 }}>
        <div
          style={{
            fontFamily: FONT,
            fontWeight: 900,
            fontSize: 96,
            color: "#fff",
            opacity: title.opacity,
            transform: `translateY(${title.translateY}px) skewX(-6deg)`,
            textShadow: "0 10px 40px rgba(0,0,0,0.6)",
          }}
        >
          Codex 保姆级安装教程
        </div>
        <div
          style={{
            fontFamily: FONT,
            fontWeight: 700,
            fontSize: 46,
            color: COLORS.codex2,
            opacity: sub.opacity,
            transform: `translateY(${sub.translateY}px)`,
          }}
        >
          不用 ChatGPT 会员，国内也能直接用 DeepSeek
        </div>
      </Col>
    </Col>
  );
};

// ============================================================
// 1. 热度趋势
// ============================================================
export const S_Trend: React.FC = () => {
  const frame = useCurrentFrame();
  const fps = useFps();
  const e = enter(frame, fps, 4, 30);
  return (
    <>
      <div style={{ opacity: e.opacity, transform: `translateY(${e.translateY}px) scale(${e.scale})` }}>
        <TrendChart />
      </div>
      <Caption>最近 Codex 的热度越来越高，为什么大家都在用？</Caption>
    </>
  );
};

// ============================================================
// 2. 普通 AI vs AI Agent
// ============================================================
const CompareCard: React.FC<{
  tag: string;
  tagColor: string;
  title: string;
  desc: string;
  delay: number;
}> = ({ tag, tagColor, title, desc, delay }) => {
  const frame = useCurrentFrame();
  const fps = useFps();
  const e = enter(frame, fps, delay, 40);
  return (
    <div
      style={{
        opacity: e.opacity,
        transform: `translateY(${e.translateY}px)`,
        width: 560,
        height: 420,
        borderRadius: 28,
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.1)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 28,
        padding: 40,
      }}
    >
      <div
        style={{
          background: tagColor,
          color: "#fff",
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: 38,
          padding: "12px 30px",
          borderRadius: 14,
        }}
      >
        {tag}
      </div>
      <Slanted size={62}>{title}</Slanted>
      <div
        style={{
          fontFamily: FONT,
          fontWeight: 600,
          fontSize: 40,
          color: COLORS.sub,
          textAlign: "center",
        }}
      >
        {desc}
      </div>
    </div>
  );
};

export const S_Agent: React.FC = () => {
  const frame = useCurrentFrame();
  const fps = useFps();
  return (
    <>
      <Row gap={80}>
        <CompareCard
          tag="普通 AI 聊天"
          tagColor="#555b66"
          title="会思考的助手"
          desc="你问它，它答你"
          delay={4}
        />
        <div style={{ opacity: pop(frame, fps, 16).opacity }}>
          <Slanted size={80} color={COLORS.codex2}>
            VS
          </Slanted>
        </div>
        <CompareCard
          tag="Codex = AI Agent"
          tagColor={COLORS.codex}
          title="会执行的工程师"
          desc="给目标，它自己干"
          delay={22}
        />
      </Row>
      <Caption>普通 AI 只是回答问题，而 Codex 能真正帮你执行任务</Caption>
    </>
  );
};

// ============================================================
// 3. 能力清单
// ============================================================
export const S_Abilities: React.FC = () => {
  const items = [
    ["💻", "写代码"],
    ["🛠️", "改项目"],
    ["🌐", "做网站"],
    ["📱", "开发 App"],
    ["📂", "处理文件"],
    ["🖱️", "自动完成电脑操作"],
  ];
  return (
    <>
      <Col gap={40}>
        <Slanted size={64} color={COLORS.codex2} style={{ marginBottom: 8 }}>
          Codex 能帮你做什么
        </Slanted>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "28px 80px",
          }}
        >
          {items.map(([icon, text], i) => (
            <AbilityItem key={text} icon={icon} text={text} delay={i * 6} />
          ))}
        </div>
      </Col>
      <Caption>你只需要告诉它目标，它会自己拆任务、执行、检查结果</Caption>
    </>
  );
};
const AbilityItem: React.FC<{ icon: string; text: string; delay: number }> = ({
  icon,
  text,
  delay,
}) => {
  const frame = useCurrentFrame();
  const fps = useFps();
  const e = enter(frame, fps, delay, 30);
  return (
    <div
      style={{
        opacity: e.opacity,
        transform: `translateX(${(1 - e.s) * -30}px)`,
        display: "flex",
        alignItems: "center",
        gap: 24,
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 18,
        padding: "24px 40px",
        width: 480,
        fontFamily: FONT,
        fontWeight: 700,
        fontSize: 52,
        color: "#fff",
      }}
    >
      <span style={{ fontSize: 56 }}>{icon}</span>
      {text}
    </div>
  );
};

// ============================================================
// 4. 一个坐在你电脑旁边的 AI 工程师
// ============================================================
export const S_Engineer: React.FC = () => {
  const frame = useCurrentFrame();
  const fps = useFps();
  const p = pop(frame, fps, 6);
  const t = enter(frame, fps, 16, 40);
  return (
    <Col gap={50}>
      <div style={{ opacity: p.opacity, transform: `scale(${p.scale})` }}>
        <CodexIcon size={220} />
      </div>
      <div
        style={{
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: 84,
          color: "#fff",
          textAlign: "center",
          lineHeight: 1.3,
          opacity: t.opacity,
          transform: `translateY(${t.translateY}px)`,
          maxWidth: 1400,
        }}
      >
        就像一个坐在你电脑旁边的
        <br />
        <span style={{ color: COLORS.codex2 }}>AI 工程师</span>
      </div>
    </Col>
  );
};

// ============================================================
// 5. 做网站 / App / 小程序
// ============================================================
const MiniBrowser = () => (
  <div style={{ width: 200, height: 150, borderRadius: 16, background: "#fff", overflow: "hidden", boxShadow: "0 16px 40px -12px rgba(0,0,0,0.6)" }}>
    <div style={{ height: 34, background: "#5aa469", display: "flex", alignItems: "center", gap: 8, padding: "0 14px" }}>
      {["#fff", "#fff", "#fff"].map((c, i) => (
        <span key={i} style={{ width: 12, height: 12, borderRadius: 12, background: c, opacity: 0.9 }} />
      ))}
    </div>
    <div style={{ padding: 18 }}>
      <div style={{ height: 60, borderRadius: 10, background: "linear-gradient(135deg,#bfe3c4,#7cc98a)" }} />
      <div style={{ height: 10, width: "70%", background: "#dfe6df", borderRadius: 6, marginTop: 12 }} />
    </div>
  </div>
);
const MiniPhone = () => (
  <div style={{ width: 100, height: 180, borderRadius: 22, background: "#fff", padding: 12, boxShadow: "0 16px 40px -12px rgba(0,0,0,0.6)" }}>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
      {["#5b8def", "#f2c94c", "#eb5757", "#7cc98a"].map((c) => (
        <span key={c} style={{ height: 34, borderRadius: 8, background: c }} />
      ))}
    </div>
  </div>
);
const MiniApplet = () => (
  <div style={{ width: 150, height: 150, borderRadius: 150, background: "#3fbb52", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 16px 40px -12px rgba(63,187,82,0.6)" }}>
    <span style={{ fontSize: 92, color: "#fff", fontWeight: 800, lineHeight: 1 }}>∞</span>
  </div>
);

export const S_Build: React.FC = () => (
  <>
    <Row gap={130}>
      <IconLabel label="网站" delay={2} labelSize={54}>
        <div style={{ height: 200, display: "flex", alignItems: "center" }}><MiniBrowser /></div>
      </IconLabel>
      <IconLabel label="APP" delay={12} labelSize={54}>
        <div style={{ height: 200, display: "flex", alignItems: "center" }}><MiniPhone /></div>
      </IconLabel>
      <IconLabel label="小程序" delay={22} labelSize={54}>
        <div style={{ height: 200, display: "flex", alignItems: "center" }}><MiniApplet /></div>
      </IconLabel>
    </Row>
    <Caption>写代码、做网站、开发 App，统统不在话下</Caption>
  </>
);

// ============================================================
// 6. 官方门槛（痛点）
// ============================================================
const PriceCard = () => {
  const frame = useCurrentFrame();
  const fps = useFps();
  const e = enter(frame, fps, 4, 40);
  return (
    <div
      style={{
        opacity: e.opacity,
        transform: `translateY(${e.translateY}px)`,
        width: 460,
        background: COLORS.cardBg,
        borderRadius: 28,
        padding: 44,
        fontFamily: FONT,
        color: "#1c1c1e",
        boxShadow: "0 40px 90px -30px rgba(0,0,0,0.8)",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 44, fontWeight: 800 }}>Plus</span>
        <span style={{ fontSize: 24, fontWeight: 700, background: "#e6e3ff", color: COLORS.codex, padding: "6px 16px", borderRadius: 10 }}>热门</span>
      </div>
      <div style={{ marginTop: 26, display: "flex", alignItems: "flex-end", gap: 6 }}>
        <span style={{ fontSize: 34, fontWeight: 800 }}>$</span>
        <span style={{ fontSize: 96, fontWeight: 900, lineHeight: 0.9 }}>20</span>
        <span style={{ fontSize: 28, color: "#888", marginBottom: 12 }}>USD / 月</span>
      </div>
      <div style={{ marginTop: 18, fontSize: 30, fontWeight: 700, color: "#444" }}>解锁全面体验</div>
      <div style={{ marginTop: 26, background: COLORS.codex, color: "#fff", textAlign: "center", padding: "22px 0", borderRadius: 16, fontSize: 34, fontWeight: 800 }}>
        升级至 Plus
      </div>
    </div>
  );
};

export const S_Barrier: React.FC = () => (
  <>
    <Row gap={90}>
      <PriceCard />
      <Col gap={30} style={{ alignItems: "flex-start" }}>
        <Slanted size={60} color="#fff" style={{ marginBottom: 10 }}>
          官方 Codex 通常需要
        </Slanted>
        {["ChatGPT 账号", "付费订阅", "特定网络环境"].map((t, i) => (
          <InfoBar key={t} delay={8 + i * 8} accent={COLORS.red}>
            <span style={{ color: COLORS.red, fontSize: 46 }}>✕</span>
            {t}
          </InfoBar>
        ))}
      </Col>
    </Row>
    <Caption>对很多国内用户来说，官方的体验门槛比较高</Caption>
  </>
);

// ============================================================
// 7. 本期目标
// ============================================================
export const S_Goal: React.FC = () => {
  const frame = useCurrentFrame();
  const fps = useFps();
  const t = enter(frame, fps, 4, 40);
  const b = pop(frame, fps, 30);
  return (
    <>
      <Col gap={50}>
        <div
          style={{
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: 52,
            color: COLORS.sub,
            opacity: t.opacity,
            transform: `translateY(${t.translateY}px)`,
          }}
        >
          今天这期我们要做的事
        </div>
        <Row gap={50}>
          <div style={{ opacity: enter(frame, fps, 12, 30).opacity }}>
            <CodexIcon size={150} />
          </div>
          <Slanted size={70} color="#fff">→</Slanted>
          <div style={{ opacity: enter(frame, fps, 20, 30).opacity }}>
            <AppCard size={150} glow="rgba(77,107,254,0.5)">
              <LogoImg file="deepseek.svg" size={100} />
            </AppCard>
          </div>
        </Row>
        <div
          style={{
            fontFamily: FONT,
            fontWeight: 900,
            fontSize: 66,
            color: "#fff",
            opacity: enter(frame, fps, 24, 30).opacity,
          }}
        >
          一步步带你把 Codex 接入 <span style={{ color: COLORS.deepseek }}>DeepSeek</span>
        </div>
        <div
          style={{
            opacity: b.scale,
            transform: `scale(${0.8 + b.scale * 0.2})`,
            background: "linear-gradient(90deg,#ffcf4d,#ff9e2c)",
            color: "#3a2a00",
            fontFamily: FONT,
            fontWeight: 900,
            fontSize: 44,
            padding: "20px 46px",
            borderRadius: 18,
          }}
        >
          ⭐ 建议先收藏码住，照着做基本一次成功
        </div>
      </Col>
    </>
  );
};

// ============================================================
// 通用：分段标题
// ============================================================
export const makeTitle = (index: string, title: string): React.FC =>
  function TitleScene() {
    return <SectionTitle index={index} title={title} />;
  };

// ============================================================
// 8. 下载安装 Codex
// ============================================================
const BrowserMock: React.FC<{ url: string; children: React.ReactNode; delay?: number }> = ({
  url,
  children,
  delay = 4,
}) => {
  const frame = useCurrentFrame();
  const fps = useFps();
  const e = enter(frame, fps, delay, 40);
  return (
    <div
      style={{
        opacity: e.opacity,
        transform: `translateY(${e.translateY}px)`,
        width: 1200,
        borderRadius: 24,
        overflow: "hidden",
        background: "#20242b",
        boxShadow: "0 40px 100px -30px rgba(0,0,0,0.8)",
        border: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <div style={{ height: 66, background: "#2b3038", display: "flex", alignItems: "center", gap: 14, padding: "0 26px" }}>
        {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
          <span key={c} style={{ width: 20, height: 20, borderRadius: 20, background: c }} />
        ))}
        <div style={{ marginLeft: 20, flex: 1, height: 42, borderRadius: 12, background: "#171a1f", display: "flex", alignItems: "center", padding: "0 22px", fontFamily: FONT, fontSize: 28, color: "#9aa4b2", fontWeight: 600 }}>
          🔒 {url}
        </div>
      </div>
      <div style={{ padding: 60, display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}>
        {children}
      </div>
    </div>
  );
};
const DownloadBtn: React.FC<{ label: string; primary?: boolean; delay: number }> = ({ label, primary, delay }) => {
  const frame = useCurrentFrame();
  const fps = useFps();
  const p = pop(frame, fps, delay);
  return (
    <div
      style={{
        opacity: p.opacity,
        transform: `scale(${p.scale})`,
        background: primary ? COLORS.codex : "rgba(255,255,255,0.08)",
        border: primary ? "none" : "1px solid rgba(255,255,255,0.2)",
        color: "#fff",
        fontFamily: FONT,
        fontWeight: 800,
        fontSize: 40,
        padding: "26px 54px",
        borderRadius: 18,
        boxShadow: primary ? "0 16px 40px -12px rgba(107,92,255,0.7)" : "none",
      }}
    >
      {label}
    </div>
  );
};
export const S_DownloadCodex: React.FC = () => (
  <>
    <BrowserMock url="openai.com/codex">
      <CodexIcon size={150} />
      <Slanted size={56}>下载 Codex</Slanted>
      <Row gap={40}>
        <DownloadBtn label="⬇ Download for Windows" primary delay={20} />
        <DownloadBtn label="⬇ Download for Mac" delay={30} />
      </Row>
    </BrowserMock>
    <Caption>打开官网，网页会自动识别你的系统，下载后按提示安装即可</Caption>
  </>
);

// ============================================================
// 9. 登录方式
// ============================================================
const OptionCard: React.FC<{ num: string; title: string; lines: string[]; hot?: boolean; delay: number }> = ({
  num,
  title,
  lines,
  hot,
  delay,
}) => {
  const frame = useCurrentFrame();
  const fps = useFps();
  const e = enter(frame, fps, delay, 40);
  return (
    <div
      style={{
        opacity: e.opacity,
        transform: `translateY(${e.translateY}px)`,
        width: 620,
        minHeight: 420,
        borderRadius: 28,
        background: hot ? "rgba(107,92,255,0.12)" : "rgba(255,255,255,0.04)",
        border: `2px solid ${hot ? COLORS.codex : "rgba(255,255,255,0.1)"}`,
        padding: 48,
        fontFamily: FONT,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 22, marginBottom: 30 }}>
        <span style={{ width: 74, height: 74, borderRadius: 74, background: hot ? COLORS.codex : "#4a4f59", color: "#fff", fontSize: 44, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center" }}>{num}</span>
        <span style={{ fontSize: 52, fontWeight: 800, color: "#fff" }}>{title}</span>
      </div>
      {lines.map((l) => (
        <div key={l} style={{ fontSize: 40, fontWeight: 600, color: COLORS.sub, marginTop: 18 }}>
          · {l}
        </div>
      ))}
      {hot && (
        <div style={{ marginTop: 34, display: "inline-block", background: COLORS.codex, color: "#fff", fontSize: 32, fontWeight: 800, padding: "12px 26px", borderRadius: 12 }}>
          本期重点 👉 接入国产模型
        </div>
      )}
    </div>
  );
};
export const S_Login: React.FC = () => (
  <>
    <Row gap={70}>
      <OptionCard num="1" title="ChatGPT 登录" lines={["有 ChatGPT Plus / Pro", "会员含 Codex 额度", "直接登录即可用"]} delay={4} />
      <OptionCard num="2" title="API Key 登录" lines={["没有订阅也能用", "填入 API Key 即可", "今天用它接国产模型"]} hot delay={18} />
    </Row>
    <Caption>两种登录方式：有会员直接登，没有就用 API Key</Caption>
  </>
);

// ============================================================
// 10. 为什么需要 CCSwitch —— 问题
// ============================================================
export const S_Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const fps = useFps();
  return (
    <>
      <Col gap={44}>
        <Row gap={40}>
          <div style={{ opacity: enter(frame, fps, 4, 30).opacity }}>
            <CodexIcon size={150} />
          </div>
          <Col gap={6} style={{ opacity: enter(frame, fps, 10, 20).opacity }}>
            <Slanted size={42} color={COLORS.sub}>默认只能连</Slanted>
            <Slanted size={38} color="#fff">— — →</Slanted>
          </Col>
          <div style={{ opacity: enter(frame, fps, 14, 30).opacity }}>
            <AppCard size={150}>
              <LogoImg file="openai.svg" size={100} />
            </AppCard>
          </div>
        </Row>
        <div style={{ display: "flex", gap: 30 }}>
          <InfoBar delay={22} accent={COLORS.red}>
            <span style={{ color: COLORS.red }}>⚠️</span> 找不到配置文件在哪
          </InfoBar>
          <InfoBar delay={30} accent={COLORS.red}>
            <span style={{ color: COLORS.red }}>⚠️</span> 改错可能直接跑不起来
          </InfoBar>
        </div>
      </Col>
      <Caption>Codex 默认只连 OpenAI，想用 DeepSeek 得手动改配置，风险不小</Caption>
    </>
  );
};

// ============================================================
// 11. CCSwitch 作用
// ============================================================
export const S_CCSwitch: React.FC = () => {
  const frame = useCurrentFrame();
  const fps = useFps();
  const t = enter(frame, fps, 4, 30);
  return (
    <>
      <Col gap={50}>
        <div
          style={{
            fontFamily: FONT,
            fontWeight: 900,
            fontSize: 72,
            color: "#fff",
            opacity: t.opacity,
            transform: `translateY(${t.translateY}px)`,
          }}
        >
          用 <span style={{ color: COLORS.codex2 }}>CCSwitch</span> 把复杂配置变成可视化
        </div>
        <Row gap={44}>
          {[
            ["选模型", "🎯", 12],
            ["填 API Key", "🔑", 22],
            ["点切换", "🔄", 32],
          ].map(([label, icon, d]) => (
            <StepChip key={label as string} icon={icon as string} label={label as string} delay={d as number} />
          ))}
        </Row>
        <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 42, color: COLORS.sub, opacity: enter(frame, fps, 40, 20).opacity }}>
          DeepSeek · MiniMax · GLM 智谱 都能一键切换
        </div>
      </Col>
    </>
  );
};
const StepChip: React.FC<{ icon: string; label: string; delay: number }> = ({ icon, label, delay }) => {
  const frame = useCurrentFrame();
  const fps = useFps();
  const p = pop(frame, fps, delay);
  return (
    <Col
      gap={20}
      style={{
        opacity: p.opacity,
        transform: `scale(${p.scale})`,
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: 24,
        padding: "40px 56px",
        minWidth: 300,
      }}
    >
      <span style={{ fontSize: 90 }}>{icon}</span>
      <Slanted size={52}>{label}</Slanted>
    </Col>
  );
};

// ============================================================
// 12. 下载 CCSwitch
// ============================================================
export const S_DownloadCCSwitch: React.FC = () => {
  const frame = useCurrentFrame();
  const fps = useFps();
  return (
    <>
      <BrowserMock url="github.com  ›  CCSwitch  ›  Releases">
        <Row gap={26} style={{ flexWrap: "wrap" }}>
          <LogoImg file="github.svg" size={90} />
          <Slanted size={50} style={{ color: "#fff" }}>Releases → Assets</Slanted>
        </Row>
        <Row gap={50} style={{ marginTop: 10 }}>
          <FileChip ext=".msi" os="Windows" delay={24} />
          <FileChip ext=".dmg" os="Mac" delay={32} />
        </Row>
      </BrowserMock>
      <Caption>去 GitHub 发布页，往下找到 Assets，选对应系统的安装包</Caption>
    </>
  );
};
const FileChip: React.FC<{ ext: string; os: string; delay: number }> = ({ ext, os, delay }) => {
  const frame = useCurrentFrame();
  const fps = useFps();
  const p = pop(frame, fps, delay);
  return (
    <Col
      gap={12}
      style={{
        opacity: p.opacity,
        transform: `scale(${p.scale})`,
        background: "rgba(255,255,255,0.06)",
        border: "1px solid rgba(255,255,255,0.15)",
        borderRadius: 18,
        padding: "28px 46px",
      }}
    >
      <span style={{ fontFamily: "ui-monospace,Menlo,monospace", fontSize: 56, fontWeight: 800, color: COLORS.codex2 }}>{ext}</span>
      <span style={{ fontFamily: FONT, fontSize: 34, fontWeight: 700, color: "#fff" }}>{os} 用户</span>
    </Col>
  );
};

// ============================================================
// 13. 配置 DeepSeek 供应商
// ============================================================
const StepList: React.FC<{ steps: [string, string][]; startDelay?: number }> = ({ steps, startDelay = 4 }) => (
  <Col gap={26} style={{ alignItems: "stretch" }}>
    {steps.map(([n, text], i) => (
      <StepRow key={text} n={n} text={text} delay={startDelay + i * 8} />
    ))}
  </Col>
);
const StepRow: React.FC<{ n: string; text: string; delay: number }> = ({ n, text, delay }) => {
  const frame = useCurrentFrame();
  const fps = useFps();
  const e = enter(frame, fps, delay, 30);
  return (
    <div
      style={{
        opacity: e.opacity,
        transform: `translateX(${(1 - e.s) * -40}px)`,
        display: "flex",
        alignItems: "center",
        gap: 28,
        fontFamily: FONT,
        fontWeight: 700,
        fontSize: 50,
        color: "#fff",
      }}
    >
      <span style={{ width: 66, height: 66, borderRadius: 66, background: COLORS.codex, color: "#fff", fontSize: 36, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{n}</span>
      <span dangerouslySetInnerHTML={{ __html: text }} />
    </div>
  );
};
export const S_ConfigDeepSeek: React.FC = () => (
  <>
    <Row gap={90}>
      <AppCard size={230} glow="rgba(77,107,254,0.5)">
        <LogoImg file="deepseek.svg" size={150} />
      </AppCard>
      <StepList
        steps={[
          ["1", "打开 CCSwitch，先切到 <b>Codex</b>"],
          ["2", "点击右侧 <b style='color:#8b7bff'>➕ 添加供应商</b>"],
          ["3", "选择 <b style='color:#4d6bfe'>DeepSeek</b>，配置自动填好"],
          ["4", "只需填写 <b>API Key</b> 👉"],
        ]}
      />
    </Row>
    <Caption>第一次打开先切到 Codex，再添加 DeepSeek 供应商</Caption>
  </>
);

// ============================================================
// 14. 获取 API Key
// ============================================================
export const S_GetKey: React.FC = () => {
  const frame = useCurrentFrame();
  const fps = useFps();
  const key = enter(frame, fps, 34, 30);
  return (
    <>
      <Col gap={44}>
        <StepList
          steps={[
            ["1", "打开 DeepSeek 开放平台 · 进入控制台"],
            ["2", "余额不足先充值一点"],
            ["3", "找到 <b>API Keys</b> → 创建 Key"],
          ]}
        />
        <div
          style={{
            opacity: key.opacity,
            transform: `translateY(${key.translateY}px)`,
            display: "flex",
            alignItems: "center",
            gap: 24,
            background: "#0f1115",
            border: "1px solid rgba(139,123,255,0.5)",
            borderRadius: 18,
            padding: "28px 44px",
            fontFamily: "ui-monospace,Menlo,monospace",
            fontSize: 52,
            fontWeight: 700,
            color: COLORS.codex2,
          }}
        >
          🔑 sk-a1b2c3d4••••••••••••••••
        </div>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 44, color: "#ffcf4d", opacity: enter(frame, fps, 44, 20).opacity }}>
          ⚠️ 这串 Key 只完整显示一次，务必复制保存
        </div>
      </Col>
      <Caption>创建后会得到 sk- 开头的密钥，只显示一次，一定要复制保存</Caption>
    </>
  );
};

// ============================================================
// 15. 本地路由 = 翻译层
// ============================================================
export const S_RouteExplain: React.FC = () => {
  const frame = useCurrentFrame();
  const fps = useFps();
  const mid = pop(frame, fps, 18);
  return (
    <>
      <Row gap={50}>
        <IconLabel label="Codex" delay={4} labelSize={46}>
          <CodexIcon size={170} />
        </IconLabel>
        <Slanted size={60} color="#fff" style={{ opacity: enter(frame, fps, 12, 10).opacity }}>⇄</Slanted>
        <Col
          gap={14}
          style={{
            opacity: mid.opacity,
            transform: `scale(${mid.scale})`,
            background: "linear-gradient(135deg,rgba(107,92,255,0.25),rgba(77,107,254,0.25))",
            border: "2px dashed rgba(139,123,255,0.7)",
            borderRadius: 24,
            padding: "40px 50px",
          }}
        >
          <span style={{ fontSize: 80 }}>🔀</span>
          <Slanted size={46} color="#fff">本地路由</Slanted>
          <span style={{ fontFamily: FONT, fontSize: 32, color: COLORS.sub, fontWeight: 600 }}>翻译层</span>
        </Col>
        <Slanted size={60} color="#fff" style={{ opacity: enter(frame, fps, 24, 10).opacity }}>⇄</Slanted>
        <IconLabel label="DeepSeek" delay={30} labelSize={46}>
          <AppCard size={170} glow="rgba(77,107,254,0.5)">
            <LogoImg file="deepseek.svg" size={110} />
          </AppCard>
        </IconLabel>
      </Row>
      <Caption>两者接口格式不同，本地路由就是中间的「翻译层」</Caption>
    </>
  );
};

// ============================================================
// 16. 开启路由开关
// ============================================================
const Toggle: React.FC<{ label: string; delay: number }> = ({ label, delay }) => {
  const frame = useCurrentFrame();
  const fps = useFps();
  const e = enter(frame, fps, delay, 26);
  const on = pop(frame, fps, delay + 6);
  return (
    <div
      style={{
        opacity: e.opacity,
        transform: `translateX(${(1 - e.s) * -30}px)`,
        display: "flex",
        alignItems: "center",
        gap: 30,
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: 18,
        padding: "26px 40px",
        width: 720,
        fontFamily: FONT,
        fontWeight: 700,
        fontSize: 44,
        color: "#fff",
      }}
    >
      <span style={{ flex: 1 }}>{label}</span>
      <span style={{ width: 96, height: 52, borderRadius: 52, background: COLORS.green, position: "relative", boxShadow: "0 4px 14px -4px rgba(34,197,94,0.8)" }}>
        <span style={{ position: "absolute", top: 5, left: 5 + on.scale * 44, width: 42, height: 42, borderRadius: 42, background: "#fff" }} />
      </span>
    </div>
  );
};
export const S_RouteSwitch: React.FC = () => (
  <>
    <Col gap={30}>
      <Slanted size={58} color={COLORS.codex2} style={{ marginBottom: 12 }}>
        设置 → 路由
      </Slanted>
      <Toggle label="显示主页路由开关" delay={8} />
      <Toggle label="路由总开关（核心）" delay={18} />
      <div style={{ display: "flex", alignItems: "center", gap: 24, marginTop: 14 }}>
        <Check size={60} />
        <Slanted size={50} color="#fff">在供应商列表启用 DeepSeek</Slanted>
      </div>
    </Col>
    <Caption>进设置打开两个开关，再在列表里启用 DeepSeek</Caption>
  </>
);

// ============================================================
// 17. 重启并测试
// ============================================================
const Terminal: React.FC<{ delay?: number }> = ({ delay = 20 }) => {
  const frame = useCurrentFrame();
  const fps = useFps();
  const e = enter(frame, fps, delay, 30);
  const reply = frame > delay + 24;
  return (
    <div
      style={{
        opacity: e.opacity,
        transform: `translateY(${e.translateY}px)`,
        width: 900,
        background: "#0d0f13",
        borderRadius: 22,
        border: "1px solid rgba(255,255,255,0.1)",
        overflow: "hidden",
        boxShadow: "0 40px 90px -30px rgba(0,0,0,0.8)",
      }}
    >
      <div style={{ height: 54, background: "#1a1d23", display: "flex", alignItems: "center", gap: 12, padding: "0 22px" }}>
        {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
          <span key={c} style={{ width: 16, height: 16, borderRadius: 16, background: c }} />
        ))}
        <span style={{ marginLeft: 16, fontFamily: "ui-monospace,Menlo,monospace", fontSize: 26, color: "#7c8598" }}>codex</span>
      </div>
      <div style={{ padding: 44, fontFamily: "ui-monospace,Menlo,monospace", fontSize: 40, lineHeight: 1.7 }}>
        <div style={{ color: "#8b7bff" }}>› 你好，介绍一下你自己</div>
        {reply && (
          <div style={{ color: "#c7d0dc", marginTop: 18 }}>
            你好！我可以帮你写代码、改项目、
            <br />
            做网站、处理文件…… <span style={{ color: COLORS.green }}>▍</span>
          </div>
        )}
      </div>
    </div>
  );
};
export const S_Restart: React.FC = () => {
  const frame = useCurrentFrame();
  const fps = useFps();
  return (
    <>
      <Col gap={40}>
        <div style={{ opacity: enter(frame, fps, 4, 30).opacity, display: "flex", alignItems: "center", gap: 20, background: "rgba(255,207,77,0.14)", border: "1px solid rgba(255,207,77,0.5)", borderRadius: 16, padding: "22px 40px", fontFamily: FONT, fontWeight: 800, fontSize: 46, color: "#ffcf4d" }}>
          ⚠️ 改完配置，一定要彻底退出后台，再重新打开
        </div>
        <Terminal delay={22} />
      </Col>
      <Caption>不是关窗口，是完全退出，再重开输入「你好」测试</Caption>
    </>
  );
};

// ============================================================
// 18. 你是什么模型 · 判断标准
// ============================================================
export const S_Detail: React.FC = () => {
  const frame = useCurrentFrame();
  const fps = useFps();
  return (
    <>
      <Col gap={44}>
        <div style={{ opacity: enter(frame, fps, 4, 30).opacity, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 20, padding: "34px 50px", fontFamily: FONT, fontSize: 46, color: "#fff", fontWeight: 700, maxWidth: 1300, textAlign: "center" }}>
          问它「你是什么模型？」，它可能回答 <b style={{ color: COLORS.codex2 }}>GPT-5</b>
          <br />
          <span style={{ color: COLORS.sub, fontSize: 40 }}>不用纠结 —— 模型不一定知道自己是谁，还带了系统提示词</span>
        </div>
        <div style={{ opacity: pop(frame, fps, 26).scale, transform: `scale(${0.85 + pop(frame, fps, 26).scale * 0.15})`, display: "flex", alignItems: "center", gap: 24, background: "linear-gradient(90deg,#22c55e,#16a34a)", color: "#fff", fontFamily: FONT, fontWeight: 900, fontSize: 56, padding: "28px 56px", borderRadius: 20 }}>
          <Check size={64} /> 能正常执行任务，就是成功
        </div>
      </Col>
      <Caption>判断成功的标准不是它说自己是谁，而是能不能干活</Caption>
    </>
  );
};

// ============================================================
// 19. 结尾 · 恭喜
// ============================================================
export const S_Outro1: React.FC = () => {
  const frame = useCurrentFrame();
  const fps = useFps();
  const p = pop(frame, fps, 6);
  const t = enter(frame, fps, 18, 40);
  return (
    <Col gap={50}>
      <Row gap={50} style={{ opacity: p.opacity, transform: `scale(${p.scale})` }}>
        <CodexIcon size={170} />
        <Plus size={80} />
        <AppCard size={170} glow="rgba(77,107,254,0.5)">
          <LogoImg file="deepseek.svg" size={110} />
        </AppCard>
      </Row>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 96, color: "#fff", opacity: t.opacity, transform: `translateY(${t.translateY}px) skewX(-6deg)`, textShadow: "0 10px 40px rgba(0,0,0,0.6)" }}>
        🎉 搞定！开启 Vibe Coding
      </div>
      <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 46, color: COLORS.codex2, opacity: enter(frame, fps, 28, 20).opacity }}>
        没登录 ChatGPT，也没用 OpenAI，全程走的 DeepSeek
      </div>
    </Col>
  );
};

// ============================================================
// 20. 结尾 · 预告 + 关注
// ============================================================
export const S_Outro2: React.FC = () => {
  const frame = useCurrentFrame();
  const fps = useFps();
  const items = ["Codex 基础使用方法", "让 AI Agent 自动开发项目", "用 Codex 做网站、App 全流程"];
  return (
    <>
      <Col gap={40}>
        <Slanted size={64} color="#fff">接下来还会分享</Slanted>
        <Col gap={22} style={{ alignItems: "stretch" }}>
          {items.map((t, i) => (
            <InfoBar key={t} delay={8 + i * 8} accent={COLORS.deepseek}>
              <span style={{ color: COLORS.deepseek }}>▶</span> {t}
            </InfoBar>
          ))}
        </Col>
        <div style={{ marginTop: 14, opacity: pop(frame, fps, 34).scale, transform: `scale(${0.85 + pop(frame, fps, 34).scale * 0.15})`, background: "linear-gradient(90deg,#ffcf4d,#ff9e2c)", color: "#3a2a00", fontFamily: FONT, fontWeight: 900, fontSize: 50, padding: "24px 56px", borderRadius: 20, textAlign: "center" }}>
          ⭐ 关注频道，一起实践 AI 时代超级个体新机会
        </div>
        <div
          style={{
            marginTop: 20,
            display: "flex",
            alignItems: "center",
            gap: 20,
            opacity: enter(frame, fps, 44, 24).opacity,
          }}
        >
          <span
            style={{
              width: 68,
              height: 68,
              borderRadius: 68,
              background: `linear-gradient(135deg, ${COLORS.codex2}, ${COLORS.deepseek})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 36,
            }}
          >
            👩‍💻
          </span>
          <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 46, color: "#fff" }}>
            产品经理胡笛笛
          </span>
        </div>
      </Col>
    </>
  );
};
