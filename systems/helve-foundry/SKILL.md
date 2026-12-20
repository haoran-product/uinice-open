---
name: helve-foundry
description: Helve Foundry (helve-foundry) — MIT open-source React + Tailwind CSS v4 design system from UINice. Use when building, restyling, or reviewing UI with the Helve Foundry aesthetic (Modern flat Swiss type specimen with 1px hairlines & cadmium focal accent).
license: MIT
---

# Helve Foundry — AI Agent Skill

- **Slug**: `helve-foundry`
- **Component Directory**: `@/components/helve/<name>`
- **Styles**: `styles/helve/tokens.css` · `styles/helve/signature.css`
- **Default Mode**: Light (Light & Dark tokens included)
- **Bundled Fonts (SIL OFL 1.1)**: Archivo, Inter, IBM Plex Mono
- **Live Preview**: https://uinice.com/pro/helve-foundry

## Quick Workflow

1. **First-time setup**: Read `STYLE.md` (§1 Install). Copy `styles/helve/` and `components/helve/` into your React + Tailwind CSS v4 project, import `tokens.css` and `signature.css` after `@import "tailwindcss";`, and install `@base-ui/react class-variance-authority lucide-react`.
2. **Core visual guardrails**: Read `README.md` ("Five rules you never break") and `STYLE.md` before writing any JSX or CSS.
3. **Choose components**: Consult `choose.md` for scenario-to-component mapping and `llms.txt` → `docs/<name>.md` for exact props and variants.
4. **Start from real pages**: Use `templates/dashboard/page.tsx`, `templates/assistant/page.tsx`, `templates/settings/page.tsx`, or `templates/landing/page.tsx` as structural references instead of starting from a blank screen.
5. **Verification**: Run TypeScript type-check (`tsc --noEmit`) and inspect both desktop (`1280px`) and mobile (`375px`) viewports in light and dark modes against `README.md`'s five rules.
