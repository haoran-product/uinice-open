# UINice Open 10 — 10 套免费开源可商用设计系统（MIT）

[![License: MIT](https://img.shields.io/badge/License-MIT-black.svg)](./LICENSE)
[![Fonts: SIL OFL 1.1](https://img.shields.io/badge/Fonts-SIL%20OFL%201.1-blue.svg)](#开源许可)
[![Stack: React 19 + Tailwind CSS v4 + Base UI](https://img.shields.io/badge/Stack-React%20%7C%20Tailwind%20v4%20%7C%20Base%20UI-111111.svg)](#单套目录结构)

[English](./README.md) · [简体中文](./README.zh-CN.md)

**10 套完整源码、MIT 协议、可直接商用的设计系统合集**，专为 **AI 编程工具**（Claude Code、Cursor、Codex）与 React + Tailwind CSS v4 工程打造。

每套设计系统均包含完整源码：81 个 React/TypeScript 组件文件（基于 Base UI 与 Tailwind CSS v4，兼容 shadcn/ui 导出）、浅色/深色语义 Token、风格签名样式、4 套完整页面模板（`dashboard`、`assistant`、`settings`、`landing`）、本地可商用 SIL OFL 1.1 字体，以及面向 AI Agent 的规范文档（`SKILL.md`、`STYLE.md`、`choose.md`、`llms.txt`、`docs/*.md`）。

---

## 10 套开源设计系统一览

| 设计系统 | 视觉风格 | 默认模式 | 适用场景 | 内置开源字体（OFL-1.1） | 预览与源码 |
|---|---|---|---|---|---|
| **Linen Echo** (`linen-echo`) | 素白声学工作台 · 纯白画布与微光环层次 | 浅色优先 | AI 音频工作台、极简 SaaS、内容策展后台 | Schibsted Grotesk、Inter、Fragment Mono | [线上预览](https://uinice.com/zh/pro/linen-echo) · [`systems/linen-echo/`](./systems/linen-echo/) |
| **Helve Foundry** (`helve-foundry`) | 现代扁平瑞士铸字样本 · 1px 发丝精工与钴铬黄焦点 | 浅色优先 | 开发者工具、设计系统文档、精密目录与媒体后台 | Archivo、Inter、IBM Plex Mono | [线上预览](https://uinice.com/zh/pro/helve-foundry) · [`systems/helve-foundry/`](./systems/helve-foundry/) |
| **Carbon Edge** (`carbon-edge`) | 零圆角钢尺秩序 · 工业精密网格与锐蓝主色 | 浅色优先 | 企业清算与金融后台、云控制台、高密度 B2B 数据表 | IBM Plex Sans、IBM Plex Mono | [线上预览](https://uinice.com/zh/pro/carbon-edge) · [`systems/carbon-edge/`](./systems/carbon-edge/) |
| **Cerulean Air** (`cerulean-air`) | 晴空天青 · 通透云雾底面与无边框纯白浮卡 | 浅色优先 | AI 助手、现代 SaaS 分析面板、轻盈效率应用 | Outfit、DM Sans、DM Mono | [线上预览](https://uinice.com/zh/pro/cerulean-air) · [`systems/cerulean-air/`](./systems/cerulean-air/) |
| **Terracotta Linen** (`terracotta-linen`) | 陶土亚麻 · 温润亚麻纸面与哑光陶土专色 | 浅色优先 | 独立出版、研报与知识库、沉静 AI 写作工作台 | Source Sans 3、JetBrains Mono | [线上预览](https://uinice.com/zh/pro/terracotta-linen) · [`systems/terracotta-linen/`](./systems/terracotta-linen/) |
| **Sage Botanica** (`sage-botanica`) | 柔和鼠尾草 · 雾绿纸面与不对称叶形切角分层 | 浅色优先 | 生活方式、健康品牌、电商与可持续产品界面 | Outfit、Plus Jakarta Sans、JetBrains Mono | [线上预览](https://uinice.com/zh/pro/sage-botanica) · [`systems/sage-botanica/`](./systems/sage-botanica/) |
| **Helios HUD** (`helios-hud`) | 战术遥测仪表 · 45° 切角座舱与琥珀分段仪表 | 深色优先 | 可观测性监控、机器人、物联网与实时遥测面板 | Chakra Petch、Archivo、Azeret Mono | [线上预览](https://uinice.com/zh/pro/helios-hud) · [`systems/helios-hud/`](./systems/helios-hud/) |
| **Cyanotype Plan** (`cyanotype-plan`) | 深蓝工程蓝图 · 普鲁士晒图深蓝与建筑级精密线框 | 深色优先 | 建筑与结构审校、硬件工程、技术图纸与规格平台 | Space Grotesk、IBM Plex Sans、IBM Plex Mono | [线上预览](https://uinice.com/zh/pro/cyanotype-plan) · [`systems/cyanotype-plan/`](./systems/cyanotype-plan/) |
| **Riso Press** (`riso-press`) | 三滚筒孔版油印 · 暖棉纸面与洋红/联邦蓝错版印迹 | 浅色优先 | 创意工作室、独立出版、活动策展与强视觉落地页 | Antonio、Work Sans、Spline Sans Mono | [线上预览](https://uinice.com/zh/pro/riso-press) · [`systems/riso-press/`](./systems/riso-press/) |
| **Citron Block** (`citron-block`) | 柠檬方块 · 粗黑描边硬投影与高辨识柠檬黄 | 浅色优先 | 创作者工具、独立开发者产品、高辨识度营销与后台 | DM Sans、DM Mono | [线上预览](https://uinice.com/zh/pro/citron-block) · [`systems/citron-block/`](./systems/citron-block/) |

---

## 单套目录结构

```text
systems/<slug>/
├── SKILL.md                  # 单套独立 AI Agent Skill 入口
├── README.md                 # 风格速览与 5 条核心视觉铁律
├── STYLE.md                  # 完整设计规范、尺寸表、Token 与换肤工作流
├── choose.md                 # 场景 -> 组件选型对照表
├── llms.txt                  # 面向大模型的单行文件索引
├── docs/*.md                 # 逐组件 API 与变体说明
├── styles/<dir>/
│   ├── tokens.css            # 浅色 + 深色语义变量与 @font-face 定义
│   ├── signature.css         # 风格专属表面、按钮层次与排版原语
│   └── fonts/                # 本地 .woff2 字体文件与完整 SIL OFL 1.1 许可文本
├── components/<dir>/         # 81 个 React/TSX 组件源码（Base UI + Tailwind v4）
└── templates/                # 4 套完整模板页：dashboard、assistant、settings、landing
```

仓库根目录同时提供：
- `SKILL.md` 与 `references/patterns.md`：多套共用方法层与 5 种高频业务页面范式（登录、空状态、筛选表格、设置表单、删除确认）。

---

## 一键接入 AI 编程工具

### Claude Code

将全部 10 套安装为项目 Skill（或仅拷贝单套 `systems/<slug>/`）：

```bash
git clone https://github.com/uinice/uinice-open-10.git .claude/skills/uinice
```

仅安装单套（以 `helve-foundry` 为例）：

```bash
mkdir -p .claude/skills/helve-foundry
cp -R uinice-open-10/systems/helve-foundry/* .claude/skills/helve-foundry/
```

随后直接对 Claude Code 下达指令：
> 「使用 `.claude/skills/helve-foundry/` 中的 Helve Foundry 设计系统安装样式 Token，并重构当前控制台页面。」

### Cursor

```bash
git clone https://github.com/uinice/uinice-open-10.git .cursor/skills/uinice
```

在 Cursor Agent/Composer 中引用 `@.cursor/skills/uinice/systems/helios-hud/STYLE.md`，或在项目根目录 `AGENTS.md` 写明 `- UI system: helios-hud`。

### Codex

```bash
git clone https://github.com/uinice/uinice-open-10.git .agents/skills/uinice
```

在项目根目录 `AGENTS.md` 添加 `- UI system: linen-echo`，让 Codex 按 `.agents/skills/uinice/SKILL.md` 执行构建或换肤。

### 手动接入 React + Tailwind CSS v4 项目

1. 将 `systems/<slug>/styles/<dir>/` 拷到 `globals.css` 同级目录，将 `systems/<slug>/components/<dir>/` 拷到 `src/components/<dir>/`。
2. 安装基础依赖：
   ```bash
   npm install @base-ui/react class-variance-authority lucide-react
   ```
3. 在 `globals.css` 的 `@import "tailwindcss";` 之后引入 `./<dir>/tokens.css` 与 `./<dir>/signature.css`。
4. 确保项目中 `@/lib/utils` 导出 `cn()` 工具函数。

---

## 需要更多风格？

本仓库免费开源了最具代表性的 **10 套 MIT 设计系统**，覆盖极简黑白、瑞士扁平、工业钢尺、晴空 SaaS、陶土出版、自然植物、深色遥测、工程蓝图、孔版油印与新粗野主义。

如果你的业务或客户项目需要更丰富的风格库，**UINice** 还提供：
- **100 套 Pro 设计系统**（完整 React + Tailwind v4 组件源码与交互预览）
- **88 套源码模板**（覆盖 Web 应用、仪表盘、文档与落地页）
- **UINice MCP**（在 Claude Code / Cursor / Codex 内一键检索与安装设计系统）

浏览完整目录：**[https://uinice.com/pro](https://uinice.com/pro)**

---

## 开源许可

- **组件源码、样式 Token、页面模板与文档**：采用 [MIT License](./LICENSE)，允许个人与商业项目自由使用、修改与分发。
- **内置字体文件**：10 套设计系统所含全部字体均采用 **SIL Open Font License 1.1（OFL-1.1）** 开源可商用协议，完整许可文本已随字体保留在各套 `styles/<dir>/fonts/` 目录中。
