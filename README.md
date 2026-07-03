# Codex 保姆级安装教程 · Remotion 动画

用 [Remotion](https://www.remotion.dev/) 制作的教程讲解动画：**Codex 保姆级安装教程 —— 不用 ChatGPT 会员，国内也能直接用 DeepSeek**。

深色网格背景 + 圆角 App 卡片 + 倾斜粗体标签 + 底部字幕解说，完整覆盖从「Codex 是什么」到「接入 DeepSeek 并测试成功」的 7 个部分。横屏 1920×1080 @ 30fps，总时长约 2 分 40 秒。

## 快速开始

```bash
npm install        # 安装依赖
npm run dev        # 打开 Remotion Studio 本地预览 (http://localhost:3000)
npm run build      # 渲染导出 out/video.mp4
```

## 项目结构

```
src/
  index.ts             # 入口，注册 Root
  Root.tsx             # Composition 定义（Main）
  Video.tsx            # 时间线：TIMELINE 数组按顺序编排所有分镜
  theme.ts             # 配色 / 字体 / 尺寸 tokens
  components/
    Grid.tsx           # 全屏网格背景（缓慢漂移）
    Caption.tsx        # 底部字幕
    SceneWrap.tsx      # 分镜淡入淡出容器
    SectionTitle.tsx   # 分段大标题卡
    TrendChart.tsx     # 热度动态折线图
    primitives.tsx     # App 卡片 / Codex 图标 / 胶囊 / 对勾 等
    anim.ts            # 统一入场动画 (enter / pop / outFade)
  scenes/
    index.tsx          # 全部 28 个分镜
public/logos/          # 官方品牌 SVG (DeepSeek / OpenAI / GitHub …)
```

## 常见改动

- **文案 / 字幕**：`src/scenes/index.tsx` 里各场景的 `<Caption>` 与标题文字
- **分镜时长 / 顺序**：`src/Video.tsx` 的 `TIMELINE` 数组
- **配色**：`src/theme.ts`

## License

MIT
