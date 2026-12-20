# UINice Open 10 — 10 Free Open-Source Commercial Design Systems (MIT)

[![License: MIT](https://img.shields.io/badge/License-MIT-black.svg)](./LICENSE)
[![Fonts: SIL OFL 1.1](https://img.shields.io/badge/Fonts-SIL%20OFL%201.1-blue.svg)](#license)
[![Stack: React 19 + Tailwind CSS v4 + Base UI](https://img.shields.io/badge/Stack-React%20%7C%20Tailwind%20v4%20%7C%20Base%20UI-111111.svg)](#whats-included)

[English](./README.md) · [简体中文](./README.zh-CN.md)

**10 production-ready, MIT-licensed commercial design systems** built for **AI coding agents** (Claude Code, Cursor, Codex) and React + Tailwind CSS v4 teams.

Every system ships **complete source code** — 81 React/TypeScript component files (85 shadcn/ui-compatible components on Base UI), semantic light/dark design tokens, signature CSS primitives, 4 full-page templates (`dashboard`, `assistant`, `settings`, `landing`), bundled SIL OFL 1.1 webfonts, and structured AI specifications (`SKILL.md`, `STYLE.md`, `choose.md`, `llms.txt`, `docs/*.md`).

---

## 10 Included Design Systems

| Design System | Visual Style | Default Mode | Best For | Bundled Fonts (OFL-1.1) | Preview & Source |
|---|---|---|---|---|---|
| **Linen Echo** (`linen-echo`) | Minimal monochrome acoustic workbench with crisp optical rings | Light | AI voice & audio studios, SaaS workbenches, curation tools | Schibsted Grotesk, Inter, Fragment Mono | [Live Preview](https://uinice.com/pro/linen-echo) · [`systems/linen-echo/`](./systems/linen-echo/) |
| **Helve Foundry** (`helve-foundry`) | Modern flat Swiss type specimen with 1px hairlines & cadmium focal accent | Light | Developer tools, design systems, technical docs, type & media catalogs | Archivo, Inter, IBM Plex Mono | [Live Preview](https://uinice.com/pro/helve-foundry) · [`systems/helve-foundry/`](./systems/helve-foundry/) |
| **Carbon Edge** (`carbon-edge`) | Sharp 0px industrial grid & steel-rule precision with cobalt blue accent | Light | Enterprise clearing, financial ops, cloud consoles, B2B data tables | IBM Plex Sans, IBM Plex Mono | [Live Preview](https://uinice.com/pro/carbon-edge) · [`systems/carbon-edge/`](./systems/carbon-edge/) |
| **Cerulean Air** (`cerulean-air`) | Airy sky-mist canvas with borderless white cards & capsule controls | Light | AI assistants, modern SaaS analytics, consumer productivity apps | Outfit, DM Sans, DM Mono | [Live Preview](https://uinice.com/pro/cerulean-air) · [`systems/cerulean-air/`](./systems/cerulean-air/) |
| **Terracotta Linen** (`terracotta-linen`) | Warm linen paper editorial workspace with matte terracotta accent | Light | Publishing, research tools, knowledge bases, calm AI writing apps | Source Sans 3, JetBrains Mono | [Live Preview](https://uinice.com/pro/terracotta-linen) · [`systems/terracotta-linen/`](./systems/terracotta-linen/) |
| **Sage Botanica** (`sage-botanica`) | Misty sage botanical surfaces with asymmetric leaf cuts & soft layering | Light | Wellness, e-commerce storefronts, lifestyle & sustainability products | Outfit, Plus Jakarta Sans, JetBrains Mono | [Live Preview](https://uinice.com/pro/sage-botanica) · [`systems/sage-botanica/`](./systems/sage-botanica/) |
| **Helios HUD** (`helios-hud`) | Tactical telemetry cockpit with 45° chamfered corners & amber LED meters | Dark | Observability, robotics, aerospace, IoT & real-time monitoring | Chakra Petch, Archivo, Azeret Mono | [Live Preview](https://uinice.com/pro/helios-hud) · [`systems/helios-hud/`](./systems/helios-hud/) |
| **Cyanotype Plan** (`cyanotype-plan`) | Prussian-blue engineering blueprint with architectural hairline precision | Dark | CAD/BIM review, architecture, hardware engineering, technical specs | Space Grotesk, IBM Plex Sans, IBM Plex Mono | [Live Preview](https://uinice.com/pro/cyanotype-plan) · [`systems/cyanotype-plan/`](./systems/cyanotype-plan/) |
| **Riso Press** (`riso-press`) | 3-drum Risograph print craft on warm cotton stock with overprint plates | Light | Creative studios, indie publishing, culture/events, editorial landing pages | Antonio, Work Sans, Spline Sans Mono | [Live Preview](https://uinice.com/pro/riso-press) · [`systems/riso-press/`](./systems/riso-press/) |
| **Citron Block** (`citron-block`) | Neo-brutalist cream paper with 2px black borders, hard shadows & citron yellow | Light | Creator tools, indie SaaS, developer launches, playful dashboards | DM Sans, DM Mono | [Live Preview](https://uinice.com/pro/citron-block) · [`systems/citron-block/`](./systems/citron-block/) |

---

## What's Included in Every System

```text
systems/<slug>/
├── SKILL.md                  # Self-contained AI agent skill entry
├── README.md                 # Visual summary & 5 non-negotiable rules
├── STYLE.md                  # Full design spec, dimensions, tokens & restyle workflow
├── choose.md                 # Scenario -> component decision matrix
├── llms.txt                  # Compact 1-line-per-file index for LLMs
├── docs/*.md                 # Per-component API & variant documentation
├── styles/<dir>/
│   ├── tokens.css            # Light + dark semantic tokens & font-face declarations
│   ├── signature.css         # System-specific surfaces, buttons & layout primitives
│   └── fonts/                # Local .woff2 webfonts + SIL OFL 1.1 license texts
├── components/<dir>/         # 81 React/TSX component files (Base UI + Tailwind v4)
└── templates/                # 4 full pages: dashboard, assistant, settings, landing
```

Also at the repository root:
- `SKILL.md` + `references/patterns.md`: Multi-system AI skill & 5 reusable product page patterns (`sign-in`, `empty-state`, `filtered-table`, `settings-form`, `confirm-delete`).

---

## Quick Start for AI Coding Agents

### Claude Code

Install all 10 systems as a project skill (or copy a single `systems/<slug>/` folder):

```bash
git clone https://github.com/uinice/uinice-open-10.git .claude/skills/uinice
```

Or copy a single system (for example, `helve-foundry`):

```bash
mkdir -p .claude/skills/helve-foundry
cp -R uinice-open-10/systems/helve-foundry/* .claude/skills/helve-foundry/
```

Then prompt Claude Code:
> "Use the `helve-foundry` design system from `.claude/skills/helve-foundry/` to install tokens and build/restyle our dashboard."

### Cursor

```bash
git clone https://github.com/uinice/uinice-open-10.git .cursor/skills/uinice
```

Reference `@.cursor/skills/uinice/systems/helios-hud/STYLE.md` (or any of the 10 slugs) in Composer / Agent mode, or declare `- UI system: helios-hud` in your project `AGENTS.md`.

### OpenAI Codex

```bash
git clone https://github.com/uinice/uinice-open-10.git .agents/skills/uinice
```

Add `- UI system: linen-echo` to your repository root `AGENTS.md` and ask Codex to follow `.agents/skills/uinice/SKILL.md`.

### Manual React + Tailwind CSS v4 Integration

1. Copy `systems/<slug>/styles/<dir>/` next to your `globals.css` and `systems/<slug>/components/<dir>/` to `src/components/<dir>/`.
2. Install peer dependencies:
   ```bash
   npm install @base-ui/react class-variance-authority lucide-react
   ```
3. Import `./<dir>/tokens.css` and `./<dir>/signature.css` right after `@import "tailwindcss";` in `globals.css`.
4. Ensure `@/lib/utils` exports `cn()` (standard `clsx` + `tailwind-merge` helper).

---

## Need More Styles?

This open-source repository includes **10 hand-picked MIT design systems** covering monochrome, Swiss flat, industrial grid, airy SaaS, warm editorial, botanical, dark HUD, engineering blueprint, Risograph print, and neo-brutalist aesthetics.

If you need a broader library for client work or multi-brand products, **UINice** also offers:
- **100+ Pro Design Systems** (full React + Tailwind v4 component packs & live previews)
- **88 Source Templates** across web apps, dashboards, docs, and landing pages
- **UINice MCP Server** for direct design-system discovery and installation inside Claude Code, Cursor, and Codex

Explore the full catalog at **[https://uinice.com/pro](https://uinice.com/pro)**.

---

## License

- **Code, components, CSS tokens, templates, and documentation**: [MIT License](./LICENSE) — free for personal and commercial use.
- **Bundled webfonts**: Every font in all 10 systems is licensed under the **SIL Open Font License 1.1 (OFL-1.1)** with its original license file preserved inside `styles/<dir>/fonts/`.
